"""
Checks the app against the requirements in the README.

    python -m pytest test_app.py

The scoring tests run the app's real engine.js and need Node.js.
"""
import base64
import io
import json
import random
import re
import subprocess
import sys
import zipfile
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

import pytest

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "scripts"))


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def node(code, data=None):
    script = ("const fs=require('fs');const {JOB_MARKET_DATABASE:jobs,DATA_SUMMARY:summary,SKILL_DEMAND:demand,SKILL_PATTERNS:patterns,SAUDI_PAY:pay}=new Function(fs.readFileSync('data/jobs.js','utf8')"
              "+fs.readFileSync('data/saudi.js','utf8')+';return {JOB_MARKET_DATABASE,DATA_SUMMARY,SKILL_DEMAND,SKILL_PATTERNS,SAUDI_PAY}')();const e=require('./engine.js');const resume=require('./resume.js');const input=JSON.parse(fs.readFileSync(0,'utf8'));"
              f"(async()=>console.log(JSON.stringify(await ({code}))))()")
    out = subprocess.run(["node", "-e", script], input=json.dumps(data), capture_output=True, text=True, encoding="utf-8", cwd=ROOT, check=True)
    return json.loads(out.stdout)


JOBS = node("jobs")


def evaluate(cases):
    return node("input.map(c=>e.evaluateMatch(jobs.find(j=>j.id===c.job),c))", cases)


def case(job, offset, experience, degree="bachelor"):
    return {"job": job["id"], "degree": degree, "experience": experience,
            "skills": {s["name"]: max(0, min(5, s["requiredLevel"] + offset)) for s in job["coreSkills"]}}


def expected(job, c):
    """The README formula written again in Python: skills 65%, experience 25%, education 10%."""
    earned = total = gap = 0
    for s in job["coreSkills"]:
        level, need, w = c["skills"].get(s["name"], 0), s["requiredLevel"], s["weight"]
        total += w
        earned += w * (1.05 if level > need else 1 if level == need else level / need)
        gap += max(0, need - level)
    skills = min(100, 100 * earned / total)
    need = job["requiredExperience"]
    exp = 100 if c["experience"] >= need else 70 * c["experience"] / need + 30
    edu = {"high-school": 65, "bachelor": 90, "master": 98, "phd": 100}[c["degree"]]
    return 0.65 * skills + 0.25 * exp + 0.10 * edu


def test_score_matches_the_readme_formula():
    rng = random.Random(7)
    cases = []
    for _ in range(3000):
        job = rng.choice(JOBS)
        cases.append({"job": job["id"], "degree": rng.choice(["high-school", "bachelor", "master", "phd"]), "experience": rng.randint(0, 24) / 2,
                      "skills": {s["name"]: rng.randint(0, 5) for s in job["coreSkills"]}})
    by_id = {j["id"]: j for j in JOBS}
    for c, r in zip(cases, evaluate(cases)):
        assert abs(r["score"] - expected(by_id[c["job"]], c)) <= 0.5001
        assert 0 <= r["score"] <= 100
        assert r["status"] == ("excellent" if r["score"] >= 80 else "close" if r["score"] >= 70 else "below")
        assert r["showSkillDev"] == (r["score"] < 70)
        assert (r["weeks"] == 0) == (r["score"] >= 80)
        assert len(r["acquired"]) + len(r["missing"]) == len(by_id[c["job"]]["coreSkills"])


@pytest.mark.parametrize("job", JOBS, ids=lambda j: j["id"])
def test_every_job_can_reach_each_result(job):
    strong, none = evaluate([case(job, 0, job["requiredExperience"]), case(job, -5, 0, "high-school")])
    assert strong["status"] == "excellent" and strong["missing"] == []
    assert none["status"] == "below" and none["weeks"] >= 5


def test_better_input_never_lowers_the_score():
    job = JOBS[0]
    for better in (case(job, -1, 2), case(job, -2, 4), case(job, -2, 2, "master")):
        low, high = evaluate([case(job, -2, 2), better])
        assert high["score"] >= low["score"]


def test_similar_jobs_are_three_others_in_order():
    for job in JOBS:
        out = node("e.similarJobs(jobs,input.job,input).map(x=>[x.job.id,x.score])", case(job, 0, 4))
        assert len(out) == 3 and job["id"] not in [i for i, _ in out]
        assert [s for _, s in out] == sorted((s for _, s in out), reverse=True)


def test_job_data_is_complete_and_sensible():
    assert len(JOBS) >= 80 and len({j["id"] for j in JOBS}) == len(JOBS)
    for j in JOBS:
        assert j["titleAr"] and j["categoryAr"] and j["marketDemandAr"]
        assert j["postings"] >= 50 and j["experiencePostings"] >= 15
        assert 1 <= j["requiredExperience"] <= 10
        assert len(j["coreSkills"]) == 6 and len({s["name"] for s in j["coreSkills"]}) == 6
        for s in j["coreSkills"]:
            assert s["nameAr"] and 1 <= s["requiredLevel"] <= 5 and s["weight"] > 0


def test_cleaning_adds_up():
    s = node("summary")
    removed = s["missing_title_or_description"] + s["description_too_short"] + s["duplicates"]
    assert s["raw_rows"] - removed == s["clean_rows"]


def test_cleaning_rules():
    pd = pytest.importorskip("pandas")
    from prepare_data import clean, required_years
    long = "Build data pipelines with Python and SQL. " * 10
    raw = pd.DataFrame({"job_id": [1, 2, 3, 4, 5], "company_name": ["A", "A", "B", "C", "D"], "title": ["Data Engineer", " data  engineer ", "Data Engineer", None, "X"],
                        "description": [long, long, long, long, "short"]})
    out, log = clean(raw)
    assert list(out.job_id) == [1, 3] and log["duplicates"] == 1
    assert required_years("5+ years of professional experience and 3 years SQL experience") == 3
    assert required_years("a company with 50 years of history") is None


def test_exact_messages():
    app = read("app.js")
    for text in ["Excellent Match — You are highly qualified for this job.", "You are close to being qualified for this job.",
                 "تطابق ممتاز — أنت مؤهل تماماً لهذه الوظيفة", "أنت قريب جداً من التأهل لهذه الوظيفة"]:
        assert text in app


def test_low_results_give_the_percentage_and_never_reject():
    app = read("app.js")
    for text in ["لديك أساس جيد لهذه الوظيفة", "هذه نقطة بدايتك لهذه الوظيفة", "You have a good base for this job", "This is your starting point for this job"]:
        assert app.count(text) == 1
    assert '$("score").textContent' in app and "من 100" not in app and "out of 100" not in app  # the ring shows the percentage alone
    for rejection in ["Unfortunately", "not currently qualified", "not qualified", "للأسف", "لست مؤهل"]:
        assert rejection not in app


def test_arabic_first_and_fully_translated():
    page, app = read("index.html"), read("app.js")
    assert '<html lang="ar" dir="rtl"' in page and 'lang: "ar"' in app
    ar, en = app.split("  ar: {")[1].split("\n  en: {")
    en = en.split("\nconst PRESETS")[0]
    keys = lambda block: set(re.findall(r"(?:^    |[\],}\"`)] ?,? )(\w+): ", block, re.M))
    for key in set(re.findall(r'data-t="(\w+)"', page)):
        assert re.search(rf"\b{key}: ", ar) and re.search(rf"\b{key}: ", en), key


def test_academy_is_named_in_the_readme_only():
    site = read("index.html") + read("app.js") + read("dashboard.js") + read("resume.js")
    assert "SDAIA" not in site and "سدايا" not in site
    assert "SDAIA Academy" in read("README.md")


def test_biggest_boost_is_a_real_gain():
    for job in JOBS:
        boost = node("e.biggestBoost(jobs.find(j=>j.id===input.job),input)", case(job, -2, job["requiredExperience"]))
        assert boost["to"] > boost["from"]
    assert node("e.biggestBoost(jobs.find(j=>j.id===input.job),input)", case(JOBS[0], 0, 9)) is None


def test_dashboard_shares_match_the_jobs():
    demand = node("demand")
    assert set(demand) == {"all"} | {j["category"] for j in JOBS}
    for skills in demand.values():
        shares = [s["pct"] for s in skills]
        assert len(shares) == 10 and shares == sorted(shares, reverse=True) and all(0 < p <= 100 for p in shares)


ENGLISH_RESUME = """Sara Example
sara@example.com | github.com/sara
Education
BSc in Computer Science, 2014 - 2018
Experience
Data Analyst, Acme, Jan 2019 - Jan 2021
Junior Analyst, Beta, 06/2020 - 01/2022
Skills
Python (advanced), SQL, Tableau
Basic: Excel
"""
ARABIC_RESUME = """الاسم: سارة
ماجستير في علوم البيانات
خبرة ٤ سنوات في تحليل البيانات
المهارات: بايثون (متقدم)، الإحصاء، تعلم الآلة
"""


def resume(text):
    return node("resume.parseResume(input,patterns,new Date(2027,0,1))", text)


def test_english_resume_fills_the_questions():
    r = resume(ENGLISH_RESUME)
    assert r["skills"]["Python"] == 4 and r["skills"]["SQL"] == 3 and r["skills"]["Excel"] == 2
    assert "Git" not in r["skills"]  # only in a web address
    assert r["experience"] == 3.0  # Jan 2019 to Jan 2022, overlap counted once, study years left out
    assert r["degree"] == "bachelor" and sorted(r["stated"]) == ["Excel", "Python"]


def test_arabic_resume_fills_the_questions():
    r = resume(ARABIC_RESUME)
    assert r["skills"]["Python"] == 4 and {"Statistics", "Machine Learning"} <= set(r["skills"])
    assert r["experience"] == 4 and r["degree"] == "master"


def test_resume_without_answers_says_so():
    r = resume("I like long walks and cooking for friends at home.")
    assert r["skills"] == {} and r["experience"] is None and r["degree"] is None
    sentences = resume("I build reports every week for the whole company. Python (expert). I also use SQL in most of my daily work.")
    assert sentences["skills"] == {"Python": 5, "SQL": 3}  # a level belongs to its own sentence
    assert resume("Worked with Python. 30 years of experience")["experience"] == 12  # the slider ends at 12


@pytest.mark.parametrize("method", [zipfile.ZIP_DEFLATED, zipfile.ZIP_STORED])
def test_word_file_is_read(method):
    file = io.BytesIO()
    with zipfile.ZipFile(file, "w", method) as z:
        z.writestr("[Content_Types].xml", "<Types/>")
        z.writestr("word/document.xml", "<w:document><w:p><w:r><w:t>Python &amp; SQL</w:t></w:r></w:p><w:p><w:r><w:t>بايثون</w:t></w:r></w:p></w:document>")
    text = node("resume.readDocx(Uint8Array.from(Buffer.from(input,'base64')).buffer)", base64.b64encode(file.getvalue()).decode())
    assert text.split("\n")[:2] == ["Python & SQL", "بايثون"]


PAY = node("pay")
NEW_JOBS = ["ai-engineer", "forward-deployed-engineer", "ai-consultant", "prompt-engineer"]


@pytest.mark.parametrize("job", JOBS, ids=lambda j: j["id"])
def test_every_job_has_saudi_pay(job):
    pay = PAY["jobs"][job["id"]]
    group = PAY["groups"][pay["group"]]
    assert 5_000 <= group["pay"] <= 25_000 and group["nameAr"]
    if "mid" in pay:
        assert pay["ads"] >= 5 and 3_000 <= pay["low"] <= pay["mid"] <= pay["high"] <= 50_000
    assert ("english" in pay) == ("mid" in pay and pay["ads"] >= 10)


def test_saudi_cleaning_adds_up():
    s = PAY["summary"]
    assert s["raw_ads"] - s["repeated_ids"] - s["unbelievable_salary"] - s["reposts"] == s["clean_ads"]
    assert sum(j["ads"] for j in PAY["jobs"].values()) == s["matched_ads"] <= s["clean_ads"]
    assert sum("mid" in j for j in PAY["jobs"].values()) == s["jobs_with_range"]
    assert sum(y["ads"] for y in PAY["byYears"]) == s["clean_ads"]
    assert sum(r["ads"] for r in PAY["byRegion"]) <= s["clean_ads"]
    assert not any("salaryLow" in j for j in JOBS)  # no dollar salaries left


def test_saudi_cleaning_rules():
    pd = pytest.importorskip("pandas")
    from saudi_salaries import clean
    row = lambda i, pay, company="1", title="محاسب": {"job_post_id": str(i), "job_title": title, "benefits": f"[['Salary', '{pay}']]", "exper": "0 Years", "qualif": "", "comp_no": company, "city": "x"}
    raw = pd.DataFrame([row(1, 5000), row(1, 5000), row(2, 5000), row(3, 5000, "2"), row(4, 50), row(5, 999999), row(6, 6000)])
    ads, log = clean(raw)
    assert list(ads.job_post_id) == ["1", "3", "6"]
    assert (log["repeated_ids"], log["unbelievable_salary"], log["reposts"]) == (1, 2, 1)


@pytest.mark.parametrize("title, job", [
    ("محاسب عام", "accountant"), ("مدير موارد بشرية أمن سيبراني", None), ("فني مختبر طبي", "lab-technician"), ("محضر مختبر علوم", None), ("كهربائي سيارات", None),
    ("كهربائي مباني", "electrician"), ("أخصائي جودة", "quality-engineer"), ("مراقب الجودة", "quality-engineer"), ("اخصائي  تسويق", "marketing-specialist"), ("طبيب أسنان", None)])
def test_arabic_titles_go_to_the_right_job(title, job):
    pytest.importorskip("pandas")
    from saudi_salaries import job_for
    assert job_for(title) == job


def test_saudi_numbers_match_the_source_files():
    pd = pytest.importorskip("pandas")
    source = ROOT / "raw" / "saudi" / "Jadarat_data.csv"
    if not source.exists():
        pytest.skip("the source files are not part of the repository")
    from saudi_salaries import clean, job_for
    ads, _ = clean(pd.read_csv(source, dtype={"job_post_id": str}))
    jobs = ads.title.map(job_for)
    for job, pay in PAY["jobs"].items():
        values = sorted(ads.pay[jobs == job])
        assert len(values) == pay["ads"]
        if "mid" in pay:
            at = (len(values) - 1) / 2
            median = (values[int(at)] + values[int(at + 0.5)]) / 2
            assert abs(median - pay["mid"]) <= 50


def test_new_ai_jobs_come_from_enough_ads():
    by_id = {j["id"]: j for j in JOBS}
    for job in NEW_JOBS:
        assert by_id[job]["postings"] >= 200 and by_id[job]["year"] == 2026
    assert by_id["prompt-engineer"]["coreSkills"][0]["name"] == "Prompt Engineering"
    names = {}
    for j in JOBS:
        for s in j["coreSkills"]:
            assert names.setdefault(s["name"], s["nameAr"]) == s["nameAr"]  # one Arabic name for each skill
    r = resume("AI engineer. Built AI agents and RAG pipelines with LLMs. Prompt engineering (advanced), Python")
    assert {"AI Agents", "RAG & Model Evaluation", "Large Language Models", "Python"} <= set(r["skills"]) and r["skills"]["Prompt Engineering"] == 4


def test_extra_questions_never_change_the_score():
    extra = {"situation": "student", "english": "none", "licence": "no", "projects": "none", "cv": "no", "expected": 90000, "region": "Riyadh", "hours": 5}
    for job in JOBS:
        plain = case(job, -1, 2)
        a, b = evaluate([plain, {**plain, **extra}])
        assert a == b


def test_points_add_up_to_the_score():
    for r in evaluate([case(j, o, 1) for j in JOBS for o in (0, -2, -5)]):
        assert abs(sum(r["parts"].values()) - r["score"]) <= 0.5001


def test_study_time_changes_the_weeks():
    assert node("[[12,5],[12,10],[12,20],[1,20],[0,5],[9,null]].map(([w,h])=>e.paceWeeks(w,h))") == [24, 12, 6, 1, 0, 9]


def test_expected_salary_is_compared_with_the_range():
    pay = {"low": 4000, "mid": 5000, "high": 6000}
    assert node("[3000,4000,6000,6001,null].map(x=>e.payPosition(input,x))", pay) == ["below", "inside", "inside", "above", "unknown"]
    assert node("e.payPosition({ads:2},5000)") == "unknown"


def test_checklist_uses_only_answered_questions():
    checks = lambda job, a: node("e.applicationChecks(input.job,input.a).map(c=>[c.id,c.ok])", {"job": job, "a": a})
    assert checks({"licensed": True}, {}) == []
    answers = {"english": "basic", "licence": "yes", "projects": "some", "cv": "no"}
    assert checks({"licensed": True}, answers) == [["english", False], ["licence", True], ["projects", True], ["cv", False]]
    assert "licence" not in dict(checks({"licensed": False}, answers))


def test_every_job_has_links_to_open_jobs():
    for region in [None, "Riyadh"]:
        links = node(f"jobs.map(j=>e.applyLinks(j,{json.dumps(region)}))")
        assert len(links) == len(JOBS)
        for job in links:
            urls = {link["id"]: link["url"] for link in job}
            assert list(urls) == ["linkedin", "bayt", "jadarat"]
            query = parse_qs(urlsplit(urls["linkedin"]).query)
            assert query["location"] == ["Riyadh, Saudi Arabia" if region else "Saudi Arabia"]
            assert re.fullmatch(r"[A-Za-z ]+", query["keywords"][0])  # no slashes or brackets
            assert re.fullmatch(r"https://www\.bayt\.com/en/saudi-arabia/jobs/[a-z]+(-[a-z]+)*-jobs/", urls["bayt"])


def test_search_titles_belong_to_real_jobs():
    block = read("engine.js").split("SEARCH_TITLES = {")[1].split("};")[0]
    ids = re.findall(r'^  "([\w-]+)":', block, re.M)
    assert ids and set(ids) <= {job["id"] for job in JOBS}


def test_typing_a_title_selects_that_job():
    found = node("jobs.flatMap(j=>[j.title,j.titleAr].map(t=>[j.id,e.findJob(jobs,t.toLowerCase(),'teacher',x=>x.toLowerCase())]))")
    assert len(found) == 2 * len(JOBS) and all(job == got for job, got in found)
    assert node("[e.findJob(jobs,'','chef',x=>x),e.findJob(jobs,'zzzz','chef',x=>x)]") == ["chef", "chef"]


def test_group_salary_is_the_newest_official_average():
    from saudi_salaries import GROUPS, GROUP_OF, OTHER_GROUP, PRIVATE_SECTOR
    app = read("app.js")
    assert "متوسط فئة «${g}» 2026" in app and "Average for “${g}”, 2026" in app
    assert "للنساء" not in app and not re.search(r"القطاع الخاص[^\n]{0,12}2022", app)  # the old 2022 averages are gone
    assert {k: g["pay"] for k, g in PAY["groups"].items()} == {k: g[2] for k, g in GROUPS.items()}
    counted = [g[2:] for g in GROUPS.values()] + [OTHER_GROUP]
    mean = sum(p * n for p, n in counted) / sum(n for _, n in counted)
    assert abs(mean / PRIVATE_SECTOR["all"] - 1) < 0.02 and PAY["private"] == PRIVATE_SECTOR
    named = [job for jobs in GROUP_OF.values() for job in jobs.split()]
    assert len(named) == len(set(named)) and set(named) <= {j["id"] for j in JOBS} and set(GROUP_OF) < set(GROUPS)


@pytest.mark.parametrize("job", JOBS, ids=lambda j: j["id"])
def test_every_job_has_a_starting_salary(job):
    pay = PAY["jobs"][job["id"]]
    start = pay["start"]
    assert 3_000 <= start["pay"] <= 10_000
    if start["from"] == "rule":
        assert start["pay"] == PAY["rules"][start["rule"]]["pay"]
    elif start["from"] == "low":
        assert start["pay"] == pay["low"]
    elif start["from"] == "ads":
        assert 5 <= start["ads"] <= pay["ads"] and start["pay"] <= pay["high"]
    else:
        assert start["from"] == "group" and start["ads"] >= 20 and "mid" not in pay


def test_rules_name_real_jobs_once():
    from saudi_salaries import RULES
    named = [job for *_, jobs in RULES.values() for job in jobs.split()]
    assert len(named) == len(set(named)) and set(named) <= {j["id"] for j in JOBS}
    assert {k: r["pay"] for k, r in PAY["rules"].items()} == {k: r[0] for k, r in RULES.items()}


def test_all_regions_are_listed_with_harmah_first():
    assert [(t["name"], t["nameAr"], t["region"]) for t in PAY["towns"]] == [("Harmah", "حرمة", "Riyadh")]
    regions = {r["name"]: r for r in PAY["byRegion"]}
    assert len(regions) == len(PAY["byRegion"]) == 13 and "Riyadh" in regions
    assert all(("mid" in r) == (r["ads"] >= 20) for r in regions.values())
    page, app = read("index.html"), read("app.js")
    step = page[page.index('data-step="1"'):page.index('data-step="2"')]
    assert step.index('id="region"') < step.index('id="job"') < step.index('id="jobCard"') < step.index('id="modeResume"')
    assert app.index("...towns.map") < app.index("...regions.map")


def test_harmah_search_includes_nearby_ads():
    for region, place, near in [("Harmah", "Harmah, Riyadh, Saudi Arabia", ["100"]), ("Al Jawf", "Al Jawf, Saudi Arabia", None)]:
        query = parse_qs(urlsplit(node(f"e.applyLinks(jobs[0],{json.dumps(region)},pay.towns)[0].url")).query)
        assert query["location"] == [place] and query.get("distance") == near


def test_expected_salary_respects_the_official_minimum():
    pay = {"low": 4000, "mid": 5000, "high": 5500, "start": {"from": "rule", "pay": 6000}}
    assert node("[5000,6000].map(x=>e.payPosition(input,x))", pay) == ["below", "above"]


def test_official_wages_are_checked():
    pytest.importorskip("pandas")
    from saudi_salaries import WAGES, AGES, official_wages, sheet_rows
    good = [{"A": "Youth", "B": "15-24", "C": "6009.6", "D": "4723.5", "E": "5729.6"}]
    assert official_wages(good, {"15-24": ""}, "B") == {"15-24": {"women": 4720, "men": 6010, "all": 5730}}
    for bad in [{"E": "9000"}, {"C": "0"}, {"B": "25-34"}]:
        with pytest.raises(ValueError):
            official_wages([good[0] | bad], {"15-24": ""}, "B")
    if WAGES.exists():
        found = official_wages(sheet_rows(WAGES, "Table 6-1-1"), AGES, "B")
        assert [{k: a[k] for k in ("women", "men", "all")} for a in PAY["official"]["byAge"]] == list(found.values())


def test_a_resume_keeps_the_job_the_applicant_chose():
    app = read("app.js")
    assert "r.picked = !state.chosen" in app and app.count("resumeDone: (n, picked)") == 2 and "chosen: false" in app

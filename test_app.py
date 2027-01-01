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

import pytest

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "scripts"))


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def node(code, data=None):
    script = ("const fs=require('fs');const {JOB_MARKET_DATABASE:jobs,DATA_SUMMARY:summary,SKILL_DEMAND:demand,SKILL_PATTERNS:patterns}=new Function(fs.readFileSync('data/jobs.js','utf8')"
              "+';return {JOB_MARKET_DATABASE,DATA_SUMMARY,SKILL_DEMAND,SKILL_PATTERNS}')();const e=require('./engine.js');const resume=require('./resume.js');const input=JSON.parse(fs.readFileSync(0,'utf8'));"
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
        assert j["postings"] >= 50 and j["salaryPostings"] >= 15 and j["experiencePostings"] >= 15
        assert 1 <= j["requiredExperience"] <= 10
        assert 25_000 <= j["salaryLow"] < j["salaryHigh"] <= 500_000
        assert len(j["coreSkills"]) == 6 and len({s["name"] for s in j["coreSkills"]}) == 6
        for s in j["coreSkills"]:
            assert s["nameAr"] and 1 <= s["requiredLevel"] <= 5 and s["weight"] > 0


def test_cleaning_adds_up():
    s = node("summary")
    removed = s["missing_title_or_description"] + s["description_too_short"] + s["duplicates"]
    assert s["raw_rows"] - removed == s["clean_rows"]


def test_cleaning_rules():
    pd = pytest.importorskip("pandas")
    from prepare_data import clean, required_years, yearly_salary
    long = "Build data pipelines with Python and SQL. " * 10
    raw = pd.DataFrame({"job_id": [1, 2, 3, 4, 5], "company_name": ["A", "A", "B", "C", "D"], "title": ["Data Engineer", " data  engineer ", "Data Engineer", None, "X"],
                        "description": [long, long, long, long, "short"]})
    out, log = clean(raw)
    assert list(out.job_id) == [1, 3] and log["duplicates"] == 1
    pay = pd.DataFrame({"pay_period": ["HOURLY", "YEARLY", "YEARLY"], "med_salary": [50, 5, 120000], "min_salary": [None] * 3, "max_salary": [None] * 3, "currency": ["USD", "USD", "EUR"]})
    assert yearly_salary(pay).tolist()[0] == 104000 and yearly_salary(pay).isna().tolist() == [False, True, True]
    assert required_years("5+ years of professional experience and 3 years SQL experience") == 3
    assert required_years("a company with 50 years of history") is None


def test_exact_messages():
    app = read("app.js")
    for text in ["Excellent Match — You are highly qualified for this job.", "You are close to being qualified for this job.",
                 "Unfortunately, you are not currently qualified for this job. Explore similar jobs that match your skills.",
                 "تطابق ممتاز — أنت مؤهل تماماً لهذه الوظيفة", "أنت قريب جداً من التأهل لهذه الوظيفة",
                 "للأسف، أنت لست مؤهلاً حالياً لهذه الوظيفة. استكشف وظائف مشابهة تتناسب مع مهاراتك"]:
        assert text in app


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
    assert resume("Worked with Python. 30 years of experience")["experience"] == 12  # the slider ends at 12


@pytest.mark.parametrize("method", [zipfile.ZIP_DEFLATED, zipfile.ZIP_STORED])
def test_word_file_is_read(method):
    file = io.BytesIO()
    with zipfile.ZipFile(file, "w", method) as z:
        z.writestr("[Content_Types].xml", "<Types/>")
        z.writestr("word/document.xml", "<w:document><w:p><w:r><w:t>Python &amp; SQL</w:t></w:r></w:p><w:p><w:r><w:t>بايثون</w:t></w:r></w:p></w:document>")
    text = node("resume.readDocx(Uint8Array.from(Buffer.from(input,'base64')).buffer)", base64.b64encode(file.getvalue()).decode())
    assert text.split("\n")[:2] == ["Python & SQL", "بايثون"]

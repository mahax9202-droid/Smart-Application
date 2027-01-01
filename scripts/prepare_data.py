"""
Clean the LinkedIn Job Postings (2023-2024) data and build data/jobs.js.

    python scripts/prepare_data.py

Put postings.csv (Kaggle: arshkon/linkedin-job-postings) in the raw/ folder first.
"""
import json
import re
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent

# id, English title, Arabic title, category, Arabic category, title must match, title must not match
ROLES = [
    ("ml-engineer", "Machine Learning Engineer", "مهندس تعلم الآلة", "Data", "البيانات", r"machine learning|\bml engineer|\bmlops\b", r"intern\b"),
    ("data-scientist", "Data Scientist", "عالم بيانات", "Data", "البيانات", r"data scien", r"intern\b|manager|director"),
    ("data-analyst", "Data Analyst", "محلل بيانات", "Data", "البيانات", r"data analyst|analytics analyst", r"intern\b|manager"),
    ("data-engineer", "Data Engineer", "مهندس بيانات", "Data", "البيانات", r"data engineer|etl developer", r"intern\b|manager"),
    ("bi-developer", "BI Developer", "مطور ذكاء أعمال", "Data", "البيانات", r"business intelligence|\bbi (developer|analyst|engineer)|power bi|tableau dev", r"intern\b|director"),
    ("frontend-developer", "Frontend Developer", "مطور واجهات أمامية", "Software", "البرمجيات", r"front[ -]?end|\bui (developer|engineer)|react dev", r"intern\b|retail|store|supervisor|cashier|manager|clerk|associate"),
    ("backend-developer", "Backend Developer", "مطور واجهات خلفية", "Software", "البرمجيات", r"back[ -]?end|java developer|python developer|\.net developer", r"intern\b|manager|supervisor"),
    ("fullstack-engineer", "Full Stack Engineer", "مهندس برمجيات متكامل", "Software", "البرمجيات", r"full[ -]?stack", r"intern\b|manager"),
    ("mobile-developer", "Mobile App Developer", "مطور تطبيقات الجوال", "Software", "البرمجيات", r"\b(ios|android|mobile)\b.*(developer|engineer)", r"intern\b|manager|diesel|mechanic|equipment|maintenance"),
    ("qa-engineer", "QA Engineer", "مهندس جودة البرمجيات", "Software", "البرمجيات", r"\bqa\b.*(engineer|analyst|tester)|software test|test automation|\bsdet\b", r"intern\b|manager|laboratory|food|manufactur"),
    ("devops-engineer", "DevOps Engineer", "مهندس ديف أوبس", "Cloud & Security", "السحابة والأمن", r"devops|site reliability|platform engineer", r"intern\b|manager"),
    ("cloud-architect", "Cloud Solutions Architect", "مهندس حلول سحابية", "Cloud & Security", "السحابة والأمن", r"cloud.*(architect|engineer)|(aws|azure|gcp).*(architect|engineer)", r"intern\b|manager|sales"),
    ("security-analyst", "Cybersecurity Analyst", "محلل أمن سيبراني", "Cloud & Security", "السحابة والأمن", r"cyber ?security|information security|security (analyst|engineer)|\bsoc analyst", r"intern\b|director|sales|guard|officer"),
    ("product-manager", "Technical Product Manager", "مدير منتجات تقنية", "Product", "المنتجات", r"technical product (manager|owner)|product owner|product manager.*(software|platform|data|saas|technical)", r"intern\b|director"),
]

# English name, Arabic name, pattern, weeks of practice to gain one level
SKILLS = [
    ("Python", "بايثون", r"\bpython\b", 1.5), ("SQL", "لغة SQL", r"\bsql\b", 1),
    ("Java", "جافا", r"\bjava\b", 2), ("JavaScript", "جافاسكربت", r"\bjavascript\b|\bjs\b", 1.5),
    ("TypeScript", "تايب سكربت", r"\btypescript\b", 1), ("C# / .NET", "C# و .NET", r"c#|\.net\b", 2),
    ("C++", "C++", r"c\+\+", 2), ("R", "لغة R", r"\br\b(?=[,/ ]+(python|sas|sql|or|and)\b)|python[,/ ]+(and |or )?r\b", 1.5),
    ("HTML & CSS", "HTML و CSS", r"\bhtml5?\b|\bcss3?\b", 1), ("React", "رياكت", r"\breact(\.?js)?\b", 1.5),
    ("Angular", "أنجولار", r"\bangular", 1.5), ("Node.js", "نود جي إس", r"\bnode\.?js\b|\bnode\b", 1.5),
    ("REST APIs", "واجهات REST البرمجية", r"\brest(ful)?\b(?! of)|\bapis?\b", 1), ("Git", "جِت", r"\bgit(hub|lab)?\b", 0.5),
    ("Swift / iOS", "سويفت و iOS", r"\bswift\b|\bios\b", 2), ("Kotlin / Android", "كوتلن وأندرويد", r"\bkotlin\b|\bandroid\b", 2),
    ("AWS", "خدمات أمازون السحابية", r"\baws\b|amazon web services", 1.5), ("Azure", "مايكروسوفت أزور", r"\bazure\b", 1.5),
    ("Google Cloud", "جوجل كلاود", r"\bgcp\b|google cloud", 1.5), ("Docker", "دوكر", r"\bdocker\b", 1),
    ("Kubernetes", "كوبرنيتس", r"\bkubernetes\b|\bk8s\b", 2), ("Terraform", "تيرافورم", r"\bterraform\b", 1),
    ("CI/CD", "التكامل والنشر المستمر", r"\bci ?/ ?cd\b|continuous integration|\bjenkins\b", 1), ("Linux", "لينكس", r"\blinux\b", 1),
    ("Machine Learning", "تعلم الآلة", r"machine learning", 2), ("Deep Learning", "التعلم العميق", r"deep learning|pytorch|tensorflow", 2),
    ("Statistics", "الإحصاء", r"\bstatistic", 1.5), ("Data Visualization", "تصوير البيانات", r"data visuali[sz]ation|\bdashboards?\b", 1),
    ("Power BI", "باور بي آي", r"power ?bi\b", 1), ("Tableau", "تابلو", r"\btableau\b", 1), ("Excel", "إكسل", r"\bexcel\b(?! (in|at)\b)", 0.5),
    ("ETL Pipelines", "خطوط معالجة البيانات", r"\betl\b|data pipelines?", 1.5), ("Apache Spark", "أباتشي سبارك", r"\bspark\b", 1.5),
    ("Data Warehousing", "مستودعات البيانات", r"data warehous|snowflake|redshift|bigquery", 1.5), ("Data Modeling", "نمذجة البيانات", r"data model", 1.5),
    ("Automated Testing", "الاختبار الآلي", r"selenium|cypress|automated test|test automation", 1.5), ("Test Planning", "تخطيط الاختبارات", r"test (plans?|cases?|scripts?)", 1),
    ("Network Security", "أمن الشبكات", r"network security|firewalls?", 1.5), ("SIEM", "مراقبة الأحداث الأمنية", r"\bsiem\b|splunk", 1.5),
    ("Risk Assessment", "تقييم المخاطر", r"risk (assessment|management|analysis)", 1), ("Incident Response", "الاستجابة للحوادث", r"incident (response|handling|management)", 1.5),
    ("Security Standards", "معايير الأمن", r"\bnist\b|iso ?27001|\bsoc ?2\b", 1), ("Agile & Scrum", "أجايل وسكرم", r"\bagile\b|\bscrum\b", 0.5),
    ("Product Roadmaps", "خارطة طريق المنتج", r"roadmap", 1), ("User Stories", "قصص المستخدم", r"user stor(y|ies)|backlog", 0.5),
    ("Stakeholder Management", "إدارة أصحاب المصلحة", r"stakeholders?", 1), ("UX Basics", "أساسيات تجربة المستخدم", r"user experience|\bux\b", 1),
]
PRODUCT_ONLY = {"Stakeholder Management", "Product Roadmaps", "User Stories"}  # not technical skills for the other roles
YEARS = re.compile(r"(\d{1,2})\s*\+?\s*(?:(?:-|–|to)\s*\d{1,2}\s*\+?\s*)?(?:years?|yrs?)(?:['’]s?)?\s+(?:of\s+)?(?:[\w/&-]+\s+){0,4}experience", re.I)
DEGREES = [("bachelor", r"bachelor|\bb\.?s\.?\b(?= (in|degree))|\bdegree in\b"), ("master", r"master['’]?s? (degree|in|of)"), ("phd", r"\bph\.?d")]


def clean(df):
    """Return usable postings and a count of what each step removed."""
    log = {"raw_rows": len(df)}
    df = df.dropna(subset=["title", "description"]).copy()
    df["title"] = df.title.str.replace(r"\s+", " ", regex=True).str.strip()
    df["description"] = df.description.str.replace(r"\s+", " ", regex=True).str.strip()
    log["missing_title_or_description"] = log["raw_rows"] - len(df)
    before = len(df)
    df = df[df.description.str.len() >= 200]
    log["description_too_short"] = before - len(df)
    before = len(df)
    df = df.drop_duplicates("job_id")
    key = df.description.str.lower().str.replace(r"\W+", "", regex=True)
    df = df[~pd.DataFrame({"t": df.title.str.lower(), "c": df.company_name.fillna(""), "d": key}).duplicated()]
    log["duplicates"] = before - len(df)
    log["clean_rows"] = len(df)
    return df, log


def yearly_salary(df):
    """Yearly US dollars. Impossible values become missing instead of skewing the range."""
    hours = df.pay_period.map({"YEARLY": 1, "MONTHLY": 12, "BIWEEKLY": 26, "WEEKLY": 52, "HOURLY": 2080})
    middle = df.med_salary.fillna((df.min_salary + df.max_salary) / 2) * hours
    return middle.where((df.currency.fillna("USD") == "USD") & middle.between(25_000, 500_000))


def required_years(text):
    found = [int(n) for n in YEARS.findall(text) if 0 < int(n) <= 15]
    return min(found) if found else None


def build():
    columns = ["job_id", "company_name", "title", "description", "max_salary", "med_salary", "min_salary", "pay_period", "currency"]
    df, log = clean(pd.read_csv(ROOT / "raw" / "postings.csv", usecols=columns))
    title = df.title.str.lower()
    taken = pd.Series(False, index=df.index)
    jobs, counts = [], {}
    for rid, en, ar, cat, cat_ar, yes, no in ROLES:
        hit = title.str.contains(yes, regex=True) & ~title.str.contains(no, regex=True) & ~taken
        taken |= hit
        rows = df[hit]
        text = rows.description.str.lower()
        share = sorted(((text.str.contains(p, regex=True).mean(), n, a, w) for n, a, p, w in SKILLS if n not in PRODUCT_ONLY or rid == "product-manager"), key=lambda s: (-s[0], s[1]))[:6]
        top = share[0][0]
        skills = [{"name": n, "nameAr": a, "requiredLevel": 4 if s >= 0.4 else 3, "weight": round(0.7 + 0.6 * s / top, 2),
                   "demandPct": round(100 * s), "learningWeeks": w} for s, n, a, w in share]
        years = rows.description.map(required_years).dropna()
        pay = yearly_salary(rows).dropna()
        degree = {d: text.str.contains(p, regex=True).mean() for d, p in DEGREES}
        counts[rid] = len(rows)
        jobs.append({"id": rid, "title": en, "titleAr": ar, "category": cat, "categoryAr": cat_ar,
                     "requiredExperience": float(years.median()), "minDegree": "bachelor" if degree["bachelor"] >= 0.4 else "any",
                     "salaryLow": int(round(pay.quantile(.25), -3)), "salaryHigh": int(round(pay.quantile(.75), -3)),
                     "postings": len(rows), "salaryPostings": len(pay), "experiencePostings": len(years), "coreSkills": skills})
    order = sorted(counts, key=counts.get, reverse=True)
    for job in jobs:
        place = order.index(job["id"]) / len(order)
        job["marketDemand"], job["marketDemandAr"] = ("High", "مرتفع") if place < 1/3 else ("Medium", "متوسط") if place < 2/3 else ("Lower", "أقل")
    log["postings_used"] = int(taken.sum())
    return jobs, log


if __name__ == "__main__":
    jobs, log = build()
    (ROOT / "data").mkdir(exist_ok=True)
    (ROOT / "data" / "jobs.js").write_text(
        "// Built by scripts/prepare_data.py from LinkedIn Job Postings (2023-2024).\n"
        "const DATA_SUMMARY = " + json.dumps(log) + ";\n"
        "const JOB_MARKET_DATABASE = " + json.dumps(jobs, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(json.dumps(log, indent=1))
    for j in jobs:
        print(f'{j["title"]:27} n={j["postings"]:5} exp={j["requiredExperience"]} ({j["experiencePostings"]}) pay={j["salaryLow"]}-{j["salaryHigh"]} ({j["salaryPostings"]}) {j["minDegree"]} {j["marketDemand"]} |',
              ", ".join(f'{s["name"]} {s["demandPct"]}%' for s in j["coreSkills"]))

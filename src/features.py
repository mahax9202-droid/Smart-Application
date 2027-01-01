"""Turn a (resume, job description) pair into numbers a model can learn from.

Every rule here is mirrored in app/model.js, so the browser gives the same
answer as Python. tests/test_parity.py checks that.
"""
import math
import re
from collections import Counter

TOKEN = re.compile(r"[a-z][a-z0-9+#]*")
YEARS = re.compile(r"(\d{1,2})\s*\+?\s*(?:-|to)?\s*(?:\d{1,2})?\s*\+?\s*(?:years|yrs|year)")
RANGE = re.compile(r"(?:\d{1,2}/)?((?:19|20)\d{2})\s*(?:-|–|to)\s*(?:(?:\d{1,2}/)?((?:19|20)\d{2})|current|present)")
DATA_YEAR = 2024  # the postings are from 2023-2024, so "present" means 2024

STOP = set("""a about above after all also am an and any are as at be been being below between both but by can
could did do does doing down during each etc few for from further had has have having he her here hers him his how i
if in into is it its itself just may me more most must my no nor not now of off on once only or other our ours out over
own per plus same she should so some such than that the their theirs them then there these they this those through to
too under until up us very was we were what when where which while who whom why will with within would you your yours
company name city state""".split())

# Canonical skill -> ways it is written. Matched on whole words.
SKILLS = {
    "Python": ["python"], "Java": ["java"], "JavaScript": ["javascript"], "TypeScript": ["typescript"],
    "C#": ["c#"], "C++": ["c++"], "SQL": ["sql", "mysql", "postgresql", "t sql"], "R": ["r programming", "rstudio"],
    "Scala": ["scala"], "PHP": ["php"], "HTML/CSS": ["html", "css", "html5", "css3"], "React": ["react", "reactjs"],
    "Angular": ["angular", "angularjs"], "Node.js": ["node js", "nodejs"], ".NET": ["asp net", "net framework", "net core"],
    "Spring": ["spring boot", "spring mvc", "spring framework"], "AWS": ["aws", "amazon web services"],
    "Azure": ["azure"], "Google Cloud": ["gcp", "google cloud"], "Docker": ["docker"],
    "Kubernetes": ["kubernetes", "k8s"], "Terraform": ["terraform"], "Jenkins": ["jenkins"], "Git": ["git", "github", "gitlab"],
    "Linux": ["linux", "unix"], "CI/CD": ["ci cd", "continuous integration"], "Machine Learning": ["machine learning"],
    "Deep Learning": ["deep learning", "tensorflow", "pytorch", "keras"], "NLP": ["nlp", "natural language processing"],
    "Spark": ["spark", "pyspark"], "Hadoop": ["hadoop", "hive"], "Kafka": ["kafka"], "Airflow": ["airflow"],
    "Snowflake": ["snowflake"], "Databricks": ["databricks"], "ETL": ["etl", "ssis", "informatica"],
    "Data Warehousing": ["data warehouse", "data warehousing", "redshift"], "Data Modeling": ["data modeling", "data models"],
    "Statistics": ["statistics", "statistical"], "Tableau": ["tableau"], "Power BI": ["power bi", "powerbi"],
    "Excel": ["excel"], "SAP": ["sap"], "Salesforce": ["salesforce"], "Oracle": ["oracle"], "MongoDB": ["mongodb"],
    "REST APIs": ["rest api", "rest apis", "restful"], "Microservices": ["microservices"], "Agile": ["agile", "scrum"],
    "Jira": ["jira"], "Project Management": ["project management", "pmp"], "Accounting": ["accounting", "gaap"],
    "Accounts Payable": ["accounts payable"], "Accounts Receivable": ["accounts receivable"],
    "Financial Reporting": ["financial reporting", "financial statements"], "Budgeting": ["budgeting", "budgets"],
    "Forecasting": ["forecasting"], "Auditing": ["audit", "audits", "auditing"], "Tax": ["tax", "taxes"],
    "Payroll": ["payroll"], "QuickBooks": ["quickbooks"], "Month-end Close": ["month end", "monthly close"],
    "General Ledger": ["general ledger"], "Reconciliation": ["reconciliation", "reconciliations"],
    "AutoCAD": ["autocad"], "SolidWorks": ["solidworks"], "MATLAB": ["matlab"], "PLC": ["plc", "plcs"],
    "Electrical Engineering": ["electrical engineering", "electrical"], "Mechanical Engineering": ["mechanical engineering", "mechanical"],
    "Manufacturing": ["manufacturing"], "Quality Assurance": ["quality assurance", "quality control"],
    "Testing": ["test cases", "test plans", "automated testing", "unit testing"], "Network Security": ["network security", "firewalls", "firewall"],
    "Cybersecurity": ["cybersecurity", "cyber security", "information security"], "Sales": ["sales"],
    "Business Development": ["business development"], "Marketing": ["marketing"], "SEO": ["seo"],
    "Customer Service": ["customer service"], "CRM": ["crm"], "Recruiting": ["recruiting", "recruitment"],
    "Supply Chain": ["supply chain", "logistics"], "Construction": ["construction"], "Leadership": ["leadership"],
}

FEATURES = ["text_similarity", "keyword_coverage", "title_coverage", "skill_coverage", "missing_skills",
            "years_required", "years_gap", "education_gap"]


def tokens(text):
    return [t for t in TOKEN.findall(text.lower()) if t not in STOP]


def find_skills(text):
    flat = " " + " ".join(re.findall(r"[a-z0-9+#]+", text.lower())) + " "
    return [name for name, forms in SKILLS.items() if any(f" {f} " in flat for f in forms)]


def years_required(text):
    found = [int(y) for y in YEARS.findall(text.lower()) if 0 < int(y) <= 20]
    return max(found) if found else 0


def years_worked(text):
    """Years covered by date ranges in the resume, counting overlaps once."""
    covered = set()
    for start, end in RANGE.findall(text.lower()):
        first, last = int(start), int(end) if end else DATA_YEAR
        if 1960 <= first <= last <= DATA_YEAR:
            covered.update(range(first, last))
    return min(max(len(covered), years_required(text)), 40)


def education(text):
    flat = " " + " ".join(re.findall(r"[a-z]+", text.lower())) + " "
    if any(f" {w} " in flat for w in ("phd", "ph d", "doctorate", "doctoral")):
        return 4
    if any(f" {w} " in flat for w in ("master", "masters", "mba", "master s")):
        return 3
    if any(f" {w} " in flat for w in ("bachelor", "bachelors", "bachelor s", "undergraduate")):
        return 2
    return 1 if any(f" {w} " in flat for w in ("associate degree", "associates", "diploma")) else 0


def describe(text):
    """Everything we need from one document, computed once."""
    toks = tokens(text)
    return {"counts": Counter(toks), "first": set(toks[:25]), "skills": set(find_skills(text)),
            "years_required": years_required(text), "years_worked": years_worked(text), "education": education(text)}


def fit_idf(descriptions, min_df=3, max_terms=8000):
    """Word weights learned from the training documents only."""
    df = Counter()
    for d in descriptions:
        df.update(d["counts"].keys())
    kept = sorted((t for t in df if df[t] >= min_df), key=lambda t: (-df[t], t))[:max_terms]
    n = len(descriptions)
    return {t: math.log((1 + n) / (1 + df[t])) + 1 for t in kept}


def vector(d, idf):
    v = {t: (1 + math.log(c)) * idf[t] for t, c in d["counts"].items() if t in idf}
    norm = math.sqrt(sum(x * x for x in v.values())) or 1.0
    return {t: x / norm for t, x in v.items()}


def pair_features(r, j, rv, jv, idf):
    small, big = (rv, jv) if len(rv) < len(jv) else (jv, rv)
    similarity = sum(x * big[t] for t, x in small.items() if t in big)
    top = sorted(jv, key=lambda t: (-jv[t], t))[:30]
    total = sum(jv[t] for t in top)
    coverage = sum(jv[t] for t in top if t in rv) / total if total else 0.0
    first = [t for t in j["first"] if t in idf]
    title = sum(idf[t] for t in first if t in rv) / sum(idf[t] for t in first) if first else 0.0
    wanted = j["skills"]
    have = len(wanted & r["skills"])
    return [similarity, coverage, title, have / len(wanted) if wanted else 0.5, len(wanted) - have,
            j["years_required"], max(0, j["years_required"] - r["years_worked"]), max(0, j["education"] - r["education"])]

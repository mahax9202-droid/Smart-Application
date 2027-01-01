"""
Cleans Saudi monthly salaries and builds data/saudi.js.

    python scripts/saudi_salaries.py

Needs two files in raw/saudi/:
  Jadarat_data.csv           job ads from the Jadarat platform (Kaggle, CC0)
  labor_market_2026_q3.xlsx  Labor Market Statistics, third quarter of 2026 (GASTAT)
"""
import json
import re
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
WAGES = ROOT / "raw" / "saudi" / "labor_market_2026_q3.xlsx"
MIN_ADS, MIN_EMPLOYERS = 5, 4       # fewer than this is not enough for a salary range
LOWEST, HIGHEST = 1_500, 100_000    # riyals a month; anything outside is a typing mistake

# Job in the app: pattern for the Arabic titles used in the ads. The first match wins.
TITLES = [
    ("accounting-manager", r"^مدير (مالي|حسابات)$|^مراقب مالي"),
    ("bookkeeper", r"^محصل$|^كاتب (حسابات|محاسبة)"),
    ("auditor", r"مدقق|مراجع (حسابات|داخلي)"),
    ("cashier", r"^موظف صندوق|^أمين صندوق"),
    ("accountant", r"^محاسب"),
    ("financial-analyst", r"محلل مالي"),
    ("bank-teller", r"صراف"),
    ("store-manager", r"^مدير (متجر|معرض)"),
    ("restaurant-manager", r"^مدير (مطعم|مقهى|خدمات أطعمة)"),
    ("chef", r"^طاهي|^طباخ|محضر أطعمة|معد وجبات|صانع حلويات"),
    ("server", r"^نادل|^قهوجي|كاونتر مأكولات"),
    ("housekeeper", r"تنظيف(?! وتدبير)|عامل نظافة|تدبير منزلي"),
    ("account-manager", r"^مدير حساب عميل"),
    ("sales-manager", r"^مدير مبيعات"),
    ("sales-representative", r"^بائع|^مندوب مبيعات|^أخصائي مبيعات"),
    ("customer-service", r"خدمة (ال)?عملاء(?<!^مدير خدمة العملاء)|^كاتب اتصال"),
    ("business-development", r"^مدير تطوير أعمال"),
    ("marketing-manager", r"^مدير تسويق"),
    ("marketing-specialist", r"^أخصائي تسويق"),
    ("social-media", r"تواصل اجتماعي|^مدير إعلام رقمي"),
    ("content-writer", r"محرر|كاتب محتوى"),
    ("graphic-designer", r"^مصمم (جرافيك|إعلان|وسائط)"),
    ("interior-designer", r"معماري داخلي|تصميم داخلي|مصمم داخلي"),
    ("architect", r"^مهندس معماري$"),
    ("recruiter", r"توظيف"),
    ("trainer", r"^أخصائي تدريب|^مدرب|^مدير تدريب"),
    ("hr-specialist", r"^(أخصائي|كاتب) (عمليات )?موارد بشرية"),
    ("executive-assistant", r"^سكرتير تنفيذي|^مدير مكتب"),
    ("paralegal", r"^سكرتير قانوني|^أخصائي قانوني"),
    ("lawyer", r"^محامي|^مستشار قانوني"),
    ("administrative-assistant", r"^مساعد إداري|^سكرتير|^مدخل بيانات|^موظف استقبال"),
    ("project-manager", r"إدارة مشاريع|^مدير مشروع"),
    ("operations-manager", r"^مدير (عمليات تشغيل|عمليات$|فرع)"),
    ("general-manager", r"^مدير عام|^رئيس تنفيذي"),
    ("supply-chain", r"مشتريات|سلاسل|لوجست|^أخصائي مستودعات"),
    ("warehouse", r"^أمين مخزن|تعبئة وتغليف|مستودع|رافعة شوكية"),
    ("truck-driver", r"^سائق (سيارة|شاحنة|حافلة)"),
    ("security-guard", r"^حارس أمن|^جندي أمن|كاميرات أمنية"),
    ("production-supervisor", r"^مشرف (إنتاج|تصنيع)"),
    ("construction-manager", r"^مشرف (موقع إنشائي|إنشاء)|^مدير إنشاء"),
    ("civil-engineer", r"^مهندس (مدني|إنشائي)"),
    ("electrical-engineer", r"^مهندس كهربائي"),
    ("mechanical-engineer", r"^مهندس ميكانيكي"),
    ("industrial-engineer", r"^مهندس صناعي"),
    ("quality-engineer", r"^(أخصائي|مهندس|مراقب) (ال)?جودة"),
    ("hvac", r"تدفئة وتهوية"),
    ("electrician", r"^كهربائي(?! سيارات)|^فني كهربائي"),
    ("mechanic", r"^ميكانيكي سيارات|ميكانيكي محركات"),
    ("maintenance-technician", r"^فني صيانة|^فني كهروميكانيك"),
    ("machinist", r"لحام|آلة درفلة"),
    ("pharmacy-technician", r"^فني صيدلة"),
    ("pharmacist", r"^صيدلي"),
    ("dental-assistant", r"^مساعد طبيب أسنان|صحة فم وأسنان"),
    ("physician", r"^طبيب (?!أسنان)"),
    ("radiology", r"أشعة|تقنية إشعاعية"),
    ("lab-technician", r"(?<!محضر )مختبر(?! علوم)"),
    ("occupational-therapist", r"علاج وظيفي|نطق|تخاطب"),
    ("physical-therapist", r"^أخصائي علاج طبيعي"),
    ("registered-nurse", r"^أخصائي تمريض|^ممرض"),
    ("practical-nurse", r"^فني تمريض"),
    ("nursing-assistant", r"رعاية مرضى|^مساعد صحي"),
    ("mental-health", r"^أخصائي نفسي"),
    ("teacher", r"^معلم|^مدرس"),
    ("database-administrator", r"قواعد بيانات|قاعدة بيانات"),
    ("security-analyst", r"^(?!مدير موارد).*أمن (نظم|بيانات|المعلومات|سيبراني$)"),
    ("network-engineer", r"^مهندس شبكات|^أخصائي إدارة شبكات"),
    ("systems-administrator", r"^أخصائي خوادم|^مهندس نظم تقنية"),
    ("cloud-architect", r"سحابية"),
    ("it-support", r"دعم (فني|تقنية)|^فني (عمليات|شبكات) تقنية"),
    ("bi-developer", r"ذكاء أعمال"),
    ("data-analyst", r"^محلل بيانات"),
    ("business-analyst", r"^محلل (نظم المعلومات|أعمال)|استشارات أعمال"),
    ("software-engineer", r"^مطور برامج|^محلل مبرمج"),
    ("frontend-developer", r"^مطور مواقع"),
]

# Average monthly wage of Saudis in the private sector (basic salary and housing) and their number in thousands, by major occupation group.
# Labor Market Snapshot, third quarter of 2026, National Labor Observatory, page 24 (Figure 12). They cover every job, including those with few ads.
GROUPS = {
    "managers": ("Managers", "المديرون", 22_400, 241),
    "specialists": ("Professionals", "الاختصاصيون", 11_000, 896),
    "technicians": ("Technicians", "الفنيون", 8_300, 549),
    "clerical": ("Clerical jobs", "الأعمال المكتبية", 6_100, 551),
    "services": ("Services and sales", "الخدمات والمبيعات", 5_200, 328),
    "trades": ("Craft trades", "الحرفيون", 7_400, 55),
    "operators": ("Drivers and machine operators", "السائقون ومشغلو الآلات", 9_200, 75),
}
OTHER_GROUP = (6_600, 57)  # elementary jobs, only needed to check the total
# The same report, pages 33 and 34: all Saudis in the private sector.
PRIVATE_SECTOR = {"all": 9_653, "median": 5_222, "women": 6_884, "men": 11_690}
# Groups follow the international job classification (ISCO-08). Jobs not listed here are professionals.
GROUP_OF = {
    "managers": "product-manager marketing-manager business-development operations-manager restaurant-manager store-manager accounting-manager sales-manager "
                "program-manager construction-manager general-manager project-manager",
    "technicians": "qa-engineer medical-assistant pharmacy-technician lab-technician paralegal it-support practical-nurse dental-assistant radiology "
                   "maintenance-technician production-supervisor account-manager",
    "clerical": "bookkeeper customer-service administrative-assistant executive-assistant bank-teller warehouse",
    "services": "sales-representative cashier chef security-guard server housekeeper nursing-assistant",
    "trades": "electrician hvac mechanic machinist",
    "operators": "truck-driver",
}
# The lowest monthly salary that counts a Saudi employee towards the Saudization rate of a profession.
# Each figure was read in the announcement of the Ministry of Human Resources (links in the README).
RULES = {
    "engineering": (8_000, 2026, "Engineering", "المهن الهندسية", "architect mechanical-engineer electrical-engineer civil-engineer industrial-engineer"),
    "marketing": (5_500, 2026, "Marketing", "مهن التسويق", "marketing-manager marketing-specialist graphic-designer"),
    "accounting": (6_000, 2025, "Accounting", "المهن المحاسبية", "accountant auditor accounting-manager"),
    "accounting-diploma": (4_500, 2025, "Accounting, diploma", "المهن المحاسبية للدبلوم", "bookkeeper"),
    "health": (7_000, 2025, "Health specialists", "أخصائيو المهن الصحية", "physical-therapist"),
    "health-technician": (5_000, 2025, "Health technicians", "فنيو المهن الصحية", "lab-technician radiology"),
    "pharmacy": (7_000, 2022, "Pharmacists", "الصيادلة", "pharmacist"),
    "legal": (5_500, 2021, "Legal jobs", "المهن القانونية", "lawyer paralegal"),
    "it": (7_000, 2021, "IT specialists", "المهن التقنية التخصصية",
           "ai-engineer ml-engineer forward-deployed-engineer prompt-engineer ai-consultant data-scientist data-analyst data-engineer bi-developer database-administrator software-engineer "
           "frontend-developer backend-developer fullstack-engineer mobile-developer qa-engineer devops-engineer cloud-architect security-analyst "
           "network-engineer systems-administrator business-analyst embedded-engineer"),
    "it-technician": (5_000, 2021, "IT technicians", "المهن التقنية الفنية", "it-support"),
}
REGIONS = {"الرياض": "Riyadh", "مكة المكرمة": "Makkah", "المنطقة الشرقية": "Eastern Province", "المدينة المنورة": "Madinah", "الباحة": "Al Bahah", "عسير": "Asir",
           "القصيم": "Qassim", "حائل": "Hail", "تبوك": "Tabuk", "جازان": "Jazan", "نجران": "Najran", "الحدود الشمالية": "Northern Borders", "الجوف": "Al Jawf"}
TOWNS = [{"name": "Harmah", "nameAr": "حرمة", "region": "Riyadh"}]  # listed before the 13 regions
MIN_REGION_ADS = 20
AGES = {"15-24": "15–24", "25-34": "25–34", "35-44": "35–44", "45-54": "45–54", "+55": "55+"}
DEGREES = {"Upper secondary education": ("High school", "ثانوية عامة"), "Short-cycle tertiary education": ("Diploma", "دبلوم"),
           "Bachelor’s or equivalent level": ("Bachelor's", "بكالوريوس"), "Master’s or equivalent level": ("Master's", "ماجستير"),
           "Doctoral or equivalent level": ("Ph.D.", "دكتوراه")}


def squash(text):
    """One spelling: no vowel marks, single spaces, one form of specialist."""
    text = re.sub(r"[\u064B-\u0652\u0640]", "", str(text))
    return re.sub(r"\s+", " ", text).strip().replace("اخصائي", "أخصائي")


def job_for(title):
    title = squash(title)
    return next((job for job, pattern in TITLES if re.search(pattern, title)), None)


def clean(raw):
    """Returns one row per real ad with a believable monthly salary, and what was removed."""
    log = {"raw_ads": len(raw)}
    ads = raw.drop_duplicates("job_post_id")
    log["repeated_ids"] = log["raw_ads"] - len(ads)
    ads = ads.assign(title=ads.job_title.map(squash),
                     pay=pd.to_numeric(ads.benefits.str.extract(r"'Salary', '([\d.]+)'")[0], errors="coerce"),
                     years=ads.exper.str.extract(r"(\d+)")[0].astype(float),
                     english=ads.qualif.fillna("").str.contains(r"[إا]ن[جقغ]ل[يى]|english", case=False, regex=True))
    size = len(ads)
    ads = ads[ads.pay.between(LOWEST, HIGHEST)]
    log["unbelievable_salary"] = size - len(ads)
    # An employer that posts the same job again at the same pay would count twice.
    size = len(ads)
    ads = ads.drop_duplicates(["comp_no", "title", "city", "pay", "years"])
    log["reposts"] = size - len(ads)
    log["clean_ads"] = len(ads)
    return ads, log


def sheet_rows(path, table):
    """Rows of the sheet whose text holds the table title, such as "Table 6-2". Reads the xlsx file with the standard library."""
    space, link = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}, "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
    with zipfile.ZipFile(path) as book:
        text = lambda e: "".join(t.text or "" for t in e.iter("{%s}t" % space["m"]))
        shared = [text(s) for s in ET.fromstring(book.read("xl/sharedStrings.xml")).findall("m:si", space)]
        files = {r.get("Id"): r.get("Target") for r in ET.fromstring(book.read("xl/_rels/workbook.xml.rels"))}
        for sheet in ET.fromstring(book.read("xl/workbook.xml")).find("m:sheets", space):
            target, rows = files[sheet.get(link)], []
            for row in ET.fromstring(book.read(target.lstrip("/") if target.startswith("/") else "xl/" + target)).iter("{%s}row" % space["m"]):
                cells = {}
                for cell in row.findall("m:c", space):
                    value = cell.find("m:v", space)
                    found = text(cell) if cell.get("t") == "inlineStr" else "" if value is None else shared[int(value.text)] if cell.get("t") == "s" else value.text
                    if (found or "").strip():
                        cells[re.sub(r"\d", "", cell.get("r"))] = re.sub(r"\s+", " ", found).strip()
                rows.append(cells)
            if any(table in row.values() for row in rows):
                return rows
    raise ValueError(f"{table} is not in the file")


def official_wages(rows, labels, column):
    """Saudi wages for the wanted rows: men, women and all, in the three columns after the label. Numbers that cannot be right stop the build."""
    found = {}
    for row in rows:
        label = row.get(column, "").replace("+ ", "+")
        if label not in labels or label in found:
            continue
        men, women, everyone = (float(row[c]) for c in "ABCDEFG"["ABCDEFG".index(column) + 1:][:3])
        if not (LOWEST <= women <= HIGHEST and LOWEST <= men <= HIGHEST and min(men, women) <= everyone <= max(men, women)):
            raise ValueError(f"Wrong wages in the row {label}")
        found[label] = {"women": round(women, -1), "men": round(men, -1), "all": round(everyone, -1)}
    if set(found) != set(labels):
        raise ValueError(f"Missing rows: {set(labels) - set(found)}")
    return {label: {k: int(v) for k, v in found[label].items()} for label in labels}


def enough(ads):
    return len(ads) >= MIN_ADS and ads.comp_no.nunique() >= MIN_EMPLOYERS


def starting_pay(job, group, ads, group_starts):
    """Newest source first: the official minimum, then ads for beginners, then the lower ads, then beginners in the whole group."""
    rule = next((key for key, (*_, jobs) in RULES.items() if job in jobs.split()), None)
    if rule:
        return {"pay": RULES[rule][0], "from": "rule", "rule": rule}
    beginners = ads[ads.years <= 1]
    if enough(beginners):
        return {"pay": spread(beginners.pay)["mid"], "from": "ads", "ads": len(beginners)}
    if enough(ads):
        return {"pay": spread(ads.pay)["low"], "from": "low", "ads": len(ads)}
    return {"pay": group_starts[group]["mid"], "from": "group", "ads": group_starts[group]["ads"]}


def spread(pay):
    low, mid, high = (int(round(pay.quantile(q) / 100) * 100) for q in (0.25, 0.5, 0.75))
    return {"ads": len(pay), "low": low, "mid": mid, "high": high}


def build(raw, job_ids, by_age, by_degree):
    ads, log = clean(raw)
    ads = ads.assign(job=ads.title.map(job_for))
    log["matched_ads"] = int(ads.job.notna().sum())
    group_of = {job: group for group, jobs in GROUP_OF.items() for job in jobs.split()}
    counted = [(pay, people) for *_, pay, people in GROUPS.values()] + [OTHER_GROUP]
    mean = sum(pay * people for pay, people in counted) / sum(people for _, people in counted)
    if abs(mean / PRIVATE_SECTOR["all"] - 1) > 0.02:
        raise ValueError("The group wages do not add up to the average for all Saudis")
    groups = {key: {"name": en, "nameAr": ar, "pay": pay} for key, (en, ar, pay, _) in GROUPS.items()}
    group_in_ads = ads.job.map(lambda job: group_of.get(job, "specialists"), na_action="ignore")
    group_starts = {key: spread(ads[(group_in_ads == key) & (ads.years <= 1)].pay) for key in GROUPS}
    jobs = {}
    for job in job_ids:
        found = ads[ads.job == job]
        entry = {"group": group_of.get(job, "specialists"), "ads": len(found)}
        if enough(found):
            entry |= spread(found.pay)
            if len(found) >= 10:
                entry["english"] = int(round(found.english.mean() * 100))
        entry["start"] = starting_pay(job, entry["group"], found, group_starts)
        jobs[job] = entry
    log["jobs_with_range"] = sum("mid" in j for j in jobs.values())
    steps = [(0, 1, "0"), (2, 3, "2"), (4, 6, "4"), (7, 99, "7+")]
    by_years = [{"years": label, **spread(ads[ads.years.between(a, b)].pay)} for a, b, label in steps]
    by_region = []
    for arabic, english in REGIONS.items():
        part = ads[ads.region == arabic]
        by_region.append({"name": english, "nameAr": arabic, **(spread(part.pay) if len(part) >= MIN_REGION_ADS else {"ads": len(part)})})
    rules = {key: {"pay": pay, "year": year, "name": en, "nameAr": ar} for key, (pay, year, en, ar, _) in RULES.items()}
    official = {"byAge": [{"name": AGES[k], "nameAr": AGES[k], **v} for k, v in official_wages(by_age, AGES, "B").items()],
                "byDegree": [{"name": DEGREES[k][0], "nameAr": DEGREES[k][1], **v} for k, v in official_wages(by_degree, DEGREES, "A").items()]}
    return {"summary": log, "groups": groups, "jobs": jobs, "byYears": by_years, "byRegion": by_region, "towns": TOWNS, "rules": rules, "official": official, "private": PRIVATE_SECTOR}, ads


def main():
    source = (ROOT / "data" / "jobs.js").read_text(encoding="utf-8")
    job_ids = re.findall(r'"?id"?: ?"([\w-]+)"', source)
    raw = pd.read_csv(ROOT / "raw" / "saudi" / "Jadarat_data.csv", dtype={"job_post_id": str})
    data, ads = build(raw, job_ids, sheet_rows(WAGES, "Table 6-1-1"), sheet_rows(WAGES, "Table 6-2"))
    (ROOT / "data" / "saudi.js").write_text("// Built by scripts/saudi_salaries.py. Riyals a month.\nconst SAUDI_PAY = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8", newline="\n")
    print(json.dumps(data["summary"], indent=1))
    return data, ads


if __name__ == "__main__":
    main()

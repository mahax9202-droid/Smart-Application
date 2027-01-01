"""
Cleans Saudi monthly salaries and builds data/saudi.js.

    python scripts/saudi_salaries.py

Needs two files in raw/saudi/:
  Jadarat_data.csv  job ads from the Jadarat platform (Kaggle, CC0)
  profession.csv    average private-sector salary by profession (KAPSARC data portal)
"""
import json
import re
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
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

# Groups in the official table. They cover every job, including those with too few ads.
GROUPS = {
    "managers": ("Administrative and business directors", "Managers", "المديرون"),
    "specialists": ("Scientific, technical and human specialists", "Specialists", "الاختصاصيون"),
    "technicians": ("Scientific, technical and human technicians", "Technicians", "الفنيون"),
    "clerical": ("Clerical jobs", "Clerical jobs", "الوظائف الكتابية"),
    "sales": ("Sales jobs", "Sales jobs", "وظائف البيع"),
    "services": ("Services jobs", "Service jobs", "وظائف الخدمات"),
    "trades": ("Auxiliary basic engineering jobs", "Engineering support trades", "المهن الهندسية المساعدة"),
}
GROUP_OF = {
    "managers": "product-manager marketing-manager business-development operations-manager restaurant-manager store-manager accounting-manager sales-manager "
                "customer-success program-manager construction-manager general-manager project-manager",
    "technicians": "qa-engineer medical-assistant pharmacy-technician lab-technician paralegal it-support practical-nurse dental-assistant radiology "
                   "maintenance-technician production-supervisor",
    "clerical": "bookkeeper customer-service administrative-assistant executive-assistant bank-teller",
    "sales": "sales-representative account-manager cashier",
    "services": "chef security-guard server housekeeper nursing-assistant",
    "trades": "warehouse truck-driver electrician hvac mechanic machinist",
}
REGIONS = {"الرياض": "Riyadh", "مكة المكرمة": "Makkah", "المنطقة الشرقية": "Eastern Province", "المدينة المنورة": "Madinah", "الباحة": "Al Bahah", "عسير": "Asir",
           "القصيم": "Qassim", "حائل": "Hail", "تبوك": "Tabuk", "جازان": "Jazan", "نجران": "Najran", "الحدود الشمالية": "Northern Borders", "الجوف": "Al Jawf"}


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


def spread(pay):
    low, mid, high = (int(round(pay.quantile(q) / 100) * 100) for q in (0.25, 0.5, 0.75))
    return {"ads": len(pay), "low": low, "mid": mid, "high": high}


def build(raw, averages, job_ids):
    ads, log = clean(raw)
    ads = ads.assign(job=ads.title.map(job_for))
    log["matched_ads"] = int(ads.job.notna().sum())
    group_of = {job: group for group, jobs in GROUP_OF.items() for job in jobs.split()}
    latest = averages[averages.year == averages.year.max()]
    saudis = latest[latest.nationality == "Saudis"].set_index(["profession", "gender"]).salary
    groups = {key: {"name": en, "nameAr": ar, "women": int(round(saudis[source, "Female"], -2)), "men": int(round(saudis[source, "Male"], -2))}
              for key, (source, en, ar) in GROUPS.items()}
    jobs = {}
    for job in job_ids:
        found = ads[ads.job == job]
        entry = {"group": group_of.get(job, "specialists"), "ads": len(found)}
        if len(found) >= MIN_ADS and found.comp_no.nunique() >= MIN_EMPLOYERS:
            entry |= spread(found.pay)
            if len(found) >= 10:
                entry["english"] = int(round(found.english.mean() * 100))
        jobs[job] = entry
    log["jobs_with_range"] = sum("mid" in j for j in jobs.values())
    steps = [(0, 1, "0"), (2, 3, "2"), (4, 6, "4"), (7, 99, "7+")]
    by_years = [{"years": label, **spread(ads[ads.years.between(a, b)].pay)} for a, b, label in steps]
    by_region = [{"name": REGIONS[name], "nameAr": name, **spread(part.pay)} for name, part in ads.groupby("region") if name in REGIONS and len(part) >= 20]
    by_region.sort(key=lambda r: -r["ads"])
    log["average_year"] = int(averages.year.max())
    return {"summary": log, "groups": groups, "jobs": jobs, "byYears": by_years, "byRegion": by_region}, ads


def main():
    source = (ROOT / "data" / "jobs.js").read_text(encoding="utf-8")
    job_ids = re.findall(r'"?id"?: ?"([\w-]+)"', source)
    raw = pd.read_csv(ROOT / "raw" / "saudi" / "Jadarat_data.csv", dtype={"job_post_id": str})
    data, ads = build(raw, pd.read_csv(ROOT / "raw" / "saudi" / "profession.csv"), job_ids)
    (ROOT / "data" / "saudi.js").write_text("// Built by scripts/saudi_salaries.py. Riyals a month.\nconst SAUDI_PAY = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8", newline="\n")
    print(json.dumps(data["summary"], indent=1))
    return data, ads


if __name__ == "__main__":
    main()

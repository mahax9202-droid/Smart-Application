"""
Clean the LinkedIn Job Postings (2023-2024) data and build data/jobs.js.

    python scripts/prepare_data.py

Put postings.csv (Kaggle: arshkon/linkedin-job-postings) in the raw/ folder first.
"""
import json
import os
import re
from concurrent.futures import ProcessPoolExecutor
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
    ("ux-designer", "UX / UI Designer", "مصمم تجربة وواجهات المستخدم", "Design", "التصميم", r"\b(ux|ui|user experience|product) designer|ux/ui|ui/ux", r"intern\b"),
    ("graphic-designer", "Graphic Designer", "مصمم جرافيك", "Design", "التصميم", r"graphic design", r"intern\b"),
    ("interior-designer", "Interior Designer", "مصمم داخلي", "Design", "التصميم", r"interior design", r"intern\b"),
    ("architect", "Architect", "مهندس معماري", "Design", "التصميم", r"^(project |senior |design |licensed |intermediate |job )*architect\b|architectural designer", r"intern\b|software|data|cloud|solution|enterprise|security|system|network|technical|azure|aws|salesforce|application"),
    ("mechanical-engineer", "Mechanical Engineer", "مهندس ميكانيكا", "Engineering", "الهندسة", r"mechanical (design )?engineer", r"intern\b"),
    ("electrical-engineer", "Electrical Engineer", "مهندس كهرباء", "Engineering", "الهندسة", r"electrical (design |project )?engineer", r"intern\b"),
    ("civil-engineer", "Civil Engineer", "مهندس مدني", "Engineering", "الهندسة", r"civil (design |project )?engineer|structural engineer", r"intern\b"),
    ("industrial-engineer", "Industrial / Manufacturing Engineer", "مهندس صناعي", "Engineering", "الهندسة", r"(industrial|manufacturing|process) engineer", r"intern\b"),
    ("quality-engineer", "Quality Engineer", "مهندس جودة", "Engineering", "الهندسة", r"quality engineer", r"intern\b|software"),
    ("embedded-engineer", "Embedded Systems Engineer", "مهندس أنظمة مدمجة", "Engineering", "الهندسة", r"embedded|firmware", r"intern\b"),
    ("registered-nurse", "Registered Nurse", "ممرض مسجل", "Healthcare", "الرعاية الصحية", r"registered nurse|\brn\b", r"intern\b|manager|director"),
    ("medical-assistant", "Medical Assistant", "مساعد طبي", "Healthcare", "الرعاية الصحية", r"medical assistant", r"intern\b"),
    ("pharmacist", "Pharmacist", "صيدلي", "Healthcare", "الرعاية الصحية", r"pharmacist", r"intern\b|tech"),
    ("pharmacy-technician", "Pharmacy Technician", "فني صيدلة", "Healthcare", "الرعاية الصحية", r"pharmacy tech", r"intern\b"),
    ("physical-therapist", "Physical Therapist", "أخصائي علاج طبيعي", "Healthcare", "الرعاية الصحية", r"physical therapist", r"intern\b|assistant"),
    ("physician", "Physician", "طبيب", "Healthcare", "الرعاية الصحية", r"\bphysician\b", r"intern\b|assistant|recruit|liaison|relations|coder|bill"),
    ("lab-technician", "Laboratory Technician", "فني مختبر", "Healthcare", "الرعاية الصحية", r"lab(oratory)? (technician|technologist|scientist)|medical technologist", r"intern\b"),
    ("mental-health", "Therapist / Counselor", "أخصائي نفسي", "Healthcare", "الرعاية الصحية", r"mental health|behavioral health|counselor|psycholog", r"intern\b|admission|college|school|director|nurse"),
    ("accountant", "Accountant", "محاسب", "Finance", "المالية والمحاسبة", r"\baccountant\b", r"intern\b"),
    ("financial-analyst", "Financial Analyst", "محلل مالي", "Finance", "المالية والمحاسبة", r"financial analyst", r"intern\b"),
    ("auditor", "Auditor", "مدقق حسابات", "Finance", "المالية والمحاسبة", r"\bauditor\b|internal audit", r"intern\b|night"),
    ("tax-specialist", "Tax Specialist", "أخصائي ضرائب", "Finance", "المالية والمحاسبة", r"\btax\b", r"intern\b"),
    ("bookkeeper", "Accounts Payable / Bookkeeping", "أمين دفاتر وحسابات دائنة", "Finance", "المالية والمحاسبة", r"bookkeep|accounts payable|accounts receivable", r"intern\b"),
    ("financial-advisor", "Financial Advisor", "مستشار مالي", "Finance", "المالية والمحاسبة", r"financial advis|wealth", r"intern\b"),
    ("marketing-manager", "Marketing Manager", "مدير تسويق", "Marketing", "التسويق والإعلام", r"marketing manager", r"intern\b"),
    ("marketing-specialist", "Marketing Specialist", "أخصائي تسويق", "Marketing", "التسويق والإعلام", r"marketing (specialist|coordinator|associate|analyst)|digital marketing", r"intern\b|director"),
    ("social-media", "Social Media Specialist", "أخصائي تواصل اجتماعي", "Marketing", "التسويق والإعلام", r"social media", r"intern\b"),
    ("content-writer", "Content Writer / Editor", "كاتب ومحرر محتوى", "Marketing", "التسويق والإعلام", r"content (writer|creator|strategist|editor)|copywriter|technical writer|\beditor\b", r"intern\b|video"),
    ("sales-representative", "Sales Representative", "مندوب مبيعات", "Sales & Service", "المبيعات وخدمة العملاء", r"sales (rep|associate|consultant|executive)", r"intern\b|manager"),
    ("account-manager", "Account Manager", "مدير حسابات العملاء", "Sales & Service", "المبيعات وخدمة العملاء", r"account (manager|executive)", r"intern\b"),
    ("customer-service", "Customer Service Representative", "ممثل خدمة عملاء", "Sales & Service", "المبيعات وخدمة العملاء", r"customer (service|support|care)", r"intern\b|manager|director"),
    ("business-development", "Business Development Manager", "مدير تطوير أعمال", "Sales & Service", "المبيعات وخدمة العملاء", r"business development", r"intern\b"),
    ("hr-specialist", "HR Specialist", "أخصائي موارد بشرية", "HR", "الموارد البشرية", r"human resources?|\bhr\b", r"intern\b|director"),
    ("recruiter", "Recruiter", "أخصائي توظيف", "HR", "الموارد البشرية", r"recruiter|talent acquisition", r"intern\b"),
    ("project-manager", "Project Manager", "مدير مشاريع", "Operations", "العمليات والإمداد", r"project manager", r"intern\b"),
    ("business-analyst", "Business Analyst", "محلل أعمال", "Operations", "العمليات والإمداد", r"business (systems )?analyst", r"intern\b"),
    ("operations-manager", "Operations Manager", "مدير عمليات", "Operations", "العمليات والإمداد", r"operations manager", r"intern\b"),
    ("supply-chain", "Supply Chain Specialist", "أخصائي سلاسل إمداد", "Operations", "العمليات والإمداد", r"supply chain|logistics|procurement|\bbuyer\b", r"intern\b"),
    ("warehouse", "Warehouse Associate", "موظف مستودع", "Operations", "العمليات والإمداد", r"warehouse", r"intern\b|manager|director"),
    ("truck-driver", "Driver", "سائق", "Operations", "العمليات والإمداد", r"\bdriver\b", r"intern\b|software|engineer"),
    ("teacher", "Teacher", "معلم", "Education", "التعليم", r"\bteacher\b", r"intern\b"),
    ("lecturer", "University Lecturer", "محاضر جامعي", "Education", "التعليم", r"professor|lecturer|instructor.*(college|university)|adjunct", r"intern\b"),
    ("trainer", "Training Specialist", "أخصائي تدريب", "Education", "التعليم", r"training (specialist|coordinator|manager)|instructional design|learning (and|&) development|corporate trainer", r"intern\b"),
    ("lawyer", "Lawyer", "محامٍ", "Legal & Admin", "القانون والإدارة", r"attorney|lawyer|\bcounsel\b", r"intern\b"),
    ("paralegal", "Paralegal", "مساعد قانوني", "Legal & Admin", "القانون والإدارة", r"paralegal|legal assistant", r"intern\b"),
    ("executive-assistant", "Executive Assistant", "مساعد تنفيذي", "Legal & Admin", "القانون والإدارة", r"executive assistant", r"intern\b"),
    ("administrative-assistant", "Administrative Assistant", "مساعد إداري", "Legal & Admin", "القانون والإدارة", r"administrative assistant|office (assistant|administrator|manager)|receptionist", r"intern\b"),
    ("restaurant-manager", "Restaurant Manager", "مدير مطعم", "Hospitality & Retail", "الضيافة والتجزئة", r"restaurant.*manager|food (and|&) beverage manager", r"intern\b"),
    ("chef", "Chef / Cook", "طاهٍ", "Hospitality & Retail", "الضيافة والتجزئة", r"\bchef\b|\bcook\b", r"intern\b"),
    ("store-manager", "Store Manager", "مدير متجر", "Hospitality & Retail", "الضيافة والتجزئة", r"store manager|retail manager", r"intern\b"),
    ("electrician", "Electrician", "فني كهرباء", "Trades", "المهن الفنية", r"electrician", r"intern\b"),
    ("maintenance-technician", "Maintenance Technician", "فني صيانة", "Trades", "المهن الفنية", r"maintenance (tech|mechanic)", r"intern\b"),
    ("hvac", "HVAC Technician", "فني تكييف وتبريد", "Trades", "المهن الفنية", r"hvac|refrigeration", r"intern\b|engineer|sales|manager"),
    ("mechanic", "Mechanic", "ميكانيكي", "Trades", "المهن الفنية", r"mechanic\b|automotive tech|diesel tech", r"intern\b"),
    ("machinist", "Machinist / Welder", "فني تشغيل معادن ولحام", "Trades", "المهن الفنية", r"machinist|welder|\bcnc\b", r"intern\b"),
    ("software-engineer", "Software Engineer", "مهندس برمجيات", "Software", "البرمجيات", r"software (engineer|developer)", r"intern\b|manager|director|sales|embedded"),
    ("network-engineer", "Network Engineer", "مهندس شبكات", "Cloud & Security", "السحابة والأمن", r"network (engineer|administrator|architect|analyst)", r"intern\b|manager|sales"),
    ("systems-administrator", "Systems Administrator", "مدير أنظمة", "Cloud & Security", "السحابة والأمن", r"systems? administrator|linux (engineer|admin)|windows (engineer|admin)", r"intern\b"),
    ("database-administrator", "Database Administrator", "مدير قواعد بيانات", "Data", "البيانات", r"database (administrator|engineer|developer)|\bdba\b|sql developer", r"intern\b"),
    ("it-support", "IT Support Specialist", "أخصائي دعم تقني", "Cloud & Security", "السحابة والأمن", r"help ?desk|desktop support|\bit support|technical support|service desk", r"intern\b|director"),
    ("nursing-assistant", "Nursing Assistant", "مساعد تمريض", "Healthcare", "الرعاية الصحية", r"nursing assistant|\bcna\b|patient care tech|caregiver|home health aide", r"intern\b"),
    ("practical-nurse", "Licensed Practical Nurse", "ممرض عملي", "Healthcare", "الرعاية الصحية", r"practical nurse|\blpn\b|\blvn\b", r"intern\b"),
    ("nurse-practitioner", "Nurse Practitioner / Physician Assistant", "ممرض ممارس / مساعد طبيب", "Healthcare", "الرعاية الصحية", r"nurse practitioner|physician assistant", r"intern\b"),
    ("dental-assistant", "Dental Assistant / Hygienist", "مساعد طبيب أسنان", "Healthcare", "الرعاية الصحية", r"dental (assistant|hygienist)", r"intern\b"),
    ("occupational-therapist", "Occupational / Speech Therapist", "أخصائي علاج وظيفي أو نطق", "Healthcare", "الرعاية الصحية", r"occupational therapist|speech[ -]language|speech therapist", r"intern\b|assistant"),
    ("radiology", "Radiology Technologist", "فني أشعة", "Healthcare", "الرعاية الصحية", r"radiolog|\bct tech|\bmri\b|ultrasound|sonograph|x-?ray", r"intern\b|physician"),
    ("accounting-manager", "Accounting Manager / Controller", "مدير محاسبة", "Finance", "المالية والمحاسبة", r"accounting manager|controller|finance manager", r"intern\b|document|inventory|production|quality|traffic|air"),
    ("sales-manager", "Sales Manager", "مدير مبيعات", "Sales & Service", "المبيعات وخدمة العملاء", r"sales (manager|director|supervisor)", r"intern\b"),
    ("customer-success", "Customer Success Manager", "مدير نجاح العملاء", "Sales & Service", "المبيعات وخدمة العملاء", r"customer success|client success", r"intern\b"),
    ("bank-teller", "Bank Teller", "موظف خدمة مصرفية", "Finance", "المالية والمحاسبة", r"\bteller\b|personal banker", r"intern\b"),
    ("program-manager", "Program Manager", "مدير برامج", "Operations", "العمليات والإمداد", r"program manager", r"intern\b"),
    ("construction-manager", "Construction Manager", "مدير إنشاءات", "Engineering", "الهندسة", r"construction (manager|superintendent|supervisor)|\bsuperintendent\b|\bestimator\b", r"intern\b|school"),
    ("production-supervisor", "Production Supervisor", "مشرف إنتاج", "Operations", "العمليات والإمداد", r"(production|manufacturing|plant) (supervisor|manager)", r"intern\b"),
    ("security-guard", "Security Officer", "حارس أمن", "Operations", "العمليات والإمداد", r"security (officer|guard)", r"intern\b|information|chief|cyber"),
    ("general-manager", "General Manager", "مدير عام", "Hospitality & Retail", "الضيافة والتجزئة", r"general manager", r"intern\b"),
    ("cashier", "Cashier", "كاشير", "Hospitality & Retail", "الضيافة والتجزئة", r"cashier", r"intern\b"),
    ("server", "Server / Barista", "نادل / باريستا", "Hospitality & Retail", "الضيافة والتجزئة", r"\bbarista|bartender|waiter|waitress|food (server|runner)|restaurant server|^server\b", r"intern\b|engineer|admin"),
    ("housekeeper", "Housekeeper / Cleaner", "عامل نظافة وتدبير فندقي", "Hospitality & Retail", "الضيافة والتجزئة", r"housekeep|custodian|janitor|cleaner", r"intern\b"),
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
    ("Networking", "الشبكات", r"tcp/?ip|\bdns\b|\bdhcp\b|\b[lw]an\b|routers?|switches|\brouting\b", 1.5),
    ("Windows & Microsoft 365", "ويندوز ومايكروسوفت 365", r"\bwindows\b|office ?365|microsoft ?365|\bo365\b|m365", 0.5),
    ("Active Directory", "إدارة حسابات المستخدمين", r"active directory|\bentra\b", 0.5),
    ("Hardware Support", "دعم الأجهزة", r"\bhardware\b|laptops?|printers?", 1),
    ("Ticketing Systems", "أنظمة التذاكر", r"ticket|servicenow", 0.5),
    ("Virtualization", "الأجهزة الافتراضية", r"vmware|hyper-?v|virtuali[sz]ation", 1.5),
    ("Backup & Recovery", "النسخ الاحتياطي والاستعادة", r"backups?|disaster recovery", 1),
    ("Performance Tuning", "تحسين أداء قواعد البيانات", r"performance tuning|query (optimi[sz]ation|tuning)|database performance", 1.5),
]
# Skills asked for outside the technology fields
GENERAL_SKILLS = [
    ("Customer Service", "خدمة العملاء", r"customer (service|care|experience|satisfaction)", 0.5),
    ("Sales", "المبيعات", r"\bsales\b", 1),
    ("Negotiation", "التفاوض", r"negotiat", 1),
    ("CRM Software", "أنظمة إدارة العملاء", r"\bcrm\b|salesforce|hubspot", 0.5),
    ("Lead Generation", "توليد العملاء المحتملين", r"prospecting|lead generation|cold call", 1),
    ("Digital Marketing", "التسويق الرقمي", r"digital marketing|digital media|paid media|google ads", 1),
    ("SEO & Analytics", "تحسين محركات البحث والتحليلات", r"\bseo\b|google analytics", 1),
    ("Social Media", "وسائل التواصل الاجتماعي", r"social media", 0.5),
    ("Content Writing", "كتابة المحتوى", r"copywriting|content (creation|development|writing|strategy)|proofread|\bediting\b", 1),
    ("Brand Management", "إدارة العلامة التجارية", r"\bbrand(ing)?\b", 1),
    ("Event Planning", "تنظيم الفعاليات", r"event (planning|management|coordination)|\btrade shows?\b", 0.5),
    ("Adobe Creative Suite", "برامج أدوبي", r"adobe|photoshop|illustrator|indesign", 1.5),
    ("Figma & Prototyping", "فيجما والنماذج الأولية", r"\bfigma\b|prototyp|wirefram", 1),
    ("Typography & Layout", "الخطوط والتنسيق", r"typograph|\blayouts?\b", 1),
    ("CAD & Revit", "الرسم الهندسي بالحاسب", r"\bcad\b|autocad|\brevit\b|solidworks", 1.5),
    ("Building Codes", "أنظمة البناء", r"building codes?|electrical code|\bnec\b", 1),
    ("Technical Drawings", "قراءة المخططات", r"blueprints?|schematics?|technical drawings?|construction documents", 1),
    ("Root Cause Analysis", "تحليل الأسباب الجذرية", r"root cause", 0.5),
    ("Lean & Six Sigma", "لين وستة سيجما", r"six sigma|\blean\b", 1),
    ("Quality Control", "ضبط الجودة", r"quality (control|assurance|standards|management)", 1),
    ("Safety Standards", "معايير السلامة", r"\bosha\b|safety (standards|regulations|procedures|protocols|policies|rules)", 0.5),
    ("PLC & Automation", "التحكم الآلي", r"\bplcs?\b|\bscada\b", 2),
    ("Embedded C & Firmware", "برمجة الأنظمة المدمجة", r"embedded|firmware|\brtos\b", 2),
    ("Patient Care", "رعاية المرضى", r"patient care|care of patients|patient safety|direct care", 1.5),
    ("Clinical Assessment", "التقييم السريري", r"assessments?\b.{0,40}patient|patient.{0,40}assess|clinical (assessment|skills|practice|experience)", 1.5),
    ("Medication Management", "إدارة الأدوية", r"medications?", 1),
    ("CPR & Life Support", "الإنعاش ودعم الحياة", r"\bcpr\b|\bbls\b|\bacls\b|life support", 0.5),
    ("Medical Records", "السجلات الطبية", r"medical records?|\behr\b|\bemr\b|electronic health", 0.5),
    ("Treatment Planning", "خطط العلاج", r"treatment plans?|care plans?|plan of care", 1),
    ("Lab Testing", "الفحوصات المخبرية", r"laborator(y|ies)|specimens?", 1.5),
    ("Crisis Intervention", "التدخل في الأزمات", r"crisis", 1),
    ("Patient Privacy", "خصوصية المرضى", r"\bhipaa\b", 0.5),
    ("Financial Reporting", "التقارير المالية", r"financial (reports?|reporting|statements?)", 1),
    ("Accounting Standards", "المعايير المحاسبية", r"\bgaap\b|\bifrs\b|accounting (standards|principles)", 1.5),
    ("Reconciliation", "التسويات المحاسبية", r"reconcil", 0.5),
    ("Budgeting & Forecasting", "الميزانيات والتوقعات", r"budget|forecast", 1),
    ("Financial Modeling", "النمذجة المالية", r"financial model", 1.5),
    ("Tax Preparation", "إعداد الضرائب", r"tax (returns?|preparation|compliance|planning|provision)", 1.5),
    ("Internal Controls", "الرقابة الداخلية", r"internal controls?|\bsox\b|sarbanes", 1),
    ("Accounting Software", "البرامج المحاسبية", r"quickbooks|netsuite|accounting software|\boracle\b", 0.5),
    ("SAP & ERP", "أنظمة تخطيط الموارد", r"\bsap\b|\berp\b", 1),
    ("Invoicing", "الفواتير", r"invoic|accounts payable", 0.5),
    ("Investment Knowledge", "المعرفة الاستثمارية", r"investments?|securities", 1.5),
    ("Recruiting", "التوظيف", r"recruit|talent acquisition|sourcing candidates|interviewing", 1),
    ("Employee Relations", "علاقات الموظفين", r"employee (relations|engagement)", 1),
    ("Labor Law", "أنظمة العمل", r"labor laws?|employment laws?|\bfmla\b", 1),
    ("Payroll & Benefits", "الرواتب والمزايا", r"payroll|benefits administration", 0.5),
    ("HR Systems", "أنظمة الموارد البشرية", r"\bhris\b|workday|applicant tracking|\bats\b", 0.5),
    ("Project Management", "إدارة المشاريع", r"project management|\bpmp\b|manage projects", 1),
    ("Scheduling", "الجدولة", r"\bscheduling\b", 0.5),
    ("Team Leadership", "قيادة الفريق", r"\bleadership\b|lead(ing)? (a |the )?team|supervis(e|es|ing) ", 1),
    ("Requirements Analysis", "تحليل المتطلبات", r"business requirements|requirements (gathering|analysis|documentation)|functional requirements", 1),
    ("Process Improvement", "تحسين العمليات", r"process improvement|continuous improvement", 1),
    ("Inventory Management", "إدارة المخزون", r"inventory", 0.5),
    ("Procurement", "المشتريات", r"procurement|purchasing|strategic sourcing", 1),
    ("Vendor Management", "إدارة الموردين", r"vendors?\b|suppliers?", 0.5),
    ("Forklift Operation", "تشغيل الرافعة الشوكية", r"forklift|pallet jack", 0.5),
    ("Shipping & Receiving", "الشحن والاستلام", r"shipping|receiving", 0.5),
    ("Driving License", "رخصة القيادة", r"driver['’]?s licen[sc]e|\bcdl\b|driving record", 0.5),
    ("Lesson Planning", "تخطيط الدروس", r"lesson plan|curriculum", 1),
    ("Classroom Management", "إدارة الصف", r"classroom", 1),
    ("Student Assessment", "تقييم الطلاب", r"student (progress|learning|achievement|performance|assessment)", 1),
    ("Research", "البحث", r"\bresearch\b|publications?", 1.5),
    ("Training Delivery", "تقديم التدريب", r"training (programs?|materials|sessions|delivery)|facilitat", 1),
    ("E-learning Tools", "أدوات التعليم الإلكتروني", r"e-?learning|\blms\b|articulate|learning management", 0.5),
    ("Legal Research", "البحث القانوني", r"legal research", 1),
    ("Legal Drafting", "الصياغة القانونية", r"pleadings|\bbriefs\b|legal documents|draft(ing)? .{0,30}(contracts|agreements|motions|documents)", 1.5),
    ("Litigation", "التقاضي", r"litigation|\btrials?\b|discovery", 1.5),
    ("Contract Review", "مراجعة العقود", r"contract (review|negotiation|management|drafting|administration)|(review|draft|negotiat|manag)\w* .{0,20}contracts", 1),
    ("Microsoft Office", "برامج مايكروسوفت أوفيس", r"microsoft office|ms office|\boutlook\b|powerpoint", 0.5),
    ("Calendar & Travel", "تنسيق المواعيد والسفر", r"calendars?|travel arrangements", 0.5),
    ("Data Entry", "إدخال البيانات", r"data entry", 0.5),
    ("Front Desk", "الاستقبال والهاتف", r"phone calls|answer(ing)? (the )?(phones?|calls)|front desk|greet", 0.5),
    ("Food Safety", "سلامة الغذاء", r"food safety|sanitation|servsafe|food handl", 0.5),
    ("Food Preparation", "تحضير الطعام", r"food prep|prepar\w+ .{0,20}(food|meals|ingredients)|recipes?|\bculinary\b", 1),
    ("Menu & Cost Control", "قائمة الطعام والتكلفة", r"\bmenus?\b|food costs?|labor costs?|cost control", 1),
    ("Cash Handling", "التعامل النقدي", r"\bcash\b|point of sale|\bpos\b", 0.5),
    ("Merchandising", "عرض المنتجات", r"merchandis", 0.5),
    ("Troubleshooting", "تشخيص الأعطال", r"troubleshoot", 1),
    ("Diagnosis", "التشخيص", r"\bdiagnos\w+", 2),
    ("Preventive Maintenance", "الصيانة الوقائية", r"prevent(at)?ive maintenance", 1),
    ("Electrical Systems", "الأنظمة الكهربائية", r"electrical (systems?|work|wiring|components|equipment)|wiring", 1.5),
    ("Mechanical Systems", "الأنظمة الميكانيكية", r"hydraulics?|pneumatics?|mechanical (systems?|equipment|repairs?)", 1.5),
    ("HVAC Systems", "أنظمة التكييف", r"\bhvac\b|refrigerat", 1.5),
    ("Plumbing", "السباكة", r"plumbing", 1),
    ("Welding", "اللحام", r"\bweld", 1.5),
    ("CNC & Machining", "تشغيل آلات CNC", r"\bcnc\b|lathes?|machining", 1.5),
    ("Precision Measurement", "القياس الدقيق", r"calipers|micrometers?|measuring (tools|instruments)", 1),
    ("Hand & Power Tools", "العدد اليدوية والكهربائية", r"(hand|power) tools", 0.5),
    ("Cleaning & Sanitizing", "التنظيف والتعقيم", r"\bclean(ing|s)?\b|saniti[sz]|\bmop|vacuum", 0.5),
    ("Patrol & Surveillance", "الدوريات والمراقبة", r"patrol|surveillance|\bcctv\b|access control", 0.5),
    ("Incident Reporting", "كتابة تقارير الحوادث", r"incident reports?|reports? (of )?(incidents|irregularities)|write reports", 0.5),
    ("Dental Care", "العناية بالأسنان", r"chairside|dental (procedures?|care|instruments|hygiene|radiograph|x-?ray)|oral (health|hygiene)", 1),
    ("Medical Imaging", "التصوير الطبي", r"imaging|radiograph|x-?rays?|\bmri\b|\bct\b|ultrasound", 1.5),
]
PRODUCT_ONLY = {"Stakeholder Management", "Product Roadmaps", "User Stories"}  # not technical skills for the other roles
TECH_FIELDS = {"Data", "Software", "Cloud & Security"}
# These words have an everyday meaning in other fields ("rest", "swift", "spark").
TECH_ONLY = {"REST APIs", "Node.js", "Swift / iOS", "Kotlin / Android", "Apache Spark", "Automated Testing", "Test Planning", "Git", "R", "Networking", "Ticketing Systems", "Hardware Support", "Performance Tuning", "Backup & Recovery", "Windows & Microsoft 365", "Product Roadmaps", "User Stories"}
HR_ONLY = {"Recruiting"}  # most postings mention the word "recruiting" in their closing text
HEALTH_ONLY = {"Diagnosis", "Dental Care", "Medical Imaging", "Patient Care", "Clinical Assessment", "Lab Testing"}
YEARS = re.compile(r"(\d{1,2})\s*\+?\s*(?:(?:-|–|to)\s*\d{1,2}\s*\+?\s*)?(?:years?|yrs?)(?:['’]s?)?\s+(?:of\s+)?(?:[\w/&-]+\s+){0,4}experience", re.I)
DEGREES = [("bachelor", r"bachelor|\bb\.?s\.?\b(?= (in|degree))|\bdegree in\b"), ("high-school", r"high school|\bged\b"),
           ("phd", r"\bph\.?d|doctorate|doctoral|doctor of|pharm\.?d|juris doctor|\bj\.?d\b|\bm\.?d\.?\b(?=[ /,]+(or )?d\.?o\b)")]
# Jobs that need a licence or certificate which a score cannot replace.
LICENSED = {"architect", "registered-nurse", "pharmacist", "pharmacy-technician", "physical-therapist", "physician", "mental-health", "lawyer", "electrician", "truck-driver", "teacher"}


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


def skills_for(field):
    """The skills that can describe a job in this field."""
    if field in TECH_FIELDS:
        return [s for s in SKILLS if s[0] not in PRODUCT_ONLY]
    if field == "Product":
        return SKILLS
    hidden = TECH_ONLY | (set() if field == "HR" else HR_ONLY) | (set() if field == "Healthcare" else HEALTH_ONLY)
    return [s for s in SKILLS + GENERAL_SKILLS if s[0] not in hidden]


def required_years(text):
    found = [int(n) for n in YEARS.findall(text) if 0 < int(n) <= 15]
    return min(found) if found else None


def assign_roles(titles):
    """The role id for each job title, or None. The first matching role wins."""
    titles = titles.str.lower()
    role = pd.Series(None, index=titles.index, dtype=object)
    for rid, *_, yes, no in ROLES:
        role[titles.str.contains(yes, regex=True) & ~titles.str.contains(no, regex=True) & role.isna()] = rid
    return role


def scan(texts):
    """For each text: which skills and degrees it mentions, and the years of experience it asks for."""
    patterns = [re.compile(p) for _, _, p, _ in SKILLS + GENERAL_SKILLS] + [re.compile(p) for _, p in DEGREES]
    return [[p.search(t) is not None for p in patterns] + [required_years(t)] for t in texts]


def read_descriptions(texts):
    """Run scan on all processor cores but two. Returns one row per text."""
    texts = [t.lower() for t in texts]
    parts = [texts[i:i + 400] for i in range(0, len(texts), 400)]
    with ProcessPoolExecutor(max(1, min(12, (os.cpu_count() or 2) - 2))) as pool:
        rows = [row for part in pool.map(scan, parts) for row in part]
    return pd.DataFrame(rows, columns=[s[0] for s in SKILLS + GENERAL_SKILLS] + [d for d, _ in DEGREES] + ["years"])


def most_asked(found, pool, count):
    """The skills mentioned in most postings: (share, name, Arabic name, weeks)."""
    return sorted(((found[n].mean(), n, a, w) for n, a, _, w in pool), key=lambda s: (-s[0], s[1]))[:count]


def build():
    columns = ["job_id", "company_name", "title", "description", "max_salary", "med_salary", "min_salary", "pay_period", "currency"]
    df, log = clean(pd.read_csv(ROOT / "raw" / "postings.csv", usecols=columns))
    role = assign_roles(df.title)
    df, role = df[role.notna()].reset_index(drop=True), role[role.notna()].reset_index(drop=True)
    found, salary = read_descriptions(df.description), yearly_salary(df)
    jobs = []
    for rid, en, ar, cat, cat_ar, *_ in ROLES:
        rows = found[role == rid]
        share = most_asked(rows, skills_for(cat), 6)
        top = share[0][0]
        skills = [{"name": n, "nameAr": a, "requiredLevel": 4 if s >= 0.4 else 3, "weight": round(0.7 + 0.6 * s / top, 2),
                   "demandPct": round(100 * s), "learningWeeks": w} for s, n, a, w in share]
        years, pay = rows.years.dropna(), salary[role == rid].dropna()
        degree = ("phd" if rows["phd"].mean() >= 0.5 else "bachelor" if rows["bachelor"].mean() >= 0.4
                  else "high-school" if rows["high-school"].mean() >= 0.3 else "any")
        jobs.append({"id": rid, "title": en, "titleAr": ar, "category": cat, "categoryAr": cat_ar,
                     "requiredExperience": float(years.median()), "minDegree": degree, "licensed": rid in LICENSED,
                     "salaryLow": int(round(pay.quantile(.25), -3)), "salaryHigh": int(round(pay.quantile(.75), -3)),
                     "postings": len(rows), "salaryPostings": len(pay), "experiencePostings": len(years), "coreSkills": skills})
    order = [j["id"] for j in sorted(jobs, key=lambda j: -j["postings"])]
    for job in jobs:
        place = order.index(job["id"]) / len(order)
        job["marketDemand"], job["marketDemandAr"] = ("High", "مرتفع") if place < 1/3 else ("Medium", "متوسط") if place < 2/3 else ("Lower", "أقل")
    log["postings_used"] = len(df)
    field = role.map({r[0]: r[3] for r in ROLES})
    demand = {}
    for name in ["all", *dict.fromkeys(r[3] for r in ROLES)]:
        pool = [s for s in SKILLS + GENERAL_SKILLS if s[0] not in TECH_ONLY | HR_ONLY] if name == "all" else skills_for(name)
        demand[name] = [{"name": n, "nameAr": a, "pct": round(100 * v)} for v, n, a, _ in most_asked(found if name == "all" else found[field == name], pool, 10)]
    return jobs, log, demand


if __name__ == "__main__":
    jobs, log, demand = build()
    asked = {s["name"] for j in jobs for s in j["coreSkills"]}
    patterns = [{"name": n, "nameAr": a, "pattern": p} for n, a, p, _ in SKILLS + GENERAL_SKILLS if n in asked]
    (ROOT / "data").mkdir(exist_ok=True)
    (ROOT / "data" / "jobs.js").write_text(
        "// Built by scripts/prepare_data.py from LinkedIn Job Postings (2023-2024).\n"
        "const DATA_SUMMARY = " + json.dumps(log) + ";\n"
        "const SKILL_DEMAND = " + json.dumps(demand, ensure_ascii=False) + ";\n"
        "const SKILL_PATTERNS = " + json.dumps(patterns, ensure_ascii=False) + ";\n"
        "const JOB_MARKET_DATABASE = " + json.dumps(jobs, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(json.dumps(log, indent=1))
    for j in jobs:
        print(f'{j["title"]:27} n={j["postings"]:5} exp={j["requiredExperience"]} ({j["experiencePostings"]}) pay={j["salaryLow"]}-{j["salaryHigh"]} ({j["salaryPostings"]}) {j["minDegree"]} |',
              ", ".join(f'{s["name"]} {s["demandPct"]}%' for s in j["coreSkills"]))

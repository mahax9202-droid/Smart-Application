// Built by scripts/prepare_data.py from LinkedIn Job Postings (2023-2024).
const DATA_SUMMARY = {"raw_rows": 123849, "missing_title_or_description": 7, "description_too_short": 636, "duplicates": 13218, "clean_rows": 109988, "postings_used": 48339, "ai_postings_2026": 2208};
const SKILL_DEMAND = {"all": [{"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 26}, {"name": "Customer Service", "nameAr": "خدمة العملاء", "pct": 24}, {"name": "Sales", "nameAr": "المبيعات", "pct": 21}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 17}, {"name": "Budgeting & Forecasting", "nameAr": "الميزانيات والتوقعات", "pct": 14}, {"name": "Training Delivery", "nameAr": "تقديم التدريب", "pct": 14}, {"name": "Research", "nameAr": "البحث", "pct": 13}, {"name": "Excel", "nameAr": "إكسل", "pct": 13}, {"name": "Vendor Management", "nameAr": "إدارة الموردين", "pct": 13}, {"name": "Stakeholder Management", "nameAr": "إدارة أصحاب المصلحة", "pct": 12}], "Data": [{"name": "SQL", "nameAr": "لغة SQL", "pct": 61}, {"name": "Python", "nameAr": "بايثون", "pct": 49}, {"name": "ETL Pipelines", "nameAr": "خطوط معالجة البيانات", "pct": 30}, {"name": "Data Visualization", "nameAr": "تصوير البيانات", "pct": 28}, {"name": "Statistics", "nameAr": "الإحصاء", "pct": 28}, {"name": "Data Warehousing", "nameAr": "مستودعات البيانات", "pct": 28}, {"name": "Machine Learning", "nameAr": "تعلم الآلة", "pct": 26}, {"name": "AWS", "nameAr": "خدمات أمازون السحابية", "pct": 24}, {"name": "Data Modeling", "nameAr": "نمذجة البيانات", "pct": 23}, {"name": "Azure", "nameAr": "مايكروسوفت أزور", "pct": 21}], "Software": [{"name": "REST APIs", "nameAr": "واجهات REST البرمجية", "pct": 43}, {"name": "Java", "nameAr": "جافا", "pct": 40}, {"name": "Agile & Scrum", "nameAr": "أجايل وسكرم", "pct": 40}, {"name": "JavaScript", "nameAr": "جافاسكربت", "pct": 36}, {"name": "SQL", "nameAr": "لغة SQL", "pct": 29}, {"name": "Python", "nameAr": "بايثون", "pct": 29}, {"name": "AWS", "nameAr": "خدمات أمازون السحابية", "pct": 28}, {"name": "CI/CD", "nameAr": "التكامل والنشر المستمر", "pct": 27}, {"name": "React", "nameAr": "رياكت", "pct": 25}, {"name": "Git", "nameAr": "جِت", "pct": 24}], "Cloud & Security": [{"name": "Hardware Support", "nameAr": "دعم الأجهزة", "pct": 33}, {"name": "Windows & Microsoft 365", "nameAr": "ويندوز ومايكروسوفت 365", "pct": 30}, {"name": "Networking", "nameAr": "الشبكات", "pct": 27}, {"name": "Azure", "nameAr": "مايكروسوفت أزور", "pct": 26}, {"name": "AWS", "nameAr": "خدمات أمازون السحابية", "pct": 23}, {"name": "Python", "nameAr": "بايثون", "pct": 22}, {"name": "Network Security", "nameAr": "أمن الشبكات", "pct": 21}, {"name": "Ticketing Systems", "nameAr": "أنظمة التذاكر", "pct": 20}, {"name": "Linux", "nameAr": "لينكس", "pct": 18}, {"name": "CI/CD", "nameAr": "التكامل والنشر المستمر", "pct": 16}], "Product": [{"name": "Agile & Scrum", "nameAr": "أجايل وسكرم", "pct": 74}, {"name": "Stakeholder Management", "nameAr": "إدارة أصحاب المصلحة", "pct": 74}, {"name": "User Stories", "nameAr": "قصص المستخدم", "pct": 69}, {"name": "Product Roadmaps", "nameAr": "خارطة طريق المنتج", "pct": 64}, {"name": "UX Basics", "nameAr": "أساسيات تجربة المستخدم", "pct": 26}, {"name": "REST APIs", "nameAr": "واجهات REST البرمجية", "pct": 12}, {"name": "SQL", "nameAr": "لغة SQL", "pct": 12}, {"name": "Excel", "nameAr": "إكسل", "pct": 10}, {"name": "Data Visualization", "nameAr": "تصوير البيانات", "pct": 8}, {"name": "AWS", "nameAr": "خدمات أمازون السحابية", "pct": 7}], "Design": [{"name": "Adobe Creative Suite", "nameAr": "برامج أدوبي", "pct": 54}, {"name": "Figma & Prototyping", "nameAr": "فيجما والنماذج الأولية", "pct": 45}, {"name": "UX Basics", "nameAr": "أساسيات تجربة المستخدم", "pct": 44}, {"name": "Brand Management", "nameAr": "إدارة العلامة التجارية", "pct": 37}, {"name": "Research", "nameAr": "البحث", "pct": 37}, {"name": "Stakeholder Management", "nameAr": "إدارة أصحاب المصلحة", "pct": 30}, {"name": "Typography & Layout", "nameAr": "الخطوط والتنسيق", "pct": 29}, {"name": "CAD & Revit", "nameAr": "الرسم الهندسي بالحاسب", "pct": 22}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 19}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 18}], "Engineering": [{"name": "Vendor Management", "nameAr": "إدارة الموردين", "pct": 30}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 30}, {"name": "CAD & Revit", "nameAr": "الرسم الهندسي بالحاسب", "pct": 28}, {"name": "Budgeting & Forecasting", "nameAr": "الميزانيات والتوقعات", "pct": 26}, {"name": "Quality Control", "nameAr": "ضبط الجودة", "pct": 24}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 24}, {"name": "Process Improvement", "nameAr": "تحسين العمليات", "pct": 21}, {"name": "Project Management", "nameAr": "إدارة المشاريع", "pct": 20}, {"name": "Technical Drawings", "nameAr": "قراءة المخططات", "pct": 17}, {"name": "Excel", "nameAr": "إكسل", "pct": 16}], "Healthcare": [{"name": "Patient Care", "nameAr": "رعاية المرضى", "pct": 50}, {"name": "CPR & Life Support", "nameAr": "الإنعاش ودعم الحياة", "pct": 47}, {"name": "Treatment Planning", "nameAr": "خطط العلاج", "pct": 25}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 24}, {"name": "Medication Management", "nameAr": "إدارة الأدوية", "pct": 23}, {"name": "Diagnosis", "nameAr": "التشخيص", "pct": 21}, {"name": "Clinical Assessment", "nameAr": "التقييم السريري", "pct": 19}, {"name": "Customer Service", "nameAr": "خدمة العملاء", "pct": 15}, {"name": "Medical Records", "nameAr": "السجلات الطبية", "pct": 13}, {"name": "Training Delivery", "nameAr": "تقديم التدريب", "pct": 13}], "Finance": [{"name": "Excel", "nameAr": "إكسل", "pct": 40}, {"name": "Financial Reporting", "nameAr": "التقارير المالية", "pct": 40}, {"name": "Reconciliation", "nameAr": "التسويات المحاسبية", "pct": 39}, {"name": "Budgeting & Forecasting", "nameAr": "الميزانيات والتوقعات", "pct": 34}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 30}, {"name": "Accounting Standards", "nameAr": "المعايير المحاسبية", "pct": 29}, {"name": "Cash Handling", "nameAr": "التعامل النقدي", "pct": 27}, {"name": "Invoicing", "nameAr": "الفواتير", "pct": 27}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 26}, {"name": "Accounting Software", "nameAr": "البرامج المحاسبية", "pct": 22}], "Marketing": [{"name": "Brand Management", "nameAr": "إدارة العلامة التجارية", "pct": 49}, {"name": "Social Media", "nameAr": "وسائل التواصل الاجتماعي", "pct": 42}, {"name": "Sales", "nameAr": "المبيعات", "pct": 41}, {"name": "Content Writing", "nameAr": "كتابة المحتوى", "pct": 40}, {"name": "Research", "nameAr": "البحث", "pct": 37}, {"name": "Digital Marketing", "nameAr": "التسويق الرقمي", "pct": 30}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 23}, {"name": "Stakeholder Management", "nameAr": "إدارة أصحاب المصلحة", "pct": 23}, {"name": "Project Management", "nameAr": "إدارة المشاريع", "pct": 23}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 22}], "Sales & Service": [{"name": "Sales", "nameAr": "المبيعات", "pct": 82}, {"name": "Customer Service", "nameAr": "خدمة العملاء", "pct": 56}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 23}, {"name": "CRM Software", "nameAr": "أنظمة إدارة العملاء", "pct": 22}, {"name": "Negotiation", "nameAr": "التفاوض", "pct": 21}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 20}, {"name": "Lead Generation", "nameAr": "توليد العملاء المحتملين", "pct": 19}, {"name": "Brand Management", "nameAr": "إدارة العلامة التجارية", "pct": 18}, {"name": "Budgeting & Forecasting", "nameAr": "الميزانيات والتوقعات", "pct": 16}, {"name": "Training Delivery", "nameAr": "تقديم التدريب", "pct": 16}], "HR": [{"name": "Recruiting", "nameAr": "التوظيف", "pct": 67}, {"name": "HR Systems", "nameAr": "أنظمة الموارد البشرية", "pct": 39}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 36}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 34}, {"name": "Training Delivery", "nameAr": "تقديم التدريب", "pct": 31}, {"name": "Employee Relations", "nameAr": "علاقات الموظفين", "pct": 31}, {"name": "Labor Law", "nameAr": "أنظمة العمل", "pct": 28}, {"name": "Payroll & Benefits", "nameAr": "الرواتب والمزايا", "pct": 25}, {"name": "Excel", "nameAr": "إكسل", "pct": 20}, {"name": "Customer Service", "nameAr": "خدمة العملاء", "pct": 19}], "Operations": [{"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 35}, {"name": "Project Management", "nameAr": "إدارة المشاريع", "pct": 30}, {"name": "Budgeting & Forecasting", "nameAr": "الميزانيات والتوقعات", "pct": 29}, {"name": "Vendor Management", "nameAr": "إدارة الموردين", "pct": 28}, {"name": "Stakeholder Management", "nameAr": "إدارة أصحاب المصلحة", "pct": 27}, {"name": "Customer Service", "nameAr": "خدمة العملاء", "pct": 24}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 21}, {"name": "Driving License", "nameAr": "رخصة القيادة", "pct": 20}, {"name": "Inventory Management", "nameAr": "إدارة المخزون", "pct": 19}, {"name": "Training Delivery", "nameAr": "تقديم التدريب", "pct": 19}], "Education": [{"name": "Lesson Planning", "nameAr": "تخطيط الدروس", "pct": 60}, {"name": "Classroom Management", "nameAr": "إدارة الصف", "pct": 55}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 36}, {"name": "Student Assessment", "nameAr": "تقييم الطلاب", "pct": 28}, {"name": "Training Delivery", "nameAr": "تقديم التدريب", "pct": 27}, {"name": "Research", "nameAr": "البحث", "pct": 16}, {"name": "E-learning Tools", "nameAr": "أدوات التعليم الإلكتروني", "pct": 13}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 11}, {"name": "Stakeholder Management", "nameAr": "إدارة أصحاب المصلحة", "pct": 11}, {"name": "CPR & Life Support", "nameAr": "الإنعاش ودعم الحياة", "pct": 8}], "Legal & Admin": [{"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pct": 43}, {"name": "Litigation", "nameAr": "التقاضي", "pct": 30}, {"name": "Calendar & Travel", "nameAr": "تنسيق المواعيد والسفر", "pct": 27}, {"name": "Research", "nameAr": "البحث", "pct": 26}, {"name": "Front Desk", "nameAr": "الاستقبال والهاتف", "pct": 26}, {"name": "Excel", "nameAr": "إكسل", "pct": 23}, {"name": "Legal Drafting", "nameAr": "الصياغة القانونية", "pct": 23}, {"name": "Scheduling", "nameAr": "الجدولة", "pct": 21}, {"name": "Customer Service", "nameAr": "خدمة العملاء", "pct": 21}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 17}], "Hospitality & Retail": [{"name": "Customer Service", "nameAr": "خدمة العملاء", "pct": 53}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pct": 44}, {"name": "Cleaning & Sanitizing", "nameAr": "التنظيف والتعقيم", "pct": 43}, {"name": "Sales", "nameAr": "المبيعات", "pct": 42}, {"name": "Inventory Management", "nameAr": "إدارة المخزون", "pct": 32}, {"name": "Brand Management", "nameAr": "إدارة العلامة التجارية", "pct": 28}, {"name": "Cash Handling", "nameAr": "التعامل النقدي", "pct": 25}, {"name": "Merchandising", "nameAr": "عرض المنتجات", "pct": 25}, {"name": "Food Preparation", "nameAr": "تحضير الطعام", "pct": 24}, {"name": "Food Safety", "nameAr": "سلامة الغذاء", "pct": 24}], "Trades": [{"name": "Troubleshooting", "nameAr": "تشخيص الأعطال", "pct": 45}, {"name": "Preventive Maintenance", "nameAr": "الصيانة الوقائية", "pct": 42}, {"name": "Safety Standards", "nameAr": "معايير السلامة", "pct": 38}, {"name": "Cleaning & Sanitizing", "nameAr": "التنظيف والتعقيم", "pct": 37}, {"name": "Mechanical Systems", "nameAr": "الأنظمة الميكانيكية", "pct": 33}, {"name": "Driving License", "nameAr": "رخصة القيادة", "pct": 33}, {"name": "Technical Drawings", "nameAr": "قراءة المخططات", "pct": 30}, {"name": "HVAC Systems", "nameAr": "أنظمة التكييف", "pct": 25}, {"name": "Electrical Systems", "nameAr": "الأنظمة الكهربائية", "pct": 25}, {"name": "Hand & Power Tools", "nameAr": "العدد اليدوية والكهربائية", "pct": 23}], "Artificial Intelligence": [{"name": "Large Language Models", "nameAr": "النماذج اللغوية الكبيرة", "pct": 89}, {"name": "AI Agents", "nameAr": "وكلاء الذكاء الاصطناعي", "pct": 69}, {"name": "Stakeholder Management", "nameAr": "إدارة أصحاب المصلحة", "pct": 66}, {"name": "Prompt Engineering", "nameAr": "هندسة الأوامر", "pct": 65}, {"name": "Python", "nameAr": "بايثون", "pct": 62}, {"name": "RAG & Model Evaluation", "nameAr": "ربط النماذج بالبيانات وتقييمها", "pct": 56}, {"name": "Change Management", "nameAr": "إدارة التغيير", "pct": 42}, {"name": "SQL", "nameAr": "لغة SQL", "pct": 17}, {"name": "Process Improvement", "nameAr": "تحسين العمليات", "pct": 13}, {"name": "No-code Automation", "nameAr": "الأتمتة دون برمجة", "pct": 7}]};
const SKILL_PATTERNS = [{"name": "Python", "nameAr": "بايثون", "pattern": "\\bpython\\b"}, {"name": "SQL", "nameAr": "لغة SQL", "pattern": "\\bsql\\b"}, {"name": "Java", "nameAr": "جافا", "pattern": "\\bjava\\b"}, {"name": "JavaScript", "nameAr": "جافاسكربت", "pattern": "\\bjavascript\\b|\\bjs\\b"}, {"name": "C++", "nameAr": "C++", "pattern": "c\\+\\+"}, {"name": "R", "nameAr": "لغة R", "pattern": "\\br\\b(?=[,/ ]+(python|sas|sql|or|and)\\b)|python[,/ ]+(and |or )?r\\b"}, {"name": "HTML & CSS", "nameAr": "HTML و CSS", "pattern": "\\bhtml5?\\b|\\bcss3?\\b"}, {"name": "React", "nameAr": "رياكت", "pattern": "\\breact(\\.?js)?\\b"}, {"name": "Angular", "nameAr": "أنجولار", "pattern": "\\bangular"}, {"name": "REST APIs", "nameAr": "واجهات REST البرمجية", "pattern": "\\brest(ful)?\\b(?! of)|\\bapis?\\b"}, {"name": "Git", "nameAr": "جِت", "pattern": "\\bgit(hub|lab)?\\b"}, {"name": "Swift / iOS", "nameAr": "سويفت و iOS", "pattern": "\\bswift\\b|\\bios\\b"}, {"name": "Kotlin / Android", "nameAr": "كوتلن وأندرويد", "pattern": "\\bkotlin\\b|\\bandroid\\b"}, {"name": "AWS", "nameAr": "خدمات أمازون السحابية", "pattern": "\\baws\\b|amazon web services"}, {"name": "Azure", "nameAr": "مايكروسوفت أزور", "pattern": "\\bazure\\b"}, {"name": "Kubernetes", "nameAr": "كوبرنيتس", "pattern": "\\bkubernetes\\b|\\bk8s\\b"}, {"name": "Terraform", "nameAr": "تيرافورم", "pattern": "\\bterraform\\b"}, {"name": "CI/CD", "nameAr": "التكامل والنشر المستمر", "pattern": "\\bci ?/ ?cd\\b|continuous integration|\\bjenkins\\b"}, {"name": "Linux", "nameAr": "لينكس", "pattern": "\\blinux\\b"}, {"name": "Machine Learning", "nameAr": "تعلم الآلة", "pattern": "machine learning"}, {"name": "Deep Learning", "nameAr": "التعلم العميق", "pattern": "deep learning|pytorch|tensorflow"}, {"name": "Statistics", "nameAr": "الإحصاء", "pattern": "\\bstatistic"}, {"name": "Data Visualization", "nameAr": "تصوير البيانات", "pattern": "data visuali[sz]ation|\\bdashboards?\\b"}, {"name": "Power BI", "nameAr": "باور بي آي", "pattern": "power ?bi\\b"}, {"name": "Tableau", "nameAr": "تابلو", "pattern": "\\btableau\\b"}, {"name": "Excel", "nameAr": "إكسل", "pattern": "\\bexcel\\b(?! (in|at)\\b)"}, {"name": "ETL Pipelines", "nameAr": "خطوط معالجة البيانات", "pattern": "\\betl\\b|data pipelines?"}, {"name": "Data Warehousing", "nameAr": "مستودعات البيانات", "pattern": "data warehous|snowflake|redshift|bigquery"}, {"name": "Data Modeling", "nameAr": "نمذجة البيانات", "pattern": "data model"}, {"name": "Automated Testing", "nameAr": "الاختبار الآلي", "pattern": "selenium|cypress|automated test|test automation"}, {"name": "Test Planning", "nameAr": "تخطيط الاختبارات", "pattern": "test (plans?|cases?|scripts?)"}, {"name": "Network Security", "nameAr": "أمن الشبكات", "pattern": "network security|firewalls?"}, {"name": "SIEM", "nameAr": "مراقبة الأحداث الأمنية", "pattern": "\\bsiem\\b|splunk"}, {"name": "Risk Assessment", "nameAr": "تقييم المخاطر", "pattern": "risk (assessment|management|analysis)"}, {"name": "Incident Response", "nameAr": "الاستجابة للحوادث", "pattern": "incident (response|handling|management)"}, {"name": "Security Standards", "nameAr": "معايير الأمن", "pattern": "\\bnist\\b|iso ?27001|\\bsoc ?2\\b"}, {"name": "Agile & Scrum", "nameAr": "أجايل وسكرم", "pattern": "\\bagile\\b|\\bscrum\\b"}, {"name": "Product Roadmaps", "nameAr": "خارطة طريق المنتج", "pattern": "roadmap"}, {"name": "User Stories", "nameAr": "قصص المستخدم", "pattern": "user stor(y|ies)|backlog"}, {"name": "Stakeholder Management", "nameAr": "إدارة أصحاب المصلحة", "pattern": "stakeholders?"}, {"name": "UX Basics", "nameAr": "أساسيات تجربة المستخدم", "pattern": "user experience|\\bux\\b"}, {"name": "Networking", "nameAr": "الشبكات", "pattern": "tcp/?ip|\\bdns\\b|\\bdhcp\\b|\\b[lw]an\\b|routers?|switches|\\brouting\\b"}, {"name": "Windows & Microsoft 365", "nameAr": "ويندوز ومايكروسوفت 365", "pattern": "\\bwindows\\b|office ?365|microsoft ?365|\\bo365\\b|m365"}, {"name": "Active Directory", "nameAr": "إدارة حسابات المستخدمين", "pattern": "active directory|\\bentra\\b"}, {"name": "Hardware Support", "nameAr": "دعم الأجهزة", "pattern": "\\bhardware\\b|laptops?|printers?"}, {"name": "Ticketing Systems", "nameAr": "أنظمة التذاكر", "pattern": "ticket|servicenow"}, {"name": "Virtualization", "nameAr": "الأجهزة الافتراضية", "pattern": "vmware|hyper-?v|virtuali[sz]ation"}, {"name": "Backup & Recovery", "nameAr": "النسخ الاحتياطي والاستعادة", "pattern": "backups?|disaster recovery"}, {"name": "Performance Tuning", "nameAr": "تحسين أداء قواعد البيانات", "pattern": "performance tuning|query (optimi[sz]ation|tuning)|database performance"}, {"name": "Customer Service", "nameAr": "خدمة العملاء", "pattern": "customer (service|care|experience|satisfaction)"}, {"name": "Sales", "nameAr": "المبيعات", "pattern": "\\bsales\\b"}, {"name": "Negotiation", "nameAr": "التفاوض", "pattern": "negotiat"}, {"name": "CRM Software", "nameAr": "أنظمة إدارة العملاء", "pattern": "\\bcrm\\b|salesforce|hubspot"}, {"name": "Lead Generation", "nameAr": "توليد العملاء المحتملين", "pattern": "prospecting|lead generation|cold call"}, {"name": "Digital Marketing", "nameAr": "التسويق الرقمي", "pattern": "digital marketing|digital media|paid media|google ads"}, {"name": "Social Media", "nameAr": "وسائل التواصل الاجتماعي", "pattern": "social media"}, {"name": "Content Writing", "nameAr": "كتابة المحتوى", "pattern": "copywriting|content (creation|development|writing|strategy)|proofread|\\bediting\\b"}, {"name": "Brand Management", "nameAr": "إدارة العلامة التجارية", "pattern": "\\bbrand(ing)?\\b"}, {"name": "Adobe Creative Suite", "nameAr": "برامج أدوبي", "pattern": "adobe|photoshop|illustrator|indesign"}, {"name": "Figma & Prototyping", "nameAr": "فيجما والنماذج الأولية", "pattern": "\\bfigma\\b|prototyp|wirefram"}, {"name": "Typography & Layout", "nameAr": "الخطوط والتنسيق", "pattern": "typograph|\\blayouts?\\b"}, {"name": "CAD & Revit", "nameAr": "الرسم الهندسي بالحاسب", "pattern": "\\bcad\\b|autocad|\\brevit\\b|solidworks"}, {"name": "Building Codes", "nameAr": "أنظمة البناء", "pattern": "building codes?|electrical code|\\bnec\\b"}, {"name": "Technical Drawings", "nameAr": "قراءة المخططات", "pattern": "blueprints?|schematics?|technical drawings?|construction documents"}, {"name": "Root Cause Analysis", "nameAr": "تحليل الأسباب الجذرية", "pattern": "root cause"}, {"name": "Lean & Six Sigma", "nameAr": "لين وستة سيجما", "pattern": "six sigma|\\blean\\b"}, {"name": "Quality Control", "nameAr": "ضبط الجودة", "pattern": "quality (control|assurance|standards|management)"}, {"name": "Safety Standards", "nameAr": "معايير السلامة", "pattern": "\\bosha\\b|safety (standards|regulations|procedures|protocols|policies|rules)"}, {"name": "Embedded C & Firmware", "nameAr": "برمجة الأنظمة المدمجة", "pattern": "embedded|firmware|\\brtos\\b"}, {"name": "Patient Care", "nameAr": "رعاية المرضى", "pattern": "patient care|care of patients|patient safety|direct care"}, {"name": "Clinical Assessment", "nameAr": "التقييم السريري", "pattern": "assessments?\\b.{0,40}patient|patient.{0,40}assess|clinical (assessment|skills|practice|experience)"}, {"name": "Medication Management", "nameAr": "إدارة الأدوية", "pattern": "medications?"}, {"name": "CPR & Life Support", "nameAr": "الإنعاش ودعم الحياة", "pattern": "\\bcpr\\b|\\bbls\\b|\\bacls\\b|life support"}, {"name": "Medical Records", "nameAr": "السجلات الطبية", "pattern": "medical records?|\\behr\\b|\\bemr\\b|electronic health"}, {"name": "Treatment Planning", "nameAr": "خطط العلاج", "pattern": "treatment plans?|care plans?|plan of care"}, {"name": "Lab Testing", "nameAr": "الفحوصات المخبرية", "pattern": "laborator(y|ies)|specimens?"}, {"name": "Crisis Intervention", "nameAr": "التدخل في الأزمات", "pattern": "crisis"}, {"name": "Financial Reporting", "nameAr": "التقارير المالية", "pattern": "financial (reports?|reporting|statements?)"}, {"name": "Accounting Standards", "nameAr": "المعايير المحاسبية", "pattern": "\\bgaap\\b|\\bifrs\\b|accounting (standards|principles)"}, {"name": "Reconciliation", "nameAr": "التسويات المحاسبية", "pattern": "reconcil"}, {"name": "Budgeting & Forecasting", "nameAr": "الميزانيات والتوقعات", "pattern": "budget|forecast"}, {"name": "Financial Modeling", "nameAr": "النمذجة المالية", "pattern": "financial model"}, {"name": "Tax Preparation", "nameAr": "إعداد الضرائب", "pattern": "tax (returns?|preparation|compliance|planning|provision)"}, {"name": "Internal Controls", "nameAr": "الرقابة الداخلية", "pattern": "internal controls?|\\bsox\\b|sarbanes"}, {"name": "Accounting Software", "nameAr": "البرامج المحاسبية", "pattern": "quickbooks|netsuite|accounting software|\\boracle\\b"}, {"name": "Invoicing", "nameAr": "الفواتير", "pattern": "invoic|accounts payable"}, {"name": "Investment Knowledge", "nameAr": "المعرفة الاستثمارية", "pattern": "investments?|securities"}, {"name": "Recruiting", "nameAr": "التوظيف", "pattern": "recruit|talent acquisition|sourcing candidates|interviewing"}, {"name": "Employee Relations", "nameAr": "علاقات الموظفين", "pattern": "employee (relations|engagement)"}, {"name": "Labor Law", "nameAr": "أنظمة العمل", "pattern": "labor laws?|employment laws?|\\bfmla\\b"}, {"name": "HR Systems", "nameAr": "أنظمة الموارد البشرية", "pattern": "\\bhris\\b|workday|applicant tracking|\\bats\\b"}, {"name": "Project Management", "nameAr": "إدارة المشاريع", "pattern": "project management|\\bpmp\\b|manage projects"}, {"name": "Scheduling", "nameAr": "الجدولة", "pattern": "\\bscheduling\\b"}, {"name": "Team Leadership", "nameAr": "قيادة الفريق", "pattern": "\\bleadership\\b|lead(ing)? (a |the )?team|supervis(e|es|ing) "}, {"name": "Requirements Analysis", "nameAr": "تحليل المتطلبات", "pattern": "business requirements|requirements (gathering|analysis|documentation)|functional requirements"}, {"name": "Process Improvement", "nameAr": "تحسين العمليات", "pattern": "process improvement|continuous improvement"}, {"name": "Inventory Management", "nameAr": "إدارة المخزون", "pattern": "inventory"}, {"name": "Procurement", "nameAr": "المشتريات", "pattern": "procurement|purchasing|strategic sourcing"}, {"name": "Vendor Management", "nameAr": "إدارة الموردين", "pattern": "vendors?\\b|suppliers?"}, {"name": "Forklift Operation", "nameAr": "تشغيل الرافعة الشوكية", "pattern": "forklift|pallet jack"}, {"name": "Shipping & Receiving", "nameAr": "الشحن والاستلام", "pattern": "shipping|receiving"}, {"name": "Driving License", "nameAr": "رخصة القيادة", "pattern": "driver['’]?s licen[sc]e|\\bcdl\\b|driving record"}, {"name": "Lesson Planning", "nameAr": "تخطيط الدروس", "pattern": "lesson plan|curriculum"}, {"name": "Classroom Management", "nameAr": "إدارة الصف", "pattern": "classroom"}, {"name": "Student Assessment", "nameAr": "تقييم الطلاب", "pattern": "student (progress|learning|achievement|performance|assessment)"}, {"name": "Research", "nameAr": "البحث", "pattern": "\\bresearch\\b|publications?"}, {"name": "Training Delivery", "nameAr": "تقديم التدريب", "pattern": "training (programs?|materials|sessions|delivery)|facilitat"}, {"name": "E-learning Tools", "nameAr": "أدوات التعليم الإلكتروني", "pattern": "e-?learning|\\blms\\b|articulate|learning management"}, {"name": "Legal Research", "nameAr": "البحث القانوني", "pattern": "legal research"}, {"name": "Legal Drafting", "nameAr": "الصياغة القانونية", "pattern": "pleadings|\\bbriefs\\b|legal documents|draft(ing)? .{0,30}(contracts|agreements|motions|documents)"}, {"name": "Litigation", "nameAr": "التقاضي", "pattern": "litigation|\\btrials?\\b|discovery"}, {"name": "Microsoft Office", "nameAr": "برامج مايكروسوفت أوفيس", "pattern": "microsoft office|ms office|\\boutlook\\b|powerpoint"}, {"name": "Calendar & Travel", "nameAr": "تنسيق المواعيد والسفر", "pattern": "calendars?|travel arrangements"}, {"name": "Front Desk", "nameAr": "الاستقبال والهاتف", "pattern": "phone calls|answer(ing)? (the )?(phones?|calls)|front desk|greet"}, {"name": "Food Safety", "nameAr": "سلامة الغذاء", "pattern": "food safety|sanitation|servsafe|food handl"}, {"name": "Food Preparation", "nameAr": "تحضير الطعام", "pattern": "food prep|prepar\\w+ .{0,20}(food|meals|ingredients)|recipes?|\\bculinary\\b"}, {"name": "Menu & Cost Control", "nameAr": "قائمة الطعام والتكلفة", "pattern": "\\bmenus?\\b|food costs?|labor costs?|cost control"}, {"name": "Cash Handling", "nameAr": "التعامل النقدي", "pattern": "\\bcash\\b|point of sale|\\bpos\\b"}, {"name": "Merchandising", "nameAr": "عرض المنتجات", "pattern": "merchandis"}, {"name": "Troubleshooting", "nameAr": "تشخيص الأعطال", "pattern": "troubleshoot"}, {"name": "Diagnosis", "nameAr": "التشخيص", "pattern": "\\bdiagnos\\w+"}, {"name": "Preventive Maintenance", "nameAr": "الصيانة الوقائية", "pattern": "prevent(at)?ive maintenance"}, {"name": "Electrical Systems", "nameAr": "الأنظمة الكهربائية", "pattern": "electrical (systems?|work|wiring|components|equipment)|wiring"}, {"name": "Mechanical Systems", "nameAr": "الأنظمة الميكانيكية", "pattern": "hydraulics?|pneumatics?|mechanical (systems?|equipment|repairs?)"}, {"name": "HVAC Systems", "nameAr": "أنظمة التكييف", "pattern": "\\bhvac\\b|refrigerat"}, {"name": "Plumbing", "nameAr": "السباكة", "pattern": "plumbing"}, {"name": "Welding", "nameAr": "اللحام", "pattern": "\\bweld"}, {"name": "CNC & Machining", "nameAr": "تشغيل آلات CNC", "pattern": "\\bcnc\\b|lathes?|machining"}, {"name": "Precision Measurement", "nameAr": "القياس الدقيق", "pattern": "calipers|micrometers?|measuring (tools|instruments)"}, {"name": "Hand & Power Tools", "nameAr": "العدد اليدوية والكهربائية", "pattern": "(hand|power) tools"}, {"name": "Cleaning & Sanitizing", "nameAr": "التنظيف والتعقيم", "pattern": "\\bclean(ing|s)?\\b|saniti[sz]|\\bmop|vacuum"}, {"name": "Patrol & Surveillance", "nameAr": "الدوريات والمراقبة", "pattern": "patrol|surveillance|\\bcctv\\b|access control"}, {"name": "Incident Reporting", "nameAr": "كتابة تقارير الحوادث", "pattern": "incident reports?|reports? (of )?(incidents|irregularities)|write reports"}, {"name": "Dental Care", "nameAr": "العناية بالأسنان", "pattern": "chairside|dental (procedures?|care|instruments|hygiene|radiograph|x-?ray)|oral (health|hygiene)"}, {"name": "Medical Imaging", "nameAr": "التصوير الطبي", "pattern": "imaging|radiograph|x-?rays?|\\bmri\\b|\\bct\\b|ultrasound"}, {"name": "Large Language Models", "nameAr": "النماذج اللغوية الكبيرة", "pattern": "\\bllms?\\b|large language models?|\\bgpt\\b|openai|hugging ?face|langchain"}, {"name": "AI Agents", "nameAr": "وكلاء الذكاء الاصطناعي", "pattern": "\\bai agents?\\b|\\bagentic\\b|multi-?agent|langgraph"}, {"name": "RAG & Model Evaluation", "nameAr": "ربط النماذج بالبيانات وتقييمها", "pattern": "\\brag\\b|retrieval.augmented|vector (database|store|search)|\\bevals?\\b|model evaluation"}, {"name": "No-code Automation", "nameAr": "الأتمتة دون برمجة", "pattern": "no-?code|low-?code|zapier|\\bn8n\\b|power automate"}, {"name": "Change Management", "nameAr": "إدارة التغيير", "pattern": "change management|user adoption|upskilling"}, {"name": "Prompt Engineering", "nameAr": "هندسة الأوامر", "pattern": "\\bprompt(s|ing)?\\b( (engineering|design|writing))?"}];
const JOB_MARKET_DATABASE = [
 {
  "id": "ai-engineer",
  "title": "AI Engineer",
  "titleAr": "مهندس ذكاء اصطناعي",
  "category": "Artificial Intelligence",
  "categoryAr": "الذكاء الاصطناعي",
  "requiredExperience": 5.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 802,
  "experiencePostings": 487,
  "coreSkills": [
   {
    "name": "Large Language Models",
    "nameAr": "النماذج اللغوية الكبيرة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 91,
    "learningWeeks": 1.5
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 4,
    "weight": 1.21,
    "demandPct": 78,
    "learningWeeks": 1.5
   },
   {
    "name": "AI Agents",
    "nameAr": "وكلاء الذكاء الاصطناعي",
    "requiredLevel": 4,
    "weight": 1.15,
    "demandPct": 69,
    "learningWeeks": 2
   },
   {
    "name": "RAG & Model Evaluation",
    "nameAr": "ربط النماذج بالبيانات وتقييمها",
    "requiredLevel": 4,
    "weight": 1.14,
    "demandPct": 67,
    "learningWeeks": 2
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 60,
    "learningWeeks": 1
   },
   {
    "name": "Prompt Engineering",
    "nameAr": "هندسة الأوامر",
    "requiredLevel": 4,
    "weight": 1.02,
    "demandPct": 49,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "New role",
  "marketDemandAr": "وظيفة ناشئة",
  "year": 2026,
  "byPrompting": false
 },
 {
  "id": "forward-deployed-engineer",
  "title": "Forward Deployed Engineer (FDE)",
  "titleAr": "مهندس حلول ميداني (FDE)",
  "category": "Artificial Intelligence",
  "categoryAr": "الذكاء الاصطناعي",
  "requiredExperience": 5.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 259,
  "experiencePostings": 154,
  "coreSkills": [
   {
    "name": "Large Language Models",
    "nameAr": "النماذج اللغوية الكبيرة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 79,
    "learningWeeks": 1.5
   },
   {
    "name": "AI Agents",
    "nameAr": "وكلاء الذكاء الاصطناعي",
    "requiredLevel": 4,
    "weight": 1.23,
    "demandPct": 70,
    "learningWeeks": 2
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.2,
    "demandPct": 66,
    "learningWeeks": 1
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 4,
    "weight": 1.17,
    "demandPct": 62,
    "learningWeeks": 1.5
   },
   {
    "name": "Change Management",
    "nameAr": "إدارة التغيير",
    "requiredLevel": 4,
    "weight": 1.04,
    "demandPct": 44,
    "learningWeeks": 1.5
   },
   {
    "name": "RAG & Model Evaluation",
    "nameAr": "ربط النماذج بالبيانات وتقييمها",
    "requiredLevel": 4,
    "weight": 1.02,
    "demandPct": 42,
    "learningWeeks": 2
   }
  ],
  "marketDemand": "New role",
  "marketDemandAr": "وظيفة ناشئة",
  "year": 2026,
  "byPrompting": false
 },
 {
  "id": "ai-consultant",
  "title": "AI Consultant",
  "titleAr": "مستشار ذكاء اصطناعي",
  "category": "Artificial Intelligence",
  "categoryAr": "الذكاء الاصطناعي",
  "requiredExperience": 5.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 259,
  "experiencePostings": 155,
  "coreSkills": [
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 83,
    "learningWeeks": 1
   },
   {
    "name": "Large Language Models",
    "nameAr": "النماذج اللغوية الكبيرة",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 66,
    "learningWeeks": 1.5
   },
   {
    "name": "Change Management",
    "nameAr": "إدارة التغيير",
    "requiredLevel": 4,
    "weight": 1.07,
    "demandPct": 52,
    "learningWeeks": 1.5
   },
   {
    "name": "AI Agents",
    "nameAr": "وكلاء الذكاء الاصطناعي",
    "requiredLevel": 4,
    "weight": 1.05,
    "demandPct": 48,
    "learningWeeks": 2
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 33,
    "learningWeeks": 1.5
   },
   {
    "name": "Prompt Engineering",
    "nameAr": "هندسة الأوامر",
    "requiredLevel": 3,
    "weight": 0.88,
    "demandPct": 25,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "New role",
  "marketDemandAr": "وظيفة ناشئة",
  "year": 2026,
  "byPrompting": false
 },
 {
  "id": "prompt-engineer",
  "title": "Prompt Engineer",
  "titleAr": "مهندس أوامر الذكاء الاصطناعي",
  "category": "Artificial Intelligence",
  "categoryAr": "الذكاء الاصطناعي",
  "requiredExperience": 5.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 1390,
  "experiencePostings": 905,
  "coreSkills": [
   {
    "name": "Prompt Engineering",
    "nameAr": "هندسة الأوامر",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 100,
    "learningWeeks": 0.5
   },
   {
    "name": "Large Language Models",
    "nameAr": "النماذج اللغوية الكبيرة",
    "requiredLevel": 4,
    "weight": 1.28,
    "demandPct": 96,
    "learningWeeks": 1.5
   },
   {
    "name": "AI Agents",
    "nameAr": "وكلاء الذكاء الاصطناعي",
    "requiredLevel": 4,
    "weight": 1.14,
    "demandPct": 73,
    "learningWeeks": 2
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 66,
    "learningWeeks": 1
   },
   {
    "name": "RAG & Model Evaluation",
    "nameAr": "ربط النماذج بالبيانات وتقييمها",
    "requiredLevel": 4,
    "weight": 1.09,
    "demandPct": 65,
    "learningWeeks": 2
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 4,
    "weight": 1.07,
    "demandPct": 62,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "New role",
  "marketDemandAr": "وظيفة ناشئة",
  "year": 2026,
  "byPrompting": true
 },
 {
  "id": "ml-engineer",
  "title": "Machine Learning Engineer",
  "titleAr": "مهندس تعلم الآلة",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 139,
  "experiencePostings": 71,
  "coreSkills": [
   {
    "name": "Machine Learning",
    "nameAr": "تعلم الآلة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 93,
    "learningWeeks": 2
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 4,
    "weight": 1.2,
    "demandPct": 77,
    "learningWeeks": 1.5
   },
   {
    "name": "Deep Learning",
    "nameAr": "التعلم العميق",
    "requiredLevel": 4,
    "weight": 1.09,
    "demandPct": 60,
    "learningWeeks": 2
   },
   {
    "name": "Statistics",
    "nameAr": "الإحصاء",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 30,
    "learningWeeks": 1.5
   },
   {
    "name": "AWS",
    "nameAr": "خدمات أمازون السحابية",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 26,
    "learningWeeks": 1.5
   },
   {
    "name": "Azure",
    "nameAr": "مايكروسوفت أزور",
    "requiredLevel": 3,
    "weight": 0.84,
    "demandPct": 22,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "data-scientist",
  "title": "Data Scientist",
  "titleAr": "عالم بيانات",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 250,
  "experiencePostings": 148,
  "coreSkills": [
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 82,
    "learningWeeks": 1.5
   },
   {
    "name": "Statistics",
    "nameAr": "الإحصاء",
    "requiredLevel": 4,
    "weight": 1.25,
    "demandPct": 75,
    "learningWeeks": 1.5
   },
   {
    "name": "Machine Learning",
    "nameAr": "تعلم الآلة",
    "requiredLevel": 4,
    "weight": 1.17,
    "demandPct": 64,
    "learningWeeks": 2
   },
   {
    "name": "SQL",
    "nameAr": "لغة SQL",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 55,
    "learningWeeks": 1
   },
   {
    "name": "R",
    "nameAr": "لغة R",
    "requiredLevel": 4,
    "weight": 0.99,
    "demandPct": 40,
    "learningWeeks": 1.5
   },
   {
    "name": "Data Visualization",
    "nameAr": "تصوير البيانات",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 32,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "data-analyst",
  "title": "Data Analyst",
  "titleAr": "محلل بيانات",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 329,
  "experiencePostings": 162,
  "coreSkills": [
   {
    "name": "SQL",
    "nameAr": "لغة SQL",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 61,
    "learningWeeks": 1
   },
   {
    "name": "Data Visualization",
    "nameAr": "تصوير البيانات",
    "requiredLevel": 4,
    "weight": 1.12,
    "demandPct": 43,
    "learningWeeks": 1
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 4,
    "weight": 1.12,
    "demandPct": 43,
    "learningWeeks": 0.5
   },
   {
    "name": "Statistics",
    "nameAr": "الإحصاء",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 35,
    "learningWeeks": 1.5
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 3,
    "weight": 1.0,
    "demandPct": 30,
    "learningWeeks": 1.5
   },
   {
    "name": "Tableau",
    "nameAr": "تابلو",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 25,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "data-engineer",
  "title": "Data Engineer",
  "titleAr": "مهندس بيانات",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 367,
  "experiencePostings": 224,
  "coreSkills": [
   {
    "name": "SQL",
    "nameAr": "لغة SQL",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 70,
    "learningWeeks": 1
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 4,
    "weight": 1.29,
    "demandPct": 69,
    "learningWeeks": 1.5
   },
   {
    "name": "ETL Pipelines",
    "nameAr": "خطوط معالجة البيانات",
    "requiredLevel": 4,
    "weight": 1.26,
    "demandPct": 65,
    "learningWeeks": 1.5
   },
   {
    "name": "Data Warehousing",
    "nameAr": "مستودعات البيانات",
    "requiredLevel": 4,
    "weight": 1.19,
    "demandPct": 57,
    "learningWeeks": 1.5
   },
   {
    "name": "AWS",
    "nameAr": "خدمات أمازون السحابية",
    "requiredLevel": 4,
    "weight": 1.12,
    "demandPct": 49,
    "learningWeeks": 1.5
   },
   {
    "name": "Azure",
    "nameAr": "مايكروسوفت أزور",
    "requiredLevel": 4,
    "weight": 1.04,
    "demandPct": 40,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "bi-developer",
  "title": "BI Developer",
  "titleAr": "مطور ذكاء أعمال",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 193,
  "experiencePostings": 107,
  "coreSkills": [
   {
    "name": "SQL",
    "nameAr": "لغة SQL",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 76,
    "learningWeeks": 1
   },
   {
    "name": "Data Visualization",
    "nameAr": "تصوير البيانات",
    "requiredLevel": 4,
    "weight": 1.27,
    "demandPct": 73,
    "learningWeeks": 1
   },
   {
    "name": "Power BI",
    "nameAr": "باور بي آي",
    "requiredLevel": 4,
    "weight": 1.16,
    "demandPct": 59,
    "learningWeeks": 1
   },
   {
    "name": "Data Warehousing",
    "nameAr": "مستودعات البيانات",
    "requiredLevel": 4,
    "weight": 1.03,
    "demandPct": 42,
    "learningWeeks": 1.5
   },
   {
    "name": "Tableau",
    "nameAr": "تابلو",
    "requiredLevel": 4,
    "weight": 1.03,
    "demandPct": 41,
    "learningWeeks": 1
   },
   {
    "name": "Data Modeling",
    "nameAr": "نمذجة البيانات",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 39,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "frontend-developer",
  "title": "Frontend Developer",
  "titleAr": "مطور واجهات أمامية",
  "category": "Software",
  "categoryAr": "البرمجيات",
  "requiredExperience": 4.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 194,
  "experiencePostings": 97,
  "coreSkills": [
   {
    "name": "JavaScript",
    "nameAr": "جافاسكربت",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 63,
    "learningWeeks": 1.5
   },
   {
    "name": "React",
    "nameAr": "رياكت",
    "requiredLevel": 4,
    "weight": 1.26,
    "demandPct": 58,
    "learningWeeks": 1.5
   },
   {
    "name": "HTML & CSS",
    "nameAr": "HTML و CSS",
    "requiredLevel": 4,
    "weight": 1.2,
    "demandPct": 52,
    "learningWeeks": 1
   },
   {
    "name": "Angular",
    "nameAr": "أنجولار",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 35,
    "learningWeeks": 1.5
   },
   {
    "name": "REST APIs",
    "nameAr": "واجهات REST البرمجية",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 35,
    "learningWeeks": 1
   },
   {
    "name": "UX Basics",
    "nameAr": "أساسيات تجربة المستخدم",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 35,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "backend-developer",
  "title": "Backend Developer",
  "titleAr": "مطور واجهات خلفية",
  "category": "Software",
  "categoryAr": "البرمجيات",
  "requiredExperience": 5.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 459,
  "experiencePostings": 263,
  "coreSkills": [
   {
    "name": "Java",
    "nameAr": "جافا",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 55,
    "learningWeeks": 2
   },
   {
    "name": "REST APIs",
    "nameAr": "واجهات REST البرمجية",
    "requiredLevel": 4,
    "weight": 1.25,
    "demandPct": 50,
    "learningWeeks": 1
   },
   {
    "name": "SQL",
    "nameAr": "لغة SQL",
    "requiredLevel": 3,
    "weight": 1.14,
    "demandPct": 40,
    "learningWeeks": 1
   },
   {
    "name": "AWS",
    "nameAr": "خدمات أمازون السحابية",
    "requiredLevel": 3,
    "weight": 1.08,
    "demandPct": 35,
    "learningWeeks": 1.5
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 34,
    "learningWeeks": 1.5
   },
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 33,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "fullstack-engineer",
  "title": "Full Stack Engineer",
  "titleAr": "مهندس برمجيات متكامل",
  "category": "Software",
  "categoryAr": "البرمجيات",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 334,
  "experiencePostings": 210,
  "coreSkills": [
   {
    "name": "JavaScript",
    "nameAr": "جافاسكربت",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 64,
    "learningWeeks": 1.5
   },
   {
    "name": "REST APIs",
    "nameAr": "واجهات REST البرمجية",
    "requiredLevel": 4,
    "weight": 1.24,
    "demandPct": 57,
    "learningWeeks": 1
   },
   {
    "name": "React",
    "nameAr": "رياكت",
    "requiredLevel": 4,
    "weight": 1.19,
    "demandPct": 52,
    "learningWeeks": 1.5
   },
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 51,
    "learningWeeks": 0.5
   },
   {
    "name": "Java",
    "nameAr": "جافا",
    "requiredLevel": 4,
    "weight": 1.16,
    "demandPct": 49,
    "learningWeeks": 2
   },
   {
    "name": "AWS",
    "nameAr": "خدمات أمازون السحابية",
    "requiredLevel": 4,
    "weight": 1.09,
    "demandPct": 42,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "mobile-developer",
  "title": "Mobile App Developer",
  "titleAr": "مطور تطبيقات الجوال",
  "category": "Software",
  "categoryAr": "البرمجيات",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 112,
  "experiencePostings": 58,
  "coreSkills": [
   {
    "name": "Kotlin / Android",
    "nameAr": "كوتلن وأندرويد",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 70,
    "learningWeeks": 2
   },
   {
    "name": "Swift / iOS",
    "nameAr": "سويفت و iOS",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 56,
    "learningWeeks": 2
   },
   {
    "name": "REST APIs",
    "nameAr": "واجهات REST البرمجية",
    "requiredLevel": 4,
    "weight": 1.14,
    "demandPct": 51,
    "learningWeeks": 1
   },
   {
    "name": "Java",
    "nameAr": "جافا",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 38,
    "learningWeeks": 2
   },
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 36,
    "learningWeeks": 0.5
   },
   {
    "name": "CI/CD",
    "nameAr": "التكامل والنشر المستمر",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 31,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "qa-engineer",
  "title": "QA Engineer",
  "titleAr": "مهندس جودة البرمجيات",
  "category": "Software",
  "categoryAr": "البرمجيات",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 140,
  "experiencePostings": 84,
  "coreSkills": [
   {
    "name": "Automated Testing",
    "nameAr": "الاختبار الآلي",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 69,
    "learningWeeks": 1.5
   },
   {
    "name": "Test Planning",
    "nameAr": "تخطيط الاختبارات",
    "requiredLevel": 4,
    "weight": 1.19,
    "demandPct": 56,
    "learningWeeks": 1
   },
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 4,
    "weight": 1.11,
    "demandPct": 48,
    "learningWeeks": 0.5
   },
   {
    "name": "REST APIs",
    "nameAr": "واجهات REST البرمجية",
    "requiredLevel": 4,
    "weight": 1.05,
    "demandPct": 40,
    "learningWeeks": 1
   },
   {
    "name": "Java",
    "nameAr": "جافا",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 29,
    "learningWeeks": 2
   },
   {
    "name": "CI/CD",
    "nameAr": "التكامل والنشر المستمر",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 26,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "devops-engineer",
  "title": "DevOps Engineer",
  "titleAr": "مهندس ديف أوبس",
  "category": "Cloud & Security",
  "categoryAr": "السحابة والأمن",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 359,
  "experiencePostings": 191,
  "coreSkills": [
   {
    "name": "CI/CD",
    "nameAr": "التكامل والنشر المستمر",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 65,
    "learningWeeks": 1
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 52,
    "learningWeeks": 1.5
   },
   {
    "name": "AWS",
    "nameAr": "خدمات أمازون السحابية",
    "requiredLevel": 4,
    "weight": 1.16,
    "demandPct": 50,
    "learningWeeks": 1.5
   },
   {
    "name": "Kubernetes",
    "nameAr": "كوبرنيتس",
    "requiredLevel": 4,
    "weight": 1.14,
    "demandPct": 48,
    "learningWeeks": 2
   },
   {
    "name": "Git",
    "nameAr": "جِت",
    "requiredLevel": 4,
    "weight": 1.09,
    "demandPct": 43,
    "learningWeeks": 0.5
   },
   {
    "name": "Azure",
    "nameAr": "مايكروسوفت أزور",
    "requiredLevel": 4,
    "weight": 1.08,
    "demandPct": 42,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "cloud-architect",
  "title": "Cloud Solutions Architect",
  "titleAr": "مهندس حلول سحابية",
  "category": "Cloud & Security",
  "categoryAr": "السحابة والأمن",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 343,
  "experiencePostings": 209,
  "coreSkills": [
   {
    "name": "Azure",
    "nameAr": "مايكروسوفت أزور",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 57,
    "learningWeeks": 1.5
   },
   {
    "name": "AWS",
    "nameAr": "خدمات أمازون السحابية",
    "requiredLevel": 4,
    "weight": 1.24,
    "demandPct": 51,
    "learningWeeks": 1.5
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 32,
    "learningWeeks": 1.5
   },
   {
    "name": "Terraform",
    "nameAr": "تيرافورم",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 30,
    "learningWeeks": 1
   },
   {
    "name": "CI/CD",
    "nameAr": "التكامل والنشر المستمر",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 28,
    "learningWeeks": 1
   },
   {
    "name": "SQL",
    "nameAr": "لغة SQL",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 24,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "security-analyst",
  "title": "Cybersecurity Analyst",
  "titleAr": "محلل أمن سيبراني",
  "category": "Cloud & Security",
  "categoryAr": "السحابة والأمن",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 487,
  "experiencePostings": 306,
  "coreSkills": [
   {
    "name": "Network Security",
    "nameAr": "أمن الشبكات",
    "requiredLevel": 3,
    "weight": 1.3,
    "demandPct": 33,
    "learningWeeks": 1.5
   },
   {
    "name": "Incident Response",
    "nameAr": "الاستجابة للحوادث",
    "requiredLevel": 3,
    "weight": 1.29,
    "demandPct": 32,
    "learningWeeks": 1.5
   },
   {
    "name": "Risk Assessment",
    "nameAr": "تقييم المخاطر",
    "requiredLevel": 3,
    "weight": 1.28,
    "demandPct": 31,
    "learningWeeks": 1
   },
   {
    "name": "SIEM",
    "nameAr": "مراقبة الأحداث الأمنية",
    "requiredLevel": 3,
    "weight": 1.15,
    "demandPct": 25,
    "learningWeeks": 1.5
   },
   {
    "name": "Security Standards",
    "nameAr": "معايير الأمن",
    "requiredLevel": 3,
    "weight": 1.13,
    "demandPct": 24,
    "learningWeeks": 1
   },
   {
    "name": "Azure",
    "nameAr": "مايكروسوفت أزور",
    "requiredLevel": 3,
    "weight": 1.1,
    "demandPct": 22,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "product-manager",
  "title": "Technical Product Manager",
  "titleAr": "مدير منتجات تقنية",
  "category": "Product",
  "categoryAr": "المنتجات",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 200,
  "experiencePostings": 131,
  "coreSkills": [
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 74,
    "learningWeeks": 0.5
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.29,
    "demandPct": 74,
    "learningWeeks": 1
   },
   {
    "name": "User Stories",
    "nameAr": "قصص المستخدم",
    "requiredLevel": 4,
    "weight": 1.26,
    "demandPct": 69,
    "learningWeeks": 0.5
   },
   {
    "name": "Product Roadmaps",
    "nameAr": "خارطة طريق المنتج",
    "requiredLevel": 4,
    "weight": 1.22,
    "demandPct": 64,
    "learningWeeks": 1
   },
   {
    "name": "UX Basics",
    "nameAr": "أساسيات تجربة المستخدم",
    "requiredLevel": 3,
    "weight": 0.91,
    "demandPct": 26,
    "learningWeeks": 1
   },
   {
    "name": "REST APIs",
    "nameAr": "واجهات REST البرمجية",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 12,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "ux-designer",
  "title": "UX / UI Designer",
  "titleAr": "مصمم تجربة وواجهات المستخدم",
  "category": "Design",
  "categoryAr": "التصميم",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 185,
  "experiencePostings": 114,
  "coreSkills": [
   {
    "name": "Figma & Prototyping",
    "nameAr": "فيجما والنماذج الأولية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 92,
    "learningWeeks": 1
   },
   {
    "name": "UX Basics",
    "nameAr": "أساسيات تجربة المستخدم",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 91,
    "learningWeeks": 1
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 61,
    "learningWeeks": 1.5
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.02,
    "demandPct": 49,
    "learningWeeks": 1
   },
   {
    "name": "Adobe Creative Suite",
    "nameAr": "برامج أدوبي",
    "requiredLevel": 4,
    "weight": 0.98,
    "demandPct": 43,
    "learningWeeks": 1.5
   },
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 34,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "graphic-designer",
  "title": "Graphic Designer",
  "titleAr": "مصمم جرافيك",
  "category": "Design",
  "categoryAr": "التصميم",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 127,
  "experiencePostings": 78,
  "coreSkills": [
   {
    "name": "Adobe Creative Suite",
    "nameAr": "برامج أدوبي",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 90,
    "learningWeeks": 1.5
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 4,
    "weight": 1.21,
    "demandPct": 76,
    "learningWeeks": 1
   },
   {
    "name": "Typography & Layout",
    "nameAr": "الخطوط والتنسيق",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 60,
    "learningWeeks": 1
   },
   {
    "name": "Social Media",
    "nameAr": "وسائل التواصل الاجتماعي",
    "requiredLevel": 4,
    "weight": 1.05,
    "demandPct": 52,
    "learningWeeks": 0.5
   },
   {
    "name": "Content Writing",
    "nameAr": "كتابة المحتوى",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 35,
    "learningWeeks": 1
   },
   {
    "name": "Digital Marketing",
    "nameAr": "التسويق الرقمي",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 26,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "interior-designer",
  "title": "Interior Designer",
  "titleAr": "مصمم داخلي",
  "category": "Design",
  "categoryAr": "التصميم",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 56,
  "experiencePostings": 34,
  "coreSkills": [
   {
    "name": "CAD & Revit",
    "nameAr": "الرسم الهندسي بالحاسب",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 80,
    "learningWeeks": 1.5
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 4,
    "weight": 1.07,
    "demandPct": 50,
    "learningWeeks": 0.5
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 4,
    "weight": 1.02,
    "demandPct": 43,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 4,
    "weight": 1.02,
    "demandPct": 43,
    "learningWeeks": 0.5
   },
   {
    "name": "Adobe Creative Suite",
    "nameAr": "برامج أدوبي",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 39,
    "learningWeeks": 1.5
   },
   {
    "name": "Project Management",
    "nameAr": "إدارة المشاريع",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 32,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "architect",
  "title": "Architect",
  "titleAr": "مهندس معماري",
  "category": "Design",
  "categoryAr": "التصميم",
  "requiredExperience": 5.5,
  "minDegree": "bachelor",
  "licensed": true,
  "postings": 67,
  "experiencePostings": 44,
  "coreSkills": [
   {
    "name": "CAD & Revit",
    "nameAr": "الرسم الهندسي بالحاسب",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 73,
    "learningWeeks": 1.5
   },
   {
    "name": "Technical Drawings",
    "nameAr": "قراءة المخططات",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 31,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 31,
    "learningWeeks": 1
   },
   {
    "name": "Adobe Creative Suite",
    "nameAr": "برامج أدوبي",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 30,
    "learningWeeks": 1.5
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 27,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "mechanical-engineer",
  "title": "Mechanical Engineer",
  "titleAr": "مهندس ميكانيكا",
  "category": "Engineering",
  "categoryAr": "الهندسة",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 288,
  "experiencePostings": 179,
  "coreSkills": [
   {
    "name": "CAD & Revit",
    "nameAr": "الرسم الهندسي بالحاسب",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 66,
    "learningWeeks": 1.5
   },
   {
    "name": "Mechanical Systems",
    "nameAr": "الأنظمة الميكانيكية",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 35,
    "learningWeeks": 1.5
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 34,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 23,
    "learningWeeks": 1
   },
   {
    "name": "Figma & Prototyping",
    "nameAr": "فيجما والنماذج الأولية",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 22,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 21,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "electrical-engineer",
  "title": "Electrical Engineer",
  "titleAr": "مهندس كهرباء",
  "category": "Engineering",
  "categoryAr": "الهندسة",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 364,
  "experiencePostings": 214,
  "coreSkills": [
   {
    "name": "Electrical Systems",
    "nameAr": "الأنظمة الكهربائية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 45,
    "learningWeeks": 1.5
   },
   {
    "name": "CAD & Revit",
    "nameAr": "الرسم الهندسي بالحاسب",
    "requiredLevel": 4,
    "weight": 1.29,
    "demandPct": 44,
    "learningWeeks": 1.5
   },
   {
    "name": "Technical Drawings",
    "nameAr": "قراءة المخططات",
    "requiredLevel": 3,
    "weight": 1.16,
    "demandPct": 35,
    "learningWeeks": 1
   },
   {
    "name": "Troubleshooting",
    "nameAr": "تشخيص الأعطال",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 28,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 25,
    "learningWeeks": 1
   },
   {
    "name": "Building Codes",
    "nameAr": "أنظمة البناء",
    "requiredLevel": 3,
    "weight": 1.0,
    "demandPct": 23,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "civil-engineer",
  "title": "Civil Engineer",
  "titleAr": "مهندس مدني",
  "category": "Engineering",
  "categoryAr": "الهندسة",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 271,
  "experiencePostings": 171,
  "coreSkills": [
   {
    "name": "CAD & Revit",
    "nameAr": "الرسم الهندسي بالحاسب",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 59,
    "learningWeeks": 1.5
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 3,
    "weight": 1.08,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 28,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 24,
    "learningWeeks": 0.5
   },
   {
    "name": "Project Management",
    "nameAr": "إدارة المشاريع",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 22,
    "learningWeeks": 1
   },
   {
    "name": "Quality Control",
    "nameAr": "ضبط الجودة",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 22,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "industrial-engineer",
  "title": "Industrial / Manufacturing Engineer",
  "titleAr": "مهندس صناعي",
  "category": "Engineering",
  "categoryAr": "الهندسة",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 453,
  "experiencePostings": 253,
  "coreSkills": [
   {
    "name": "Process Improvement",
    "nameAr": "تحسين العمليات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 52,
    "learningWeeks": 1
   },
   {
    "name": "Lean & Six Sigma",
    "nameAr": "لين وستة سيجما",
    "requiredLevel": 3,
    "weight": 1.14,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 29,
    "learningWeeks": 1
   },
   {
    "name": "Troubleshooting",
    "nameAr": "تشخيص الأعطال",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 29,
    "learningWeeks": 1
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 29,
    "learningWeeks": 0.5
   },
   {
    "name": "CAD & Revit",
    "nameAr": "الرسم الهندسي بالحاسب",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 26,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "quality-engineer",
  "title": "Quality Engineer",
  "titleAr": "مهندس جودة",
  "category": "Engineering",
  "categoryAr": "الهندسة",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 255,
  "experiencePostings": 157,
  "coreSkills": [
   {
    "name": "Quality Control",
    "nameAr": "ضبط الجودة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 73,
    "learningWeeks": 1
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 4,
    "weight": 1.11,
    "demandPct": 50,
    "learningWeeks": 0.5
   },
   {
    "name": "Root Cause Analysis",
    "nameAr": "تحليل الأسباب الجذرية",
    "requiredLevel": 4,
    "weight": 1.11,
    "demandPct": 49,
    "learningWeeks": 0.5
   },
   {
    "name": "Process Improvement",
    "nameAr": "تحسين العمليات",
    "requiredLevel": 4,
    "weight": 1.09,
    "demandPct": 48,
    "learningWeeks": 1
   },
   {
    "name": "Statistics",
    "nameAr": "الإحصاء",
    "requiredLevel": 4,
    "weight": 1.04,
    "demandPct": 41,
    "learningWeeks": 1.5
   },
   {
    "name": "Lean & Six Sigma",
    "nameAr": "لين وستة سيجما",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 39,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "embedded-engineer",
  "title": "Embedded Systems Engineer",
  "titleAr": "مهندس أنظمة مدمجة",
  "category": "Engineering",
  "categoryAr": "الهندسة",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 133,
  "experiencePostings": 70,
  "coreSkills": [
   {
    "name": "Embedded C & Firmware",
    "nameAr": "برمجة الأنظمة المدمجة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 95,
    "learningWeeks": 2
   },
   {
    "name": "C++",
    "nameAr": "C++",
    "requiredLevel": 4,
    "weight": 1.08,
    "demandPct": 61,
    "learningWeeks": 2
   },
   {
    "name": "Linux",
    "nameAr": "لينكس",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 3,
    "weight": 0.85,
    "demandPct": 23,
    "learningWeeks": 1.5
   },
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 3,
    "weight": 0.82,
    "demandPct": 19,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.81,
    "demandPct": 18,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "registered-nurse",
  "title": "Registered Nurse",
  "titleAr": "ممرض مسجل",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "any",
  "licensed": true,
  "postings": 3887,
  "experiencePostings": 1185,
  "coreSkills": [
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 61,
    "learningWeeks": 0.5
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 4,
    "weight": 1.25,
    "demandPct": 55,
    "learningWeeks": 1.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 32,
    "learningWeeks": 1
   },
   {
    "name": "Treatment Planning",
    "nameAr": "خطط العلاج",
    "requiredLevel": 3,
    "weight": 1.0,
    "demandPct": 30,
    "learningWeeks": 1
   },
   {
    "name": "Clinical Assessment",
    "nameAr": "التقييم السريري",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 28,
    "learningWeeks": 1.5
   },
   {
    "name": "Medication Management",
    "nameAr": "إدارة الأدوية",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 27,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "medical-assistant",
  "title": "Medical Assistant",
  "titleAr": "مساعد طبي",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 538,
  "experiencePostings": 160,
  "coreSkills": [
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 73,
    "learningWeeks": 1.5
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 59,
    "learningWeeks": 0.5
   },
   {
    "name": "Medical Records",
    "nameAr": "السجلات الطبية",
    "requiredLevel": 4,
    "weight": 1.13,
    "demandPct": 52,
    "learningWeeks": 0.5
   },
   {
    "name": "Medication Management",
    "nameAr": "إدارة الأدوية",
    "requiredLevel": 4,
    "weight": 1.13,
    "demandPct": 51,
    "learningWeeks": 1
   },
   {
    "name": "Lab Testing",
    "nameAr": "الفحوصات المخبرية",
    "requiredLevel": 3,
    "weight": 1.0,
    "demandPct": 36,
    "learningWeeks": 1.5
   },
   {
    "name": "Front Desk",
    "nameAr": "الاستقبال والهاتف",
    "requiredLevel": 3,
    "weight": 1.0,
    "demandPct": 36,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "pharmacist",
  "title": "Pharmacist",
  "titleAr": "صيدلي",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "phd",
  "licensed": true,
  "postings": 142,
  "experiencePostings": 39,
  "coreSkills": [
   {
    "name": "Medication Management",
    "nameAr": "إدارة الأدوية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 77,
    "learningWeeks": 1
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 4,
    "weight": 1.04,
    "demandPct": 43,
    "learningWeeks": 1.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 36,
    "learningWeeks": 1
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 35,
    "learningWeeks": 0.5
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 32,
    "learningWeeks": 0.5
   },
   {
    "name": "Quality Control",
    "nameAr": "ضبط الجودة",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 29,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "pharmacy-technician",
  "title": "Pharmacy Technician",
  "titleAr": "فني صيدلة",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": true,
  "postings": 183,
  "experiencePostings": 38,
  "coreSkills": [
   {
    "name": "Medication Management",
    "nameAr": "إدارة الأدوية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 79,
    "learningWeeks": 1
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 4,
    "weight": 1.08,
    "demandPct": 50,
    "learningWeeks": 0.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 37,
    "learningWeeks": 0.5
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 36,
    "learningWeeks": 1.5
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 34,
    "learningWeeks": 0.5
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 0.83,
    "demandPct": 17,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "physical-therapist",
  "title": "Physical Therapist",
  "titleAr": "أخصائي علاج طبيعي",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "any",
  "licensed": true,
  "postings": 477,
  "experiencePostings": 56,
  "coreSkills": [
   {
    "name": "Treatment Planning",
    "nameAr": "خطط العلاج",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 56,
    "learningWeeks": 1
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 4,
    "weight": 1.15,
    "demandPct": 42,
    "learningWeeks": 0.5
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 3,
    "weight": 1.12,
    "demandPct": 39,
    "learningWeeks": 1.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 25,
    "learningWeeks": 1
   },
   {
    "name": "Clinical Assessment",
    "nameAr": "التقييم السريري",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 18,
    "learningWeeks": 1.5
   },
   {
    "name": "Diagnosis",
    "nameAr": "التشخيص",
    "requiredLevel": 3,
    "weight": 0.86,
    "demandPct": 15,
    "learningWeeks": 2
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "physician",
  "title": "Physician",
  "titleAr": "طبيب",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 3.0,
  "minDegree": "any",
  "licensed": true,
  "postings": 432,
  "experiencePostings": 43,
  "coreSkills": [
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 3,
    "weight": 1.3,
    "demandPct": 31,
    "learningWeeks": 1.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.2,
    "demandPct": 26,
    "learningWeeks": 1
   },
   {
    "name": "Medical Records",
    "nameAr": "السجلات الطبية",
    "requiredLevel": 3,
    "weight": 1.2,
    "demandPct": 25,
    "learningWeeks": 0.5
   },
   {
    "name": "Diagnosis",
    "nameAr": "التشخيص",
    "requiredLevel": 3,
    "weight": 1.18,
    "demandPct": 25,
    "learningWeeks": 2
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 3,
    "weight": 1.0,
    "demandPct": 15,
    "learningWeeks": 1.5
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 14,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "lab-technician",
  "title": "Laboratory Technician",
  "titleAr": "فني مختبر",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 298,
  "experiencePostings": 82,
  "coreSkills": [
   {
    "name": "Lab Testing",
    "nameAr": "الفحوصات المخبرية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 85,
    "learningWeeks": 1.5
   },
   {
    "name": "Quality Control",
    "nameAr": "ضبط الجودة",
    "requiredLevel": 4,
    "weight": 1.02,
    "demandPct": 46,
    "learningWeeks": 1
   },
   {
    "name": "Troubleshooting",
    "nameAr": "تشخيص الأعطال",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 33,
    "learningWeeks": 1
   },
   {
    "name": "Diagnosis",
    "nameAr": "التشخيص",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 23,
    "learningWeeks": 2
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 3,
    "weight": 0.86,
    "demandPct": 23,
    "learningWeeks": 1.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 3,
    "weight": 0.86,
    "demandPct": 22,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "mental-health",
  "title": "Therapist / Counselor",
  "titleAr": "أخصائي نفسي",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 2.0,
  "minDegree": "bachelor",
  "licensed": true,
  "postings": 706,
  "experiencePostings": 192,
  "coreSkills": [
   {
    "name": "Treatment Planning",
    "nameAr": "خطط العلاج",
    "requiredLevel": 3,
    "weight": 1.3,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Dental Care",
    "nameAr": "العناية بالأسنان",
    "requiredLevel": 3,
    "weight": 1.26,
    "demandPct": 35,
    "learningWeeks": 1
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 1.16,
    "demandPct": 28,
    "learningWeeks": 1
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 3,
    "weight": 1.11,
    "demandPct": 26,
    "learningWeeks": 1.5
   },
   {
    "name": "Crisis Intervention",
    "nameAr": "التدخل في الأزمات",
    "requiredLevel": 3,
    "weight": 1.11,
    "demandPct": 26,
    "learningWeeks": 1
   },
   {
    "name": "Diagnosis",
    "nameAr": "التشخيص",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 23,
    "learningWeeks": 2
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "accountant",
  "title": "Accountant",
  "titleAr": "محاسب",
  "category": "Finance",
  "categoryAr": "المالية والمحاسبة",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 1242,
  "experiencePostings": 755,
  "coreSkills": [
   {
    "name": "Reconciliation",
    "nameAr": "التسويات المحاسبية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 73,
    "learningWeeks": 0.5
   },
   {
    "name": "Financial Reporting",
    "nameAr": "التقارير المالية",
    "requiredLevel": 4,
    "weight": 1.2,
    "demandPct": 61,
    "learningWeeks": 1
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 4,
    "weight": 1.15,
    "demandPct": 54,
    "learningWeeks": 0.5
   },
   {
    "name": "Accounting Standards",
    "nameAr": "المعايير المحاسبية",
    "requiredLevel": 4,
    "weight": 1.06,
    "demandPct": 44,
    "learningWeeks": 1.5
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 39,
    "learningWeeks": 1
   },
   {
    "name": "Invoicing",
    "nameAr": "الفواتير",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 35,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "financial-analyst",
  "title": "Financial Analyst",
  "titleAr": "محلل مالي",
  "category": "Finance",
  "categoryAr": "المالية والمحاسبة",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 351,
  "experiencePostings": 228,
  "coreSkills": [
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 76,
    "learningWeeks": 1
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 4,
    "weight": 1.24,
    "demandPct": 69,
    "learningWeeks": 0.5
   },
   {
    "name": "Financial Reporting",
    "nameAr": "التقارير المالية",
    "requiredLevel": 4,
    "weight": 1.03,
    "demandPct": 42,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 36,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 33,
    "learningWeeks": 1
   },
   {
    "name": "Financial Modeling",
    "nameAr": "النمذجة المالية",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 29,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "auditor",
  "title": "Auditor",
  "titleAr": "مدقق حسابات",
  "category": "Finance",
  "categoryAr": "المالية والمحاسبة",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 236,
  "experiencePostings": 119,
  "coreSkills": [
   {
    "name": "Internal Controls",
    "nameAr": "الرقابة الداخلية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 43,
    "learningWeeks": 1
   },
   {
    "name": "Risk Assessment",
    "nameAr": "تقييم المخاطر",
    "requiredLevel": 3,
    "weight": 1.25,
    "demandPct": 39,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 1.1,
    "demandPct": 29,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.1,
    "demandPct": 29,
    "learningWeeks": 1
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 3,
    "weight": 1.09,
    "demandPct": 28,
    "learningWeeks": 0.5
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 22,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "tax-specialist",
  "title": "Tax Specialist",
  "titleAr": "أخصائي ضرائب",
  "category": "Finance",
  "categoryAr": "المالية والمحاسبة",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 461,
  "experiencePostings": 271,
  "coreSkills": [
   {
    "name": "Tax Preparation",
    "nameAr": "إعداد الضرائب",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 78,
    "learningWeeks": 1.5
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 4,
    "weight": 1.04,
    "demandPct": 44,
    "learningWeeks": 1.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 28,
    "learningWeeks": 0.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.86,
    "demandPct": 21,
    "learningWeeks": 0.5
   },
   {
    "name": "Investment Knowledge",
    "nameAr": "المعرفة الاستثمارية",
    "requiredLevel": 3,
    "weight": 0.85,
    "demandPct": 20,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "bookkeeper",
  "title": "Accounts Payable / Bookkeeping",
  "titleAr": "أمين دفاتر وحسابات دائنة",
  "category": "Finance",
  "categoryAr": "المالية والمحاسبة",
  "requiredExperience": 2.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 447,
  "experiencePostings": 236,
  "coreSkills": [
   {
    "name": "Invoicing",
    "nameAr": "الفواتير",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 83,
    "learningWeeks": 0.5
   },
   {
    "name": "Reconciliation",
    "nameAr": "التسويات المحاسبية",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 55,
    "learningWeeks": 0.5
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 4,
    "weight": 1.04,
    "demandPct": 47,
    "learningWeeks": 0.5
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 4,
    "weight": 1.03,
    "demandPct": 45,
    "learningWeeks": 0.5
   },
   {
    "name": "Accounting Software",
    "nameAr": "البرامج المحاسبية",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 38,
    "learningWeeks": 0.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 37,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "financial-advisor",
  "title": "Financial Advisor",
  "titleAr": "مستشار مالي",
  "category": "Finance",
  "categoryAr": "المالية والمحاسبة",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 237,
  "experiencePostings": 93,
  "coreSkills": [
   {
    "name": "Investment Knowledge",
    "nameAr": "المعرفة الاستثمارية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 78,
    "learningWeeks": 1.5
   },
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.01,
    "demandPct": 40,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 25,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.88,
    "demandPct": 23,
    "learningWeeks": 0.5
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 0.86,
    "demandPct": 21,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.83,
    "demandPct": 17,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "marketing-manager",
  "title": "Marketing Manager",
  "titleAr": "مدير تسويق",
  "category": "Marketing",
  "categoryAr": "التسويق والإعلام",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 350,
  "experiencePostings": 234,
  "coreSkills": [
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 61,
    "learningWeeks": 1
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 4,
    "weight": 1.22,
    "demandPct": 54,
    "learningWeeks": 1
   },
   {
    "name": "Social Media",
    "nameAr": "وسائل التواصل الاجتماعي",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 41,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 41,
    "learningWeeks": 1
   },
   {
    "name": "Digital Marketing",
    "nameAr": "التسويق الرقمي",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 38,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "marketing-specialist",
  "title": "Marketing Specialist",
  "titleAr": "أخصائي تسويق",
  "category": "Marketing",
  "categoryAr": "التسويق والإعلام",
  "requiredExperience": 2.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 371,
  "experiencePostings": 181,
  "coreSkills": [
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 57,
    "learningWeeks": 1
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 4,
    "weight": 1.2,
    "demandPct": 48,
    "learningWeeks": 1
   },
   {
    "name": "Social Media",
    "nameAr": "وسائل التواصل الاجتماعي",
    "requiredLevel": 4,
    "weight": 1.14,
    "demandPct": 42,
    "learningWeeks": 0.5
   },
   {
    "name": "Digital Marketing",
    "nameAr": "التسويق الرقمي",
    "requiredLevel": 4,
    "weight": 1.12,
    "demandPct": 40,
    "learningWeeks": 1
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 3,
    "weight": 1.06,
    "demandPct": 35,
    "learningWeeks": 1.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 31,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "social-media",
  "title": "Social Media Specialist",
  "titleAr": "أخصائي تواصل اجتماعي",
  "category": "Marketing",
  "categoryAr": "التسويق والإعلام",
  "requiredExperience": 3.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 135,
  "experiencePostings": 68,
  "coreSkills": [
   {
    "name": "Social Media",
    "nameAr": "وسائل التواصل الاجتماعي",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 99,
    "learningWeeks": 0.5
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 65,
    "learningWeeks": 1
   },
   {
    "name": "Content Writing",
    "nameAr": "كتابة المحتوى",
    "requiredLevel": 4,
    "weight": 1.07,
    "demandPct": 60,
    "learningWeeks": 1
   },
   {
    "name": "Digital Marketing",
    "nameAr": "التسويق الرقمي",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 28,
    "learningWeeks": 1
   },
   {
    "name": "Calendar & Travel",
    "nameAr": "تنسيق المواعيد والسفر",
    "requiredLevel": 3,
    "weight": 0.86,
    "demandPct": 26,
    "learningWeeks": 0.5
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 3,
    "weight": 0.83,
    "demandPct": 21,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "content-writer",
  "title": "Content Writer / Editor",
  "titleAr": "كاتب ومحرر محتوى",
  "category": "Marketing",
  "categoryAr": "التسويق والإعلام",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 345,
  "experiencePostings": 178,
  "coreSkills": [
   {
    "name": "Content Writing",
    "nameAr": "كتابة المحتوى",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 68,
    "learningWeeks": 1
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 4,
    "weight": 1.11,
    "demandPct": 46,
    "learningWeeks": 1.5
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 37,
    "learningWeeks": 1
   },
   {
    "name": "Social Media",
    "nameAr": "وسائل التواصل الاجتماعي",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 21,
    "learningWeeks": 0.5
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 3,
    "weight": 0.88,
    "demandPct": 21,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 19,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "sales-representative",
  "title": "Sales Representative",
  "titleAr": "مندوب مبيعات",
  "category": "Sales & Service",
  "categoryAr": "المبيعات وخدمة العملاء",
  "requiredExperience": 2.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 2679,
  "experiencePostings": 736,
  "coreSkills": [
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 98,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 65,
    "learningWeeks": 0.5
   },
   {
    "name": "Merchandising",
    "nameAr": "عرض المنتجات",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 33,
    "learningWeeks": 0.5
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 3,
    "weight": 0.85,
    "demandPct": 25,
    "learningWeeks": 1
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 3,
    "weight": 0.85,
    "demandPct": 24,
    "learningWeeks": 0.5
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 3,
    "weight": 0.82,
    "demandPct": 19,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "account-manager",
  "title": "Account Manager",
  "titleAr": "مدير حسابات العملاء",
  "category": "Sales & Service",
  "categoryAr": "المبيعات وخدمة العملاء",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 1606,
  "experiencePostings": 819,
  "coreSkills": [
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 82,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 39,
    "learningWeeks": 0.5
   },
   {
    "name": "Negotiation",
    "nameAr": "التفاوض",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "CRM Software",
    "nameAr": "أنظمة إدارة العملاء",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 31,
    "learningWeeks": 0.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 29,
    "learningWeeks": 0.5
   },
   {
    "name": "Lead Generation",
    "nameAr": "توليد العملاء المحتملين",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 27,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "customer-service",
  "title": "Customer Service Representative",
  "titleAr": "ممثل خدمة عملاء",
  "category": "Sales & Service",
  "categoryAr": "المبيعات وخدمة العملاء",
  "requiredExperience": 1.5,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 1134,
  "experiencePostings": 280,
  "coreSkills": [
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 93,
    "learningWeeks": 0.5
   },
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "Front Desk",
    "nameAr": "الاستقبال والهاتف",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 31,
    "learningWeeks": 0.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 27,
    "learningWeeks": 0.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 3,
    "weight": 0.8,
    "demandPct": 15,
    "learningWeeks": 0.5
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 3,
    "weight": 0.8,
    "demandPct": 15,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "business-development",
  "title": "Business Development Manager",
  "titleAr": "مدير تطوير أعمال",
  "category": "Sales & Service",
  "categoryAr": "المبيعات وخدمة العملاء",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 717,
  "experiencePostings": 356,
  "coreSkills": [
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 83,
    "learningWeeks": 1
   },
   {
    "name": "CRM Software",
    "nameAr": "أنظمة إدارة العملاء",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 38,
    "learningWeeks": 0.5
   },
   {
    "name": "Lead Generation",
    "nameAr": "توليد العملاء المحتملين",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Negotiation",
    "nameAr": "التفاوض",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 32,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "hr-specialist",
  "title": "HR Specialist",
  "titleAr": "أخصائي موارد بشرية",
  "category": "HR",
  "categoryAr": "الموارد البشرية",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 1079,
  "experiencePostings": 558,
  "coreSkills": [
   {
    "name": "Recruiting",
    "nameAr": "التوظيف",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 57,
    "learningWeeks": 1
   },
   {
    "name": "Employee Relations",
    "nameAr": "علاقات الموظفين",
    "requiredLevel": 4,
    "weight": 1.13,
    "demandPct": 41,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.1,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "HR Systems",
    "nameAr": "أنظمة الموارد البشرية",
    "requiredLevel": 3,
    "weight": 1.08,
    "demandPct": 36,
    "learningWeeks": 0.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 1.08,
    "demandPct": 36,
    "learningWeeks": 0.5
   },
   {
    "name": "Labor Law",
    "nameAr": "أنظمة العمل",
    "requiredLevel": 3,
    "weight": 1.05,
    "demandPct": 33,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "recruiter",
  "title": "Recruiter",
  "titleAr": "أخصائي توظيف",
  "category": "HR",
  "categoryAr": "الموارد البشرية",
  "requiredExperience": 2.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 362,
  "experiencePostings": 169,
  "coreSkills": [
   {
    "name": "Recruiting",
    "nameAr": "التوظيف",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 98,
    "learningWeeks": 1
   },
   {
    "name": "HR Systems",
    "nameAr": "أنظمة الموارد البشرية",
    "requiredLevel": 4,
    "weight": 0.99,
    "demandPct": 47,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 31,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 28,
    "learningWeeks": 0.5
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 27,
    "learningWeeks": 1
   },
   {
    "name": "Social Media",
    "nameAr": "وسائل التواصل الاجتماعي",
    "requiredLevel": 3,
    "weight": 0.86,
    "demandPct": 27,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "project-manager",
  "title": "Project Manager",
  "titleAr": "مدير مشاريع",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 1819,
  "experiencePostings": 1028,
  "coreSkills": [
   {
    "name": "Project Management",
    "nameAr": "إدارة المشاريع",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 74,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 4,
    "weight": 1.2,
    "demandPct": 62,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.08,
    "demandPct": 47,
    "learningWeeks": 1
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.06,
    "demandPct": 44,
    "learningWeeks": 1
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 33,
    "learningWeeks": 0.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 30,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "business-analyst",
  "title": "Business Analyst",
  "titleAr": "محلل أعمال",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 557,
  "experiencePostings": 291,
  "coreSkills": [
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 50,
    "learningWeeks": 1
   },
   {
    "name": "Requirements Analysis",
    "nameAr": "تحليل المتطلبات",
    "requiredLevel": 4,
    "weight": 1.28,
    "demandPct": 48,
    "learningWeeks": 1
   },
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 3,
    "weight": 1.13,
    "demandPct": 36,
    "learningWeeks": 0.5
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 28,
    "learningWeeks": 1
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 26,
    "learningWeeks": 0.5
   },
   {
    "name": "Project Management",
    "nameAr": "إدارة المشاريع",
    "requiredLevel": 3,
    "weight": 1.0,
    "demandPct": 25,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "operations-manager",
  "title": "Operations Manager",
  "titleAr": "مدير عمليات",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 427,
  "experiencePostings": 238,
  "coreSkills": [
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 62,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 4,
    "weight": 1.13,
    "demandPct": 45,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 1.05,
    "demandPct": 36,
    "learningWeeks": 0.5
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 33,
    "learningWeeks": 0.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 32,
    "learningWeeks": 0.5
   },
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 30,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "supply-chain",
  "title": "Supply Chain Specialist",
  "titleAr": "أخصائي سلاسل إمداد",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 966,
  "experiencePostings": 522,
  "coreSkills": [
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 61,
    "learningWeeks": 0.5
   },
   {
    "name": "Procurement",
    "nameAr": "المشتريات",
    "requiredLevel": 4,
    "weight": 1.23,
    "demandPct": 54,
    "learningWeeks": 1
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 40,
    "learningWeeks": 0.5
   },
   {
    "name": "Negotiation",
    "nameAr": "التفاوض",
    "requiredLevel": 3,
    "weight": 1.08,
    "demandPct": 39,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.06,
    "demandPct": 36,
    "learningWeeks": 1
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 34,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "warehouse",
  "title": "Warehouse Associate",
  "titleAr": "موظف مستودع",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 2.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 1034,
  "experiencePostings": 190,
  "coreSkills": [
   {
    "name": "Forklift Operation",
    "nameAr": "تشغيل الرافعة الشوكية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 50,
    "learningWeeks": 0.5
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 4,
    "weight": 1.22,
    "demandPct": 44,
    "learningWeeks": 0.5
   },
   {
    "name": "Shipping & Receiving",
    "nameAr": "الشحن والاستلام",
    "requiredLevel": 4,
    "weight": 1.22,
    "demandPct": 43,
    "learningWeeks": 0.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 3,
    "weight": 1.16,
    "demandPct": 38,
    "learningWeeks": 0.5
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 27,
    "learningWeeks": 0.5
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 21,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "truck-driver",
  "title": "Driver",
  "titleAr": "سائق",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": true,
  "postings": 1002,
  "experiencePostings": 187,
  "coreSkills": [
   {
    "name": "Driving License",
    "nameAr": "رخصة القيادة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 88,
    "learningWeeks": 0.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 4,
    "weight": 1.0,
    "demandPct": 44,
    "learningWeeks": 0.5
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 0.98,
    "demandPct": 42,
    "learningWeeks": 0.5
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 4,
    "weight": 0.98,
    "demandPct": 41,
    "learningWeeks": 0.5
   },
   {
    "name": "Forklift Operation",
    "nameAr": "تشغيل الرافعة الشوكية",
    "requiredLevel": 3,
    "weight": 0.85,
    "demandPct": 21,
    "learningWeeks": 0.5
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 3,
    "weight": 0.83,
    "demandPct": 19,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "teacher",
  "title": "Teacher",
  "titleAr": "معلم",
  "category": "Education",
  "categoryAr": "التعليم",
  "requiredExperience": 1.0,
  "minDegree": "bachelor",
  "licensed": true,
  "postings": 655,
  "experiencePostings": 101,
  "coreSkills": [
   {
    "name": "Classroom Management",
    "nameAr": "إدارة الصف",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 70,
    "learningWeeks": 1
   },
   {
    "name": "Lesson Planning",
    "nameAr": "تخطيط الدروس",
    "requiredLevel": 4,
    "weight": 1.29,
    "demandPct": 68,
    "learningWeeks": 1
   },
   {
    "name": "Student Assessment",
    "nameAr": "تقييم الطلاب",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 0.84,
    "demandPct": 16,
    "learningWeeks": 1
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 11,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "lecturer",
  "title": "University Lecturer",
  "titleAr": "محاضر جامعي",
  "category": "Education",
  "categoryAr": "التعليم",
  "requiredExperience": 2.0,
  "minDegree": "phd",
  "licensed": false,
  "postings": 101,
  "experiencePostings": 15,
  "coreSkills": [
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 64,
    "learningWeeks": 1.5
   },
   {
    "name": "Lesson Planning",
    "nameAr": "تخطيط الدروس",
    "requiredLevel": 4,
    "weight": 1.27,
    "demandPct": 61,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 35,
    "learningWeeks": 1
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 27,
    "learningWeeks": 1
   },
   {
    "name": "Classroom Management",
    "nameAr": "إدارة الصف",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 25,
    "learningWeeks": 1
   },
   {
    "name": "Student Assessment",
    "nameAr": "تقييم الطلاب",
    "requiredLevel": 3,
    "weight": 0.84,
    "demandPct": 15,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "trainer",
  "title": "Training Specialist",
  "titleAr": "أخصائي تدريب",
  "category": "Education",
  "categoryAr": "التعليم",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 178,
  "experiencePostings": 101,
  "coreSkills": [
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 70,
    "learningWeeks": 1
   },
   {
    "name": "E-learning Tools",
    "nameAr": "أدوات التعليم الإلكتروني",
    "requiredLevel": 4,
    "weight": 1.15,
    "demandPct": 52,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 46,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 38,
    "learningWeeks": 0.5
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Lesson Planning",
    "nameAr": "تخطيط الدروس",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 29,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "lawyer",
  "title": "Lawyer",
  "titleAr": "محامٍ",
  "category": "Legal & Admin",
  "categoryAr": "القانون والإدارة",
  "requiredExperience": 3.0,
  "minDegree": "any",
  "licensed": true,
  "postings": 885,
  "experiencePostings": 488,
  "coreSkills": [
   {
    "name": "Litigation",
    "nameAr": "التقاضي",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 65,
    "learningWeeks": 1.5
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 4,
    "weight": 1.08,
    "demandPct": 41,
    "learningWeeks": 1.5
   },
   {
    "name": "Legal Drafting",
    "nameAr": "الصياغة القانونية",
    "requiredLevel": 3,
    "weight": 1.06,
    "demandPct": 39,
    "learningWeeks": 1.5
   },
   {
    "name": "Negotiation",
    "nameAr": "التفاوض",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 35,
    "learningWeeks": 1
   },
   {
    "name": "Legal Research",
    "nameAr": "البحث القانوني",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 24,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.84,
    "demandPct": 15,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "paralegal",
  "title": "Paralegal",
  "titleAr": "مساعد قانوني",
  "category": "Legal & Admin",
  "categoryAr": "القانون والإدارة",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 405,
  "experiencePostings": 227,
  "coreSkills": [
   {
    "name": "Legal Drafting",
    "nameAr": "الصياغة القانونية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 60,
    "learningWeeks": 1.5
   },
   {
    "name": "Litigation",
    "nameAr": "التقاضي",
    "requiredLevel": 4,
    "weight": 1.28,
    "demandPct": 58,
    "learningWeeks": 1.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 4,
    "weight": 1.17,
    "demandPct": 47,
    "learningWeeks": 0.5
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 4,
    "weight": 1.12,
    "demandPct": 42,
    "learningWeeks": 1.5
   },
   {
    "name": "Calendar & Travel",
    "nameAr": "تنسيق المواعيد والسفر",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 34,
    "learningWeeks": 0.5
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 29,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "executive-assistant",
  "title": "Executive Assistant",
  "titleAr": "مساعد تنفيذي",
  "category": "Legal & Admin",
  "categoryAr": "القانون والإدارة",
  "requiredExperience": 4.5,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 348,
  "experiencePostings": 188,
  "coreSkills": [
   {
    "name": "Calendar & Travel",
    "nameAr": "تنسيق المواعيد والسفر",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 81,
    "learningWeeks": 0.5
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 4,
    "weight": 1.21,
    "demandPct": 70,
    "learningWeeks": 0.5
   },
   {
    "name": "Scheduling",
    "nameAr": "الجدولة",
    "requiredLevel": 4,
    "weight": 1.05,
    "demandPct": 48,
    "learningWeeks": 0.5
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 38,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 37,
    "learningWeeks": 1
   },
   {
    "name": "Research",
    "nameAr": "البحث",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 25,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "administrative-assistant",
  "title": "Administrative Assistant",
  "titleAr": "مساعد إداري",
  "category": "Legal & Admin",
  "categoryAr": "القانون والإدارة",
  "requiredExperience": 2.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 1210,
  "experiencePostings": 373,
  "coreSkills": [
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 59,
    "learningWeeks": 0.5
   },
   {
    "name": "Front Desk",
    "nameAr": "الاستقبال والهاتف",
    "requiredLevel": 4,
    "weight": 1.19,
    "demandPct": 48,
    "learningWeeks": 0.5
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.11,
    "demandPct": 40,
    "learningWeeks": 0.5
   },
   {
    "name": "Excel",
    "nameAr": "إكسل",
    "requiredLevel": 3,
    "weight": 1.0,
    "demandPct": 29,
    "learningWeeks": 0.5
   },
   {
    "name": "Scheduling",
    "nameAr": "الجدولة",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 29,
    "learningWeeks": 0.5
   },
   {
    "name": "Calendar & Travel",
    "nameAr": "تنسيق المواعيد والسفر",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 26,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "restaurant-manager",
  "title": "Restaurant Manager",
  "titleAr": "مدير مطعم",
  "category": "Hospitality & Retail",
  "categoryAr": "الضيافة والتجزئة",
  "requiredExperience": 2.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 134,
  "experiencePostings": 74,
  "coreSkills": [
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 49,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.24,
    "demandPct": 43,
    "learningWeeks": 0.5
   },
   {
    "name": "Food Safety",
    "nameAr": "سلامة الغذاء",
    "requiredLevel": 3,
    "weight": 1.16,
    "demandPct": 37,
    "learningWeeks": 0.5
   },
   {
    "name": "Cash Handling",
    "nameAr": "التعامل النقدي",
    "requiredLevel": 3,
    "weight": 1.11,
    "demandPct": 33,
    "learningWeeks": 0.5
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 1.1,
    "demandPct": 32,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 3,
    "weight": 1.06,
    "demandPct": 29,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "chef",
  "title": "Chef / Cook",
  "titleAr": "طاهٍ",
  "category": "Hospitality & Retail",
  "categoryAr": "الضيافة والتجزئة",
  "requiredExperience": 2.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 480,
  "experiencePostings": 144,
  "coreSkills": [
   {
    "name": "Food Preparation",
    "nameAr": "تحضير الطعام",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 92,
    "learningWeeks": 1
   },
   {
    "name": "Food Safety",
    "nameAr": "سلامة الغذاء",
    "requiredLevel": 4,
    "weight": 1.16,
    "demandPct": 71,
    "learningWeeks": 0.5
   },
   {
    "name": "Menu & Cost Control",
    "nameAr": "قائمة الطعام والتكلفة",
    "requiredLevel": 4,
    "weight": 1.08,
    "demandPct": 57,
    "learningWeeks": 1
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 4,
    "weight": 0.96,
    "demandPct": 40,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 36,
    "learningWeeks": 1
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 29,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "store-manager",
  "title": "Store Manager",
  "titleAr": "مدير متجر",
  "category": "Hospitality & Retail",
  "categoryAr": "الضيافة والتجزئة",
  "requiredExperience": 2.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 692,
  "experiencePostings": 309,
  "coreSkills": [
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 91,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.27,
    "demandPct": 86,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 73,
    "learningWeeks": 1
   },
   {
    "name": "Merchandising",
    "nameAr": "عرض المنتجات",
    "requiredLevel": 4,
    "weight": 1.11,
    "demandPct": 62,
    "learningWeeks": 0.5
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 4,
    "weight": 1.04,
    "demandPct": 52,
    "learningWeeks": 1
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 4,
    "weight": 1.03,
    "demandPct": 49,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "electrician",
  "title": "Electrician",
  "titleAr": "فني كهرباء",
  "category": "Trades",
  "categoryAr": "المهن الفنية",
  "requiredExperience": 3.0,
  "minDegree": "high-school",
  "licensed": true,
  "postings": 145,
  "experiencePostings": 53,
  "coreSkills": [
   {
    "name": "Electrical Systems",
    "nameAr": "الأنظمة الكهربائية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 72,
    "learningWeeks": 1.5
   },
   {
    "name": "Troubleshooting",
    "nameAr": "تشخيص الأعطال",
    "requiredLevel": 4,
    "weight": 1.16,
    "demandPct": 55,
    "learningWeeks": 1
   },
   {
    "name": "Technical Drawings",
    "nameAr": "قراءة المخططات",
    "requiredLevel": 4,
    "weight": 1.08,
    "demandPct": 46,
    "learningWeeks": 1
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 39,
    "learningWeeks": 0.5
   },
   {
    "name": "Hand & Power Tools",
    "nameAr": "العدد اليدوية والكهربائية",
    "requiredLevel": 3,
    "weight": 0.95,
    "demandPct": 30,
    "learningWeeks": 0.5
   },
   {
    "name": "Driving License",
    "nameAr": "رخصة القيادة",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 28,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "maintenance-technician",
  "title": "Maintenance Technician",
  "titleAr": "فني صيانة",
  "category": "Trades",
  "categoryAr": "المهن الفنية",
  "requiredExperience": 2.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 627,
  "experiencePostings": 267,
  "coreSkills": [
   {
    "name": "Preventive Maintenance",
    "nameAr": "الصيانة الوقائية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 63,
    "learningWeeks": 1
   },
   {
    "name": "Troubleshooting",
    "nameAr": "تشخيص الأعطال",
    "requiredLevel": 4,
    "weight": 1.25,
    "demandPct": 58,
    "learningWeeks": 1
   },
   {
    "name": "Mechanical Systems",
    "nameAr": "الأنظمة الميكانيكية",
    "requiredLevel": 4,
    "weight": 1.11,
    "demandPct": 43,
    "learningWeeks": 1.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 43,
    "learningWeeks": 0.5
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 3,
    "weight": 1.06,
    "demandPct": 38,
    "learningWeeks": 0.5
   },
   {
    "name": "Plumbing",
    "nameAr": "السباكة",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 35,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "hvac",
  "title": "HVAC Technician",
  "titleAr": "فني تكييف وتبريد",
  "category": "Trades",
  "categoryAr": "المهن الفنية",
  "requiredExperience": 3.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 154,
  "experiencePostings": 75,
  "coreSkills": [
   {
    "name": "HVAC Systems",
    "nameAr": "أنظمة التكييف",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 98,
    "learningWeeks": 1.5
   },
   {
    "name": "Troubleshooting",
    "nameAr": "تشخيص الأعطال",
    "requiredLevel": 4,
    "weight": 1.03,
    "demandPct": 53,
    "learningWeeks": 1
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 4,
    "weight": 0.97,
    "demandPct": 44,
    "learningWeeks": 0.5
   },
   {
    "name": "Driving License",
    "nameAr": "رخصة القيادة",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 38,
    "learningWeeks": 0.5
   },
   {
    "name": "Preventive Maintenance",
    "nameAr": "الصيانة الوقائية",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 32,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 31,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "mechanic",
  "title": "Mechanic",
  "titleAr": "ميكانيكي",
  "category": "Trades",
  "categoryAr": "المهن الفنية",
  "requiredExperience": 2.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 435,
  "experiencePostings": 201,
  "coreSkills": [
   {
    "name": "Driving License",
    "nameAr": "رخصة القيادة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 60,
    "learningWeeks": 0.5
   },
   {
    "name": "Preventive Maintenance",
    "nameAr": "الصيانة الوقائية",
    "requiredLevel": 4,
    "weight": 1.14,
    "demandPct": 44,
    "learningWeeks": 1
   },
   {
    "name": "Mechanical Systems",
    "nameAr": "الأنظمة الميكانيكية",
    "requiredLevel": 4,
    "weight": 1.14,
    "demandPct": 44,
    "learningWeeks": 1.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 4,
    "weight": 1.11,
    "demandPct": 41,
    "learningWeeks": 0.5
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 37,
    "learningWeeks": 0.5
   },
   {
    "name": "Troubleshooting",
    "nameAr": "تشخيص الأعطال",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 37,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "machinist",
  "title": "Machinist / Welder",
  "titleAr": "فني تشغيل معادن ولحام",
  "category": "Trades",
  "categoryAr": "المهن الفنية",
  "requiredExperience": 2.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 290,
  "experiencePostings": 120,
  "coreSkills": [
   {
    "name": "CNC & Machining",
    "nameAr": "تشغيل آلات CNC",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 64,
    "learningWeeks": 1.5
   },
   {
    "name": "Technical Drawings",
    "nameAr": "قراءة المخططات",
    "requiredLevel": 4,
    "weight": 1.22,
    "demandPct": 56,
    "learningWeeks": 1
   },
   {
    "name": "Welding",
    "nameAr": "اللحام",
    "requiredLevel": 3,
    "weight": 1.03,
    "demandPct": 36,
    "learningWeeks": 1.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 34,
    "learningWeeks": 0.5
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 34,
    "learningWeeks": 0.5
   },
   {
    "name": "Precision Measurement",
    "nameAr": "القياس الدقيق",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 33,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "software-engineer",
  "title": "Software Engineer",
  "titleAr": "مهندس برمجيات",
  "category": "Software",
  "categoryAr": "البرمجيات",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 1060,
  "experiencePostings": 695,
  "coreSkills": [
   {
    "name": "Agile & Scrum",
    "nameAr": "أجايل وسكرم",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 41,
    "learningWeeks": 0.5
   },
   {
    "name": "Java",
    "nameAr": "جافا",
    "requiredLevel": 3,
    "weight": 1.27,
    "demandPct": 38,
    "learningWeeks": 2
   },
   {
    "name": "REST APIs",
    "nameAr": "واجهات REST البرمجية",
    "requiredLevel": 3,
    "weight": 1.25,
    "demandPct": 37,
    "learningWeeks": 1
   },
   {
    "name": "Python",
    "nameAr": "بايثون",
    "requiredLevel": 3,
    "weight": 1.2,
    "demandPct": 34,
    "learningWeeks": 1.5
   },
   {
    "name": "JavaScript",
    "nameAr": "جافاسكربت",
    "requiredLevel": 3,
    "weight": 1.15,
    "demandPct": 30,
    "learningWeeks": 1.5
   },
   {
    "name": "SQL",
    "nameAr": "لغة SQL",
    "requiredLevel": 3,
    "weight": 1.13,
    "demandPct": 29,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "network-engineer",
  "title": "Network Engineer",
  "titleAr": "مهندس شبكات",
  "category": "Cloud & Security",
  "categoryAr": "السحابة والأمن",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 306,
  "experiencePostings": 156,
  "coreSkills": [
   {
    "name": "Networking",
    "nameAr": "الشبكات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 82,
    "learningWeeks": 1.5
   },
   {
    "name": "Network Security",
    "nameAr": "أمن الشبكات",
    "requiredLevel": 4,
    "weight": 1.15,
    "demandPct": 62,
    "learningWeeks": 1.5
   },
   {
    "name": "Hardware Support",
    "nameAr": "دعم الأجهزة",
    "requiredLevel": 4,
    "weight": 1.01,
    "demandPct": 42,
    "learningWeeks": 1
   },
   {
    "name": "Virtualization",
    "nameAr": "الأجهزة الافتراضية",
    "requiredLevel": 3,
    "weight": 0.84,
    "demandPct": 19,
    "learningWeeks": 1.5
   },
   {
    "name": "Azure",
    "nameAr": "مايكروسوفت أزور",
    "requiredLevel": 3,
    "weight": 0.84,
    "demandPct": 19,
    "learningWeeks": 1.5
   },
   {
    "name": "Ticketing Systems",
    "nameAr": "أنظمة التذاكر",
    "requiredLevel": 3,
    "weight": 0.83,
    "demandPct": 18,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "systems-administrator",
  "title": "Systems Administrator",
  "titleAr": "مدير أنظمة",
  "category": "Cloud & Security",
  "categoryAr": "السحابة والأمن",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 266,
  "experiencePostings": 164,
  "coreSkills": [
   {
    "name": "Windows & Microsoft 365",
    "nameAr": "ويندوز ومايكروسوفت 365",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 51,
    "learningWeeks": 0.5
   },
   {
    "name": "Hardware Support",
    "nameAr": "دعم الأجهزة",
    "requiredLevel": 4,
    "weight": 1.29,
    "demandPct": 50,
    "learningWeeks": 1
   },
   {
    "name": "Linux",
    "nameAr": "لينكس",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 41,
    "learningWeeks": 1
   },
   {
    "name": "Virtualization",
    "nameAr": "الأجهزة الافتراضية",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 41,
    "learningWeeks": 1.5
   },
   {
    "name": "Backup & Recovery",
    "nameAr": "النسخ الاحتياطي والاستعادة",
    "requiredLevel": 4,
    "weight": 1.17,
    "demandPct": 40,
    "learningWeeks": 1
   },
   {
    "name": "Networking",
    "nameAr": "الشبكات",
    "requiredLevel": 3,
    "weight": 1.14,
    "demandPct": 37,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "database-administrator",
  "title": "Database Administrator",
  "titleAr": "مدير قواعد بيانات",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 5.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 250,
  "experiencePostings": 133,
  "coreSkills": [
   {
    "name": "SQL",
    "nameAr": "لغة SQL",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 66,
    "learningWeeks": 1
   },
   {
    "name": "Performance Tuning",
    "nameAr": "تحسين أداء قواعد البيانات",
    "requiredLevel": 4,
    "weight": 1.2,
    "demandPct": 55,
    "learningWeeks": 1.5
   },
   {
    "name": "Backup & Recovery",
    "nameAr": "النسخ الاحتياطي والاستعادة",
    "requiredLevel": 4,
    "weight": 1.14,
    "demandPct": 48,
    "learningWeeks": 1
   },
   {
    "name": "AWS",
    "nameAr": "خدمات أمازون السحابية",
    "requiredLevel": 3,
    "weight": 0.88,
    "demandPct": 20,
    "learningWeeks": 1.5
   },
   {
    "name": "Data Modeling",
    "nameAr": "نمذجة البيانات",
    "requiredLevel": 3,
    "weight": 0.88,
    "demandPct": 19,
    "learningWeeks": 1.5
   },
   {
    "name": "Azure",
    "nameAr": "مايكروسوفت أزور",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 19,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "it-support",
  "title": "IT Support Specialist",
  "titleAr": "أخصائي دعم تقني",
  "category": "Cloud & Security",
  "categoryAr": "السحابة والأمن",
  "requiredExperience": 2.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 550,
  "experiencePostings": 247,
  "coreSkills": [
   {
    "name": "Hardware Support",
    "nameAr": "دعم الأجهزة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 69,
    "learningWeeks": 1
   },
   {
    "name": "Ticketing Systems",
    "nameAr": "أنظمة التذاكر",
    "requiredLevel": 4,
    "weight": 1.17,
    "demandPct": 54,
    "learningWeeks": 0.5
   },
   {
    "name": "Windows & Microsoft 365",
    "nameAr": "ويندوز ومايكروسوفت 365",
    "requiredLevel": 4,
    "weight": 1.15,
    "demandPct": 52,
    "learningWeeks": 0.5
   },
   {
    "name": "Active Directory",
    "nameAr": "إدارة حسابات المستخدمين",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 27,
    "learningWeeks": 0.5
   },
   {
    "name": "Networking",
    "nameAr": "الشبكات",
    "requiredLevel": 3,
    "weight": 0.88,
    "demandPct": 21,
    "learningWeeks": 1.5
   },
   {
    "name": "Swift / iOS",
    "nameAr": "سويفت و iOS",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 11,
    "learningWeeks": 2
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "nursing-assistant",
  "title": "Nursing Assistant",
  "titleAr": "مساعد تمريض",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 1087,
  "experiencePostings": 91,
  "coreSkills": [
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 80,
    "learningWeeks": 1.5
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 39,
    "learningWeeks": 0.5
   },
   {
    "name": "Dental Care",
    "nameAr": "العناية بالأسنان",
    "requiredLevel": 3,
    "weight": 0.93,
    "demandPct": 31,
    "learningWeeks": 1
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 3,
    "weight": 0.84,
    "demandPct": 18,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 0.82,
    "demandPct": 15,
    "learningWeeks": 1
   },
   {
    "name": "Treatment Planning",
    "nameAr": "خطط العلاج",
    "requiredLevel": 3,
    "weight": 0.8,
    "demandPct": 13,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "practical-nurse",
  "title": "Licensed Practical Nurse",
  "titleAr": "ممرض عملي",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 954,
  "experiencePostings": 105,
  "coreSkills": [
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 72,
    "learningWeeks": 0.5
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 4,
    "weight": 1.04,
    "demandPct": 41,
    "learningWeeks": 1.5
   },
   {
    "name": "Medication Management",
    "nameAr": "إدارة الأدوية",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 32,
    "learningWeeks": 1
   },
   {
    "name": "Treatment Planning",
    "nameAr": "خطط العلاج",
    "requiredLevel": 3,
    "weight": 0.92,
    "demandPct": 26,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.82,
    "demandPct": 14,
    "learningWeeks": 0.5
   },
   {
    "name": "Diagnosis",
    "nameAr": "التشخيص",
    "requiredLevel": 3,
    "weight": 0.81,
    "demandPct": 14,
    "learningWeeks": 2
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "nurse-practitioner",
  "title": "Nurse Practitioner / Physician Assistant",
  "titleAr": "ممرض ممارس / مساعد طبيب",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 2.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 414,
  "experiencePostings": 93,
  "coreSkills": [
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 50,
    "learningWeeks": 1.5
   },
   {
    "name": "Diagnosis",
    "nameAr": "التشخيص",
    "requiredLevel": 4,
    "weight": 1.27,
    "demandPct": 48,
    "learningWeeks": 2
   },
   {
    "name": "Medication Management",
    "nameAr": "إدارة الأدوية",
    "requiredLevel": 4,
    "weight": 1.26,
    "demandPct": 47,
    "learningWeeks": 1
   },
   {
    "name": "Medical Records",
    "nameAr": "السجلات الطبية",
    "requiredLevel": 3,
    "weight": 1.13,
    "demandPct": 36,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.08,
    "demandPct": 32,
    "learningWeeks": 1
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 31,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "dental-assistant",
  "title": "Dental Assistant / Hygienist",
  "titleAr": "مساعد طبيب أسنان",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 224,
  "experiencePostings": 21,
  "coreSkills": [
   {
    "name": "Dental Care",
    "nameAr": "العناية بالأسنان",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 88,
    "learningWeeks": 1
   },
   {
    "name": "Medical Imaging",
    "nameAr": "التصوير الطبي",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 70,
    "learningWeeks": 1.5
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 4,
    "weight": 1.01,
    "demandPct": 45,
    "learningWeeks": 1.5
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 39,
    "learningWeeks": 0.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 28,
    "learningWeeks": 0.5
   },
   {
    "name": "Scheduling",
    "nameAr": "الجدولة",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 14,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "occupational-therapist",
  "title": "Occupational / Speech Therapist",
  "titleAr": "أخصائي علاج وظيفي أو نطق",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 390,
  "experiencePostings": 68,
  "coreSkills": [
   {
    "name": "Treatment Planning",
    "nameAr": "خطط العلاج",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 57,
    "learningWeeks": 1
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 4,
    "weight": 1.23,
    "demandPct": 50,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 29,
    "learningWeeks": 1
   },
   {
    "name": "Diagnosis",
    "nameAr": "التشخيص",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 27,
    "learningWeeks": 2
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 27,
    "learningWeeks": 1.5
   },
   {
    "name": "Clinical Assessment",
    "nameAr": "التقييم السريري",
    "requiredLevel": 3,
    "weight": 0.96,
    "demandPct": 25,
    "learningWeeks": 1.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "radiology",
  "title": "Radiology Technologist",
  "titleAr": "فني أشعة",
  "category": "Healthcare",
  "categoryAr": "الرعاية الصحية",
  "requiredExperience": 1.0,
  "minDegree": "any",
  "licensed": false,
  "postings": 616,
  "experiencePostings": 159,
  "coreSkills": [
   {
    "name": "Medical Imaging",
    "nameAr": "التصوير الطبي",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 85,
    "learningWeeks": 1.5
   },
   {
    "name": "Diagnosis",
    "nameAr": "التشخيص",
    "requiredLevel": 4,
    "weight": 1.1,
    "demandPct": 56,
    "learningWeeks": 2
   },
   {
    "name": "Patient Care",
    "nameAr": "رعاية المرضى",
    "requiredLevel": 4,
    "weight": 1.05,
    "demandPct": 49,
    "learningWeeks": 1.5
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 4,
    "weight": 1.01,
    "demandPct": 44,
    "learningWeeks": 0.5
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.81,
    "demandPct": 16,
    "learningWeeks": 0.5
   },
   {
    "name": "Quality Control",
    "nameAr": "ضبط الجودة",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 13,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "accounting-manager",
  "title": "Accounting Manager / Controller",
  "titleAr": "مدير محاسبة",
  "category": "Finance",
  "categoryAr": "المالية والمحاسبة",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 797,
  "experiencePostings": 543,
  "coreSkills": [
   {
    "name": "Financial Reporting",
    "nameAr": "التقارير المالية",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 69,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 4,
    "weight": 1.24,
    "demandPct": 62,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.18,
    "demandPct": 55,
    "learningWeeks": 1
   },
   {
    "name": "Accounting Standards",
    "nameAr": "المعايير المحاسبية",
    "requiredLevel": 4,
    "weight": 1.15,
    "demandPct": 52,
    "learningWeeks": 1.5
   },
   {
    "name": "Internal Controls",
    "nameAr": "الرقابة الداخلية",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 39,
    "learningWeeks": 1
   },
   {
    "name": "Reconciliation",
    "nameAr": "التسويات المحاسبية",
    "requiredLevel": 3,
    "weight": 1.04,
    "demandPct": 39,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "sales-manager",
  "title": "Sales Manager",
  "titleAr": "مدير مبيعات",
  "category": "Sales & Service",
  "categoryAr": "المبيعات وخدمة العملاء",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 805,
  "experiencePostings": 400,
  "coreSkills": [
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 99,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 0.97,
    "demandPct": 44,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 40,
    "learningWeeks": 0.5
   },
   {
    "name": "Negotiation",
    "nameAr": "التفاوض",
    "requiredLevel": 3,
    "weight": 0.9,
    "demandPct": 33,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 32,
    "learningWeeks": 1
   },
   {
    "name": "CRM Software",
    "nameAr": "أنظمة إدارة العملاء",
    "requiredLevel": 3,
    "weight": 0.87,
    "demandPct": 27,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "customer-success",
  "title": "Customer Success Manager",
  "titleAr": "مدير نجاح العملاء",
  "category": "Sales & Service",
  "categoryAr": "المبيعات وخدمة العملاء",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 195,
  "experiencePostings": 98,
  "coreSkills": [
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 66,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.26,
    "demandPct": 62,
    "learningWeeks": 0.5
   },
   {
    "name": "CRM Software",
    "nameAr": "أنظمة إدارة العملاء",
    "requiredLevel": 3,
    "weight": 1.05,
    "demandPct": 39,
    "learningWeeks": 0.5
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 3,
    "weight": 1.02,
    "demandPct": 35,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "Project Management",
    "nameAr": "إدارة المشاريع",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 26,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "bank-teller",
  "title": "Bank Teller",
  "titleAr": "موظف خدمة مصرفية",
  "category": "Finance",
  "categoryAr": "المالية والمحاسبة",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 368,
  "experiencePostings": 133,
  "coreSkills": [
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 91,
    "learningWeeks": 0.5
   },
   {
    "name": "Cash Handling",
    "nameAr": "التعامل النقدي",
    "requiredLevel": 4,
    "weight": 1.13,
    "demandPct": 65,
    "learningWeeks": 0.5
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 0.97,
    "demandPct": 41,
    "learningWeeks": 1
   },
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 3,
    "weight": 0.91,
    "demandPct": 32,
    "learningWeeks": 1
   },
   {
    "name": "Negotiation",
    "nameAr": "التفاوض",
    "requiredLevel": 3,
    "weight": 0.89,
    "demandPct": 29,
    "learningWeeks": 1
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 0.83,
    "demandPct": 20,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "program-manager",
  "title": "Program Manager",
  "titleAr": "مدير برامج",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 579,
  "experiencePostings": 372,
  "coreSkills": [
   {
    "name": "Project Management",
    "nameAr": "إدارة المشاريع",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 55,
    "learningWeeks": 1
   },
   {
    "name": "Stakeholder Management",
    "nameAr": "إدارة أصحاب المصلحة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 55,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 55,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 3,
    "weight": 1.11,
    "demandPct": 38,
    "learningWeeks": 1
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 1.05,
    "demandPct": 32,
    "learningWeeks": 1
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 3,
    "weight": 0.99,
    "demandPct": 27,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "construction-manager",
  "title": "Construction Manager",
  "titleAr": "مدير إنشاءات",
  "category": "Engineering",
  "categoryAr": "الهندسة",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 665,
  "experiencePostings": 393,
  "coreSkills": [
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 46,
    "learningWeeks": 1
   },
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.22,
    "demandPct": 40,
    "learningWeeks": 1
   },
   {
    "name": "Vendor Management",
    "nameAr": "إدارة الموردين",
    "requiredLevel": 3,
    "weight": 1.21,
    "demandPct": 40,
    "learningWeeks": 0.5
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 3,
    "weight": 1.07,
    "demandPct": 29,
    "learningWeeks": 0.5
   },
   {
    "name": "Project Management",
    "nameAr": "إدارة المشاريع",
    "requiredLevel": 3,
    "weight": 1.06,
    "demandPct": 28,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 1.05,
    "demandPct": 27,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "production-supervisor",
  "title": "Production Supervisor",
  "titleAr": "مشرف إنتاج",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 340,
  "experiencePostings": 195,
  "coreSkills": [
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 71,
    "learningWeeks": 1
   },
   {
    "name": "Process Improvement",
    "nameAr": "تحسين العمليات",
    "requiredLevel": 4,
    "weight": 1.09,
    "demandPct": 47,
    "learningWeeks": 1
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 3,
    "weight": 1.01,
    "demandPct": 37,
    "learningWeeks": 0.5
   },
   {
    "name": "Quality Control",
    "nameAr": "ضبط الجودة",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 34,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 33,
    "learningWeeks": 1
   },
   {
    "name": "Microsoft Office",
    "nameAr": "برامج مايكروسوفت أوفيس",
    "requiredLevel": 3,
    "weight": 0.97,
    "demandPct": 32,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "security-guard",
  "title": "Security Officer",
  "titleAr": "حارس أمن",
  "category": "Operations",
  "categoryAr": "العمليات والإمداد",
  "requiredExperience": 2.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 242,
  "experiencePostings": 51,
  "coreSkills": [
   {
    "name": "Patrol & Surveillance",
    "nameAr": "الدوريات والمراقبة",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 70,
    "learningWeeks": 0.5
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.23,
    "demandPct": 62,
    "learningWeeks": 0.5
   },
   {
    "name": "Driving License",
    "nameAr": "رخصة القيادة",
    "requiredLevel": 4,
    "weight": 1.09,
    "demandPct": 45,
    "learningWeeks": 0.5
   },
   {
    "name": "CPR & Life Support",
    "nameAr": "الإنعاش ودعم الحياة",
    "requiredLevel": 3,
    "weight": 0.88,
    "demandPct": 21,
    "learningWeeks": 0.5
   },
   {
    "name": "Incident Reporting",
    "nameAr": "كتابة تقارير الحوادث",
    "requiredLevel": 3,
    "weight": 0.85,
    "demandPct": 18,
    "learningWeeks": 0.5
   },
   {
    "name": "Training Delivery",
    "nameAr": "تقديم التدريب",
    "requiredLevel": 3,
    "weight": 0.84,
    "demandPct": 17,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "general-manager",
  "title": "General Manager",
  "titleAr": "مدير عام",
  "category": "Hospitality & Retail",
  "categoryAr": "الضيافة والتجزئة",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "licensed": false,
  "postings": 328,
  "experiencePostings": 160,
  "coreSkills": [
   {
    "name": "Team Leadership",
    "nameAr": "قيادة الفريق",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 80,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.17,
    "demandPct": 62,
    "learningWeeks": 0.5
   },
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.16,
    "demandPct": 62,
    "learningWeeks": 1
   },
   {
    "name": "Budgeting & Forecasting",
    "nameAr": "الميزانيات والتوقعات",
    "requiredLevel": 4,
    "weight": 1.12,
    "demandPct": 56,
    "learningWeeks": 1
   },
   {
    "name": "Inventory Management",
    "nameAr": "إدارة المخزون",
    "requiredLevel": 3,
    "weight": 0.98,
    "demandPct": 37,
    "learningWeeks": 0.5
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 3,
    "weight": 0.94,
    "demandPct": 32,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "cashier",
  "title": "Cashier",
  "titleAr": "كاشير",
  "category": "Hospitality & Retail",
  "categoryAr": "الضيافة والتجزئة",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 189,
  "experiencePostings": 35,
  "coreSkills": [
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 80,
    "learningWeeks": 0.5
   },
   {
    "name": "Cash Handling",
    "nameAr": "التعامل النقدي",
    "requiredLevel": 4,
    "weight": 1.24,
    "demandPct": 72,
    "learningWeeks": 0.5
   },
   {
    "name": "Sales",
    "nameAr": "المبيعات",
    "requiredLevel": 4,
    "weight": 1.12,
    "demandPct": 56,
    "learningWeeks": 1
   },
   {
    "name": "Merchandising",
    "nameAr": "عرض المنتجات",
    "requiredLevel": 4,
    "weight": 1.07,
    "demandPct": 50,
    "learningWeeks": 0.5
   },
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 4,
    "weight": 1.06,
    "demandPct": 48,
    "learningWeeks": 0.5
   },
   {
    "name": "Front Desk",
    "nameAr": "الاستقبال والهاتف",
    "requiredLevel": 4,
    "weight": 1.03,
    "demandPct": 44,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "server",
  "title": "Server / Barista",
  "titleAr": "نادل / باريستا",
  "category": "Hospitality & Retail",
  "categoryAr": "الضيافة والتجزئة",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 219,
  "experiencePostings": 30,
  "coreSkills": [
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 51,
    "learningWeeks": 0.5
   },
   {
    "name": "Menu & Cost Control",
    "nameAr": "قائمة الطعام والتكلفة",
    "requiredLevel": 4,
    "weight": 1.22,
    "demandPct": 44,
    "learningWeeks": 1
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 1.16,
    "demandPct": 39,
    "learningWeeks": 0.5
   },
   {
    "name": "Food Safety",
    "nameAr": "سلامة الغذاء",
    "requiredLevel": 3,
    "weight": 1.16,
    "demandPct": 39,
    "learningWeeks": 0.5
   },
   {
    "name": "Cash Handling",
    "nameAr": "التعامل النقدي",
    "requiredLevel": 3,
    "weight": 1.09,
    "demandPct": 33,
    "learningWeeks": 0.5
   },
   {
    "name": "Food Preparation",
    "nameAr": "تحضير الطعام",
    "requiredLevel": 3,
    "weight": 1.09,
    "demandPct": 33,
    "learningWeeks": 1
   }
  ],
  "marketDemand": "Lower",
  "marketDemandAr": "أقل"
 },
 {
  "id": "housekeeper",
  "title": "Housekeeper / Cleaner",
  "titleAr": "عامل نظافة وتدبير فندقي",
  "category": "Hospitality & Retail",
  "categoryAr": "الضيافة والتجزئة",
  "requiredExperience": 1.0,
  "minDegree": "high-school",
  "licensed": false,
  "postings": 431,
  "experiencePostings": 38,
  "coreSkills": [
   {
    "name": "Cleaning & Sanitizing",
    "nameAr": "التنظيف والتعقيم",
    "requiredLevel": 4,
    "weight": 1.3,
    "demandPct": 93,
    "learningWeeks": 0.5
   },
   {
    "name": "Customer Service",
    "nameAr": "خدمة العملاء",
    "requiredLevel": 3,
    "weight": 0.86,
    "demandPct": 26,
    "learningWeeks": 0.5
   },
   {
    "name": "Brand Management",
    "nameAr": "إدارة العلامة التجارية",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 15,
    "learningWeeks": 1
   },
   {
    "name": "Driving License",
    "nameAr": "رخصة القيادة",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 14,
    "learningWeeks": 0.5
   },
   {
    "name": "Safety Standards",
    "nameAr": "معايير السلامة",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 14,
    "learningWeeks": 0.5
   },
   {
    "name": "Scheduling",
    "nameAr": "الجدولة",
    "requiredLevel": 3,
    "weight": 0.79,
    "demandPct": 13,
    "learningWeeks": 0.5
   }
  ],
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 }
];

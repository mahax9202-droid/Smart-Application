// Built by scripts/prepare_data.py from LinkedIn Job Postings (2023-2024).
const DATA_SUMMARY = {"raw_rows": 123849, "missing_title_or_description": 7, "description_too_short": 636, "duplicates": 13218, "clean_rows": 109988, "postings_used": 3906};
const JOB_MARKET_DATABASE = [
 {
  "id": "ml-engineer",
  "title": "Machine Learning Engineer",
  "titleAr": "مهندس تعلم الآلة",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "salaryLow": 165000,
  "salaryHigh": 225000,
  "postings": 139,
  "salaryPostings": 53,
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
  "salaryLow": 120000,
  "salaryHigh": 185000,
  "postings": 250,
  "salaryPostings": 93,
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
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "data-analyst",
  "title": "Data Analyst",
  "titleAr": "محلل بيانات",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 3.0,
  "minDegree": "bachelor",
  "salaryLow": 83000,
  "salaryHigh": 125000,
  "postings": 329,
  "salaryPostings": 125,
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
  "salaryLow": 125000,
  "salaryHigh": 165000,
  "postings": 367,
  "salaryPostings": 112,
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
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "bi-developer",
  "title": "BI Developer",
  "titleAr": "مطور ذكاء أعمال",
  "category": "Data",
  "categoryAr": "البيانات",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "salaryLow": 100000,
  "salaryHigh": 137000,
  "postings": 193,
  "salaryPostings": 64,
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
  "salaryLow": 110000,
  "salaryHigh": 161000,
  "postings": 194,
  "salaryPostings": 49,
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
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 },
 {
  "id": "backend-developer",
  "title": "Backend Developer",
  "titleAr": "مطور واجهات خلفية",
  "category": "Software",
  "categoryAr": "البرمجيات",
  "requiredExperience": 5.0,
  "minDegree": "any",
  "salaryLow": 125000,
  "salaryHigh": 160000,
  "postings": 459,
  "salaryPostings": 113,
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
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "fullstack-engineer",
  "title": "Full Stack Engineer",
  "titleAr": "مهندس برمجيات متكامل",
  "category": "Software",
  "categoryAr": "البرمجيات",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "salaryLow": 123000,
  "salaryHigh": 161000,
  "postings": 334,
  "salaryPostings": 105,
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
  "salaryLow": 115000,
  "salaryHigh": 169000,
  "postings": 112,
  "salaryPostings": 20,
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
  "salaryLow": 92000,
  "salaryHigh": 128000,
  "postings": 140,
  "salaryPostings": 43,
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
  "salaryLow": 125000,
  "salaryHigh": 175000,
  "postings": 359,
  "salaryPostings": 100,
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
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "cloud-architect",
  "title": "Cloud Solutions Architect",
  "titleAr": "مهندس حلول سحابية",
  "category": "Cloud & Security",
  "categoryAr": "السحابة والأمن",
  "requiredExperience": 5.0,
  "minDegree": "bachelor",
  "salaryLow": 126000,
  "salaryHigh": 166000,
  "postings": 343,
  "salaryPostings": 98,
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
  "marketDemand": "High",
  "marketDemandAr": "مرتفع"
 },
 {
  "id": "security-analyst",
  "title": "Cybersecurity Analyst",
  "titleAr": "محلل أمن سيبراني",
  "category": "Cloud & Security",
  "categoryAr": "السحابة والأمن",
  "requiredExperience": 4.0,
  "minDegree": "bachelor",
  "salaryLow": 110000,
  "salaryHigh": 170000,
  "postings": 487,
  "salaryPostings": 180,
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
  "salaryLow": 121000,
  "salaryHigh": 166000,
  "postings": 200,
  "salaryPostings": 59,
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
  "marketDemand": "Medium",
  "marketDemandAr": "متوسط"
 }
];

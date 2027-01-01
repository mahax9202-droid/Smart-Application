"""
Adds the AI jobs that are too new for the 2024 postings. Used by prepare_data.py.

Source: "AI Job Postings in 12 Countries, October 2026" (Kaggle, CC BY 4.0), saved as raw/ai/ai_postings.csv.
It has no posting texts. It records which skills each text mentions.
"""
from pathlib import Path

import pandas as pd

SOURCE = Path(__file__).resolve().parent.parent / "raw" / "ai" / "ai_postings.csv"
AI = r"(?:\bai\b|artificial intelligence|gen(?:erative)?[ -]?ai|genai|\bllm|agentic)"

# id, English title, Arabic title, title must match, title must not match
AI_ROLES = [
    ("ai-engineer", "AI Engineer", "مهندس ذكاء اصطناعي",
     AI + r"[ /-](?:(?:ml|ai|software|agents?|applications?|llm|full[- ]?stack|product)[ /-])*(?:engineer|developer)", r"forward|solution|intern\b|trainee|prompt"),
    ("forward-deployed-engineer", "Forward Deployed Engineer (FDE)", "مهندس حلول ميداني (FDE)", r"forward.?deployed.*engineer|\bfde\b", r"intern\b|manager|director"),
    ("ai-consultant", "AI Consultant", "مستشار ذكاء اصطناعي",
     AI + r".{0,30}(?:consultant|advisor|strategist)|(?:consultant|advisor|strategist).{0,25}" + AI, r"intern\b|engineer|developer"),
    # Very few ads use this title, so it is read from AI jobs whose text asks for prompt writing.
    ("prompt-engineer", "Prompt Engineer", "مهندس أوامر الذكاء الاصطناعي", None, r"intern\b"),
]
# column, English name, Arabic name, pattern for resumes, estimated weeks for one level
AI_SKILLS = [
    ("mentions_python", "Python", "بايثون", None, 1.5),
    ("mentions_sql", "SQL", "لغة SQL", None, 1),
    ("mentions_llm", "Large Language Models", "النماذج اللغوية الكبيرة", r"\bllms?\b|large language models?|\bgpt\b|openai|hugging ?face|langchain", 1.5),
    ("mentions_agents", "AI Agents", "وكلاء الذكاء الاصطناعي", r"\bai agents?\b|\bagentic\b|multi-?agent|langgraph", 2),
    ("mentions_rag_evals", "RAG & Model Evaluation", "ربط النماذج بالبيانات وتقييمها", r"\brag\b|retrieval.augmented|vector (database|store|search)|\bevals?\b|model evaluation", 2),
    ("mentions_nocode", "No-code Automation", "الأتمتة دون برمجة", r"no-?code|low-?code|zapier|\bn8n\b|power automate", 0.5),
    ("mentions_process", "Process Improvement", "تحسين العمليات", r"process (improvement|mapping|redesign|optimi[sz]ation)|workflow design", 1),
    ("mentions_change_management", "Change Management", "إدارة التغيير", r"change management|user adoption|upskilling", 1.5),
    ("mentions_stakeholders", "Stakeholder Management", "إدارة أصحاب المصلحة", None, 1),
    ("mentions_prompting", "Prompt Engineering", "هندسة الأوامر", r"\bprompt(s|ing)?\b( (engineering|design|writing))?", 0.5),
]


def load():
    """One row per real ad in English. The skill columns are only reliable for English texts."""
    ads = pd.read_csv(SOURCE, low_memory=False)
    ads = ads[ads.english_text == 1].assign(title=lambda d: d.title.str.lower().str.strip())
    return ads.drop_duplicates(["title", "company"])


def pick(ads, role):
    rid, _, _, yes, no = role
    if yes is None:
        chosen = (ads.mentions_prompting == 1) & (ads.ai_in_title == 1)
    else:
        chosen = ads.title.str.contains(yes, regex=True)
    return ads[chosen & ~ads.title.str.contains(no, regex=True)]


def shares(ads):
    return sorted(((ads[c].mean(), n, a, w) for c, n, a, _, w in AI_SKILLS), key=lambda s: (-s[0], s[1]))


def build(known_arabic):
    """known_arabic: Arabic names already used for skills, so one skill never has two names."""
    ads, jobs, used = load(), [], []
    for role in AI_ROLES:
        rows = pick(ads, role)
        used.append(rows)
        top = shares(rows)[:6]
        years = rows.years_experience.dropna()
        skills = [{"name": n, "nameAr": known_arabic.get(n, a), "requiredLevel": 4 if s >= 0.4 else 3, "weight": round(0.7 + 0.6 * s / top[0][0], 2),
                   "demandPct": round(100 * s), "learningWeeks": w} for s, n, a, w in top]
        jobs.append({"id": role[0], "title": role[1], "titleAr": role[2], "category": "Artificial Intelligence", "categoryAr": "الذكاء الاصطناعي",
                     "requiredExperience": float(years.median()), "minDegree": "any", "licensed": False, "postings": len(rows), "experiencePostings": len(years),
                     "coreSkills": skills, "marketDemand": "New role", "marketDemandAr": "وظيفة ناشئة", "year": 2026, "byPrompting": role[3] is None})
    everyone = pd.concat(used).drop_duplicates("posting_id")
    demand = [{"name": n, "nameAr": known_arabic.get(n, a), "pct": round(100 * s)} for s, n, a, _ in shares(everyone)]
    patterns = [{"name": n, "nameAr": a, "pattern": p} for _, n, a, p, _ in AI_SKILLS if p]
    return jobs, demand, patterns, len(everyone)

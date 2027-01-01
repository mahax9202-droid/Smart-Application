# 🚀 Smart-Application: Job Match & Readiness Predictor

> **Smart Application** is a Machine Learning Fundamentals program project that predicts job readiness based on skills and experience and explains its predictions.  
> Benchmarked against real job ads: **LinkedIn (2023–2024)**, **AI job ads (October 2026)** and **Saudi salaries from Jadarat, GASTAT (Q3 2026) and the Ministry of Human Resources**.  
> Built with the **Antigravity IDE**, Arabic first with English support, for phones and computers.

**Live app:** https://nouraalmedlej.github.io/Smart-Application/

---

## 🌟 Key Capabilities & Architecture

### 1. User Interface & Core Experience (UI/UX)
- **Simplicity & Minimalism:** A clean, uncluttered layout with zero redundant inputs.
- **Supportive & Positive Framing:** Evaluations never display a cold "rejection". Results guide candidates toward clear, actionable milestones.
- **High Visual Impact:** Animated radial SVG gauge with smooth score transitions, progress meters, and dynamic status badges.
- **Bilingual (English / العربية):** Seamless 1-click toggle with full RTL/LTR typography adjustment (using Google Fonts `Changa` for headings, `Almarai` for Arabic text & `Figtree` for English text).
- **Dark & Light Modes:** Dark theme by default with a light mode toggle.
- **Saudi Identity:** Colours and patterns come from traditional Sadu weaving.
- **Phone Friendly:** The questions are four short steps with large buttons, tested from 320 px wide.

---

### 2. Core Inputs Section (بيانات المتقدم)

Applicants can **answer the questions** or **upload a resume** (PDF, DOCX, TXT or pasted text, in Arabic or English). The app reads the resume on the applicant's device, fills in the same questions and lets them review the answers. Skills with no stated level are set to 3.

1. **Degree / Education Level:** High School / Diploma, Bachelor's Degree, Master's Degree, Ph.D. / Doctorate.
2. **Target Job:** 96 roles in 17 fields, from technology and engineering to healthcare, finance, education and trades, with a search box. They include the newer AI roles: **AI Engineer, Forward Deployed Engineer (FDE), AI Consultant and Prompt Engineer**.
3. **Years of Experience:** Dual input control (Range Slider + dynamic value indicator).
4. **Skills & Proficiency:** Interactive **0 to 5 Proficiency Scale**:
   - `0`: None
   - `1`: Novice
   - `2`: Familiar
   - `3`: Intermediate
   - `4`: Advanced
   - `5`: Expert

**Extra questions (optional):** current situation, English level, professional licence (only for jobs that need one), expected salary, weekly study hours, work to show an employer, and whether the CV is up to date. They add a "Before you apply" checklist, compare the expected salary with Saudi ads and adjust the learning time. **They never change the match score.**

---

### 3. Matching & Readiness Logic (منطق التقييم والقياس)

The system computes a balanced **Overall Match Score (0–100%)** combining:
- **Skill Alignment (65% Weight):** Evaluates candidate's level on each core competency against target role requirements.
- **Experience Alignment (25% Weight):** Uses a non-punitive progression curve ensuring early-career candidates receive supportive scoring.
- **Education Level (10% Weight):** Factoring degree qualifications.

#### Exact Status Messages:
- **80% – 100%:** *"Excellent Match — You are highly qualified for this job."*  
  *(تطابق ممتاز — أنت مؤهل تماماً لهذه الوظيفة)*
- **70% – 79%:** *"You are close to being qualified for this job."*  
  *(أنت قريب جداً من التأهل لهذه الوظيفة)*
- **Below 70%:** the measured percentage and the next step, never a rejection.
  - 50% – 69%: *"You are X% ready. You have a good base, and Y more points bring you close to qualified."*  
    *(جاهزيتك الآن X%. لديك أساس جيد، وY نقطة تقرّبك من التأهل)*
  - Below 50%: *"You are X% ready. This is your starting point, and the plan below shows what to develop first."*  
    *(جاهزيتك الآن X%. هذه نقطة بدايتك، والخطة أدناه ترتب لك ما تطوره أولاً)*

The result also shows how the percentage was measured: points for skills (of 65), experience (of 25) and education (of 10).

#### Growth Potential Meter:
- Translates missing competencies into an attainable development duration:  
  `"You need about X weeks of development to become ready"`  
  *(تحتاج إلى حوالي X أسابيع من التطوير لتصبح جاهزاً)*

---

### 4. Output & Results Layout (3 Structured Visual Blocks)

The result, where to apply, the skills and the salary are shown first. Similar jobs, the learning plan, the checklist and the calculation details open with one press, so the page stays short.

1. **Top Dashboard (Visual Overview):**
   - Animated **Match Score Gauge** (a percentage) drawn as a woven ring that fills with the score.
   - **Growth Potential Meter** showing time-to-readiness estimate and progress bar.
   - Quick KPI indicators (Skill Fit %, Experience Delta, Education verification).

2. **Job Alignment Breakdown:**
   - Target Job Title, category, monthly salary in Saudi Arabia (SAR), and market demand.
   - **Required Experience vs. Applicant Experience:** Visual comparative dual-bar meter.
   - **Required Skills vs. Missing Skills:** Clearly separates *Matched & Acquired Skills* from *Identified Skill Gaps*.

3. **Actionable Recommendations:**
   - **Similar Job Recommendations:** Evaluates all dataset roles against current candidate skills and presents top alternatives with match percentages (*Shown to ALL applicants*).
   - **Skill Development Recommendations:** Highlights key skills needing improvement with prioritized guidance (*Shown ONLY when Match < 70%*).
   - **Readiness Improvement Plan:** Structured milestone roadmap (Weeks 1–2, 3–4, 5+) tailored to the target job.

---

### 5. Job Market Dashboard (لوحة سوق العمل)
- Monthly Saudi salaries by job, experience and region, official wages by age and degree, postings per job and most requested skills, filtered by field.
- Side-by-side comparison of any two jobs, including the applicant's score for each.
- The same data as a table.

### 6. Where to Apply (أين تقدّم؟)
- **LinkedIn:** searches for the chosen job in Saudi Arabia, or in the region the applicant chose, limited to ads from the last 30 days.
- **Bayt.com:** opens its page for that job in Saudi Arabia.
- **Jadarat:** opens the national platform's list of private-sector jobs and shows the job name to search for, because the platform has no direct search link.
- The links open live results on those sites. The app does not check whether a single ad is still open, so the applicant should check the closing date in the ad.

### 7. Helpful Tools
- The one skill that would raise the score most.
- Print or save the result as PDF, and copy a short summary.
- Answers are saved on the applicant's device only, and can be cleared with one button.
- A note on jobs that usually need a professional licence.

---

## 🧹 Data Cleaning

The job requirements come from [LinkedIn Job Postings (2023–2024)](https://www.kaggle.com/datasets/arshkon/linkedin-job-postings) on Kaggle (CC BY-SA 4.0). `scripts/prepare_data.py` cleans the postings and builds `data/jobs.js`.

| Step | Postings |
|---|---|
| Raw data | 123,849 |
| Missing title or description | −7 |
| Description too short to use | −636 |
| Duplicates | −13,218 |
| **Clean postings** | **109,988** |
| Matching 92 of the roles in the app | 48,339 |

- Required experience is the middle value across the postings that state it.
- The six skills for each role are the ones its postings ask for most. Postings do not give a 0–5 level, so the required level is an estimate: 4 when at least 40% of postings ask for the skill, otherwise 3.

### New AI roles

The 2023–2024 postings have too few ads for these jobs (2 for Forward Deployed Engineer), so `scripts/ai_jobs.py` uses [AI Job Postings in 12 Countries, October 2026](https://www.kaggle.com/datasets/mariaatamanova/ai-job-postings-12-countries) by Maria Atamanova (CC BY 4.0). Only English ads are used, and repeated ads are removed.

| Role | Ads |
|---|---|
| AI Engineer | 802 |
| Forward Deployed Engineer | 259 |
| AI Consultant | 259 |
| Prompt Engineer | 1,390 |

Very few ads use the title "Prompt Engineer", so that role is based on AI job ads that ask for prompt writing. The data records ten skills per ad, so other skills these jobs need may be missing.

### Saudi salaries

`scripts/saudi_salaries.py` builds `data/saudi.js` from these sources:

- [Job Postings in Saudi Arabia](https://www.kaggle.com/datasets/moayadalkhozayem/job-postings-in-saudi-arabia): ads from the Jadarat platform (CC0).
- [Labor Market Snapshot, third quarter of 2026](https://nlo.gov.sa/ar/products/reports/labor-force-snapshpt-report-q3-2026/), page 24: average wage of Saudis in the private sector by occupation group (National Labor Observatory, Ministry of Human Resources data). Basic salary and housing only, for all experience levels.
- [Labor Market Statistics, third quarter of 2026](https://www.stats.gov.sa/): average wages of Saudis by age and degree (GASTAT). It has no wages by job or by region.
- Saudization decisions of the Ministry of Human Resources: the lowest salary that counts a Saudi employee, for [engineering (8,000)](https://www.spa.gov.sa/N2481123), [marketing (5,500)](https://www.okaz.com.sa/local/na/2231843), [accounting (6,000, or 4,500 with a diploma)](https://www.spa.gov.sa/ar/w2429184), [health (7,000 specialists, 5,000 technicians)](https://www.spa.gov.sa/N2422824), [pharmacists (7,000)](https://www.hrsd.gov.sa/media-center/news/1081541), [IT (7,000 specialists, 5,000 technicians)](https://www.hrsd.gov.sa/media-center/news/841823) and [legal jobs (5,500)](https://www.hrsd.gov.sa/media-center/news/972498).

| Step | Ads |
|---|---|
| Raw ads | 1,470 |
| Repeated ads | −89 |
| Salary outside 1,500–100,000 SAR a month | −0 |
| The same job posted again by the same employer | −39 |
| **Clean ads** | **1,342** |
| Matching a job in the app | 1,081 |

- A job shows a salary range only when it has at least 5 ads from 4 employers. That is 44 of the 96 jobs. Every job also shows the 2026 average of its occupation group. We placed the jobs in groups by the international classification (ISCO-08).
- **Check on the group averages:** weighted by the number of Saudis in each group, they give SAR 9,575, within 1% of the published average of SAR 9,653.
- The range is the middle half of the ads, and the marked value is the median.
- **Starting salary:** every job shows one as soon as it is selected. It uses the first of these that exists:

| Source | Jobs |
|---|---|
| The ministry's minimum for that profession (2021–2026) | 42 |
| Median of ads for that job that ask for one year or less | 18 |
| Lower end of the usual range for that job | 8 |
| Median of beginner ads in the whole job group | 28 |

- The ministry's minimum is a condition for counting the employee in the Saudization rate. It is not a promise of pay, and small companies may be exempt. The announcements name only some professions, so we matched the jobs in the app to them, including the AI and data jobs under IT specialists.
- **Regions:** all 13 regions are listed, after Harmah (in the Riyadh region). Regions with fewer than 20 ads show no salary: Hail, Tabuk, Jazan, Najran, Northern Borders and Al Jawf.
- **Checks on the official table:** the average for everyone must lie between men and women, every wanted row must be present, and wages are rounded to 10 riyals.
- **Limits:** the ads are from late 2022 and early 2023, and more than half ask for no experience, so experienced people can expect more. The new AI jobs have no Saudi ads with salaries, so only the starting salary and the group average are shown.

---

## ✅ Testing

- **App:** 334 tests check the score formula on 3,000 random applicants, every status message, all 96 jobs, resume reading in Arabic and English, the cleaning rules for jobs and Saudi salaries, the extra questions, the starting salaries, the regions, the links to job sites, and both languages.
- **Model:** `train_model.py` learns to recognise a job role from the skills in a posting. Across 92 roles it picks the right one for **48%** of postings, and the right one is in its top three for **74%**. Always choosing the most common role is right for 8%. No company appears in both training and testing. Details are in `model_evaluation.json`.
- The readiness score itself uses the formula above, not the model.

```bash
pip install -r requirements.txt
python -m pytest test_app.py
```

The tests also need Node.js. To rebuild the data or the model, put the source files where the top of each script says, then run `python scripts/prepare_data.py`, `python scripts/saudi_salaries.py` and `python train_model.py`.

---

## 🏃 Quick Start & How to Run

### Method 1: Local Server (Recommended)
Run the Python launcher in your terminal:
```bash
py serve.py
```
Or with standard Python:
```bash
python -m http.server 8080
```
Then open your browser at:  
👉 **`http://localhost:5500`** (first command) or **`http://localhost:8080`** (second command)

### Method 2: Direct Browser Launch
Simply double-click `index.html` in Windows File Explorer or open it in Google Chrome / Edge.

---

## 🎓 Program

**Applied Machine Learning Fundamentals**  
**SDAIA Academy**

[GitHub](https://github.com/SDAIAAcademy)
```

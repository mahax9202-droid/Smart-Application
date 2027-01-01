const acc = Math.round(MODEL.accuracy * 100), base = Math.round(MODEL.baseline * 100);
const TEXT = {
  en: {
    other: "العربية", tagline: "See how well a resume fits a job, and why.", try: "Try an example:",
    strong: "Strong match", early: "Early career", otherField: "Different field",
    resume: "Resume", job: "Job description", go: "Check the fit",
    private: "The text stays in your browser. Nothing is uploaded. English text only.",
    fit: "Looks like a fit", unsure: "Too close to call", nofit: "Doesn't look like a fit yet",
    why: "What moved the result", matched: "Skills found in both", missing: "Skills in the job but not in the resume",
    wording: "Wording", skills: "Skills", experience: "Experience", education: "Education",
    up: "Raised it", down: "Lowered it", same: "Little effect", none: "None found",
    wordingText: () => "How closely the resume's words match the job's",
    skillsText: (r) => `${r.matched.length} of ${r.matched.length + r.missing.length} listed skills found`,
    experienceText: (r) => r.yearsRequired ? `The job mentions ${r.yearsRequired} years; the resume shows about ${r.yearsWorked}` : "The job doesn't state a number of years",
    educationText: () => "Degree level in the resume compared with the job",
    short: "Paste a fuller resume and job description in English, at least a few sentences each.",
    limitsTitle: "How far to trust this",
    limits: `On resumes and jobs it had never seen, the model was right ${acc}% of the time. Guessing would get ${base}%. Use it to spot gaps in a resume, not to accept or reject anyone.`,
    credit: "Team project, Applied Machine Learning Fundamentals, SDAIA Academy",
  },
  ar: {
    other: "English", tagline: "اعرف مدى توافق السيرة الذاتية مع الوظيفة، ولماذا.", try: "جرّب مثالاً:",
    strong: "تطابق قوي", early: "بداية المسار", otherField: "مجال مختلف",
    resume: "السيرة الذاتية", job: "وصف الوظيفة", go: "احسب التوافق",
    private: "يبقى النص في متصفحك ولا يُرفع إلى أي مكان. النصوص بالإنجليزية فقط.",
    fit: "يبدو أن هناك توافقاً", unsure: "النتيجة متقاربة ولا يمكن الجزم", nofit: "لا يبدو متوافقاً حتى الآن",
    why: "ما الذي أثّر في النتيجة", matched: "مهارات موجودة في الاثنين", missing: "مهارات في الوظيفة وغير موجودة في السيرة",
    wording: "الصياغة", skills: "المهارات", experience: "الخبرة", education: "التعليم",
    up: "رفع النتيجة", down: "خفض النتيجة", same: "تأثير بسيط", none: "لا يوجد",
    wordingText: () => "مدى تشابه كلمات السيرة مع كلمات الوظيفة",
    skillsText: (r) => `عدد المهارات الموجودة: ${r.matched.length} من ${r.matched.length + r.missing.length}`,
    experienceText: (r) => r.yearsRequired ? `سنوات الخبرة المذكورة في الوظيفة: ${r.yearsRequired}، وفي السيرة تقريباً: ${r.yearsWorked}` : "الوظيفة لا تذكر عدد سنوات محدداً",
    educationText: () => "مستوى الشهادة في السيرة مقارنة بالوظيفة",
    short: "الصق سيرة ذاتية ووصف وظيفة أطول بالإنجليزية، بضع جمل على الأقل لكل منهما.",
    limitsTitle: "إلى أي مدى يمكن الوثوق بالنتيجة",
    limits: `عند اختبار النموذج على سير ذاتية ووظائف لم يرها من قبل، أصاب في ${acc}% من الحالات، بينما يصيب التخمين في ${base}%. استخدمه لاكتشاف نواقص السيرة، لا لقبول أي شخص أو رفضه.`,
    credit: "مشروع جماعي، أساسيات تعلم الآلة التطبيقي، أكاديمية سدايا",
  },
};
// Invented examples, not real people.
const JOB = "Data Engineer. We are looking for a data engineer with 5+ years of experience building data pipelines. You will design ETL processes, maintain our data warehouse and work with analysts. Requirements: strong SQL and Python, Spark, Airflow, AWS, Snowflake, data modeling. Bachelor's degree in computer science or a related field.";
const SAMPLES = {
  strong: "Data engineer who builds reliable data pipelines and warehouses. Experience: Senior Data Engineer, 2019 - present. Designed ETL pipelines in Python and Spark, scheduled with Airflow, and moved the data warehouse to Snowflake on AWS. Data Engineer, 2015 - 2019. Wrote SQL models, improved data modeling and worked with analysts on reporting. Bachelor's degree in computer science.",
  early: "Recent computer science graduate interested in data. Experience: Data intern, 2023 - 2024. Cleaned data with Python and wrote SQL queries for analysts. Built a small ETL project at university. Bachelor's degree in computer science.",
  other: "Store manager with a friendly approach to customers. Experience: Store Manager, 2018 - 2024. Led a team of twelve, handled scheduling, payroll and customer service. Sales Associate, 2014 - 2018. Managed displays, stock and sales targets. High school diploma.",
};
const $ = (id) => document.getElementById(id);
let lang = "en", last = null;

function effect(t, v) { return v > 0.1 ? ["up", t.up] : v < -0.1 ? ["down", t.down] : ["", t.same]; }
function tags(el, list, t) {
  el.replaceChildren(...(list.length ? list : [t.none]).map((s) => Object.assign(document.createElement(list.length ? "span" : "em"), { textContent: s })));
}
function show() {
  const t = TEXT[lang];
  if (!last) return;
  const short = last.resumeWords < 15 || last.jobWords < 15;
  $("result").hidden = false; $("warning").hidden = !short; $("output").hidden = short; $("warning").textContent = t.short;
  if (short) return;
  const p = Math.round(last.probability * 100);
  $("percent").textContent = p + "%"; $("fill").style.width = p + "%";
  $("verdict").textContent = p >= 60 ? t.fit : p > 40 ? t.unsure : t.nofit;
  $("effects").replaceChildren(...["wording", "skills", "experience", "education"].map((k) => {
    const li = document.createElement("li"), [cls, word] = effect(t, last.effects[k]);
    [["", t[k]], [cls, word], ["", t[k + "Text"](last)]].forEach(([c, s]) => li.append(Object.assign(document.createElement("span"), { className: c, textContent: s })));
    return li;
  }));
  tags($("matched"), last.matched, t); tags($("missing"), last.missing, t);
}
function translate() {
  const t = TEXT[lang];
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t[el.dataset.t]; });
  document.querySelectorAll("[data-sample]").forEach((b) => { b.textContent = b.dataset.sample === "other" ? t.otherField : t[b.dataset.sample]; });
  $("lang").textContent = t.other; $("limits").textContent = t.limits;
  show();
}
function check() { last = SmartModel.predict($("resume").value, $("job").value); show(); }
$("go").onclick = check;
$("lang").onclick = () => { lang = lang === "en" ? "ar" : "en"; translate(); };
document.querySelectorAll("[data-sample]").forEach((b) => { b.onclick = () => { $("resume").value = SAMPLES[b.dataset.sample]; $("job").value = JOB; check(); }; });
translate();

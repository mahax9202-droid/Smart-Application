const number = (n) => String(Math.round(n * 10) / 10);
// Arabic changes the noun with the number: سنة، سنتان، سنوات، سنة.
function arabicCount(n, one, two, few, many) {
  if (n === 1) return one;
  if (n === 2) return two;
  return Number.isInteger(n) && n >= 3 && n <= 10 ? `${n} ${few}` : `${number(n)} ${many}`;
}
const yearsAr = (n) => arabicCount(n, "سنة واحدة", "سنتان", "سنوات", "سنة");
const weeksAr = (n) => arabicCount(n, "أسبوع واحد", "أسبوعان", "أسابيع", "أسبوعاً");
const weeksAfterAr = (n) => n === 2 ? "أسبوعين" : weeksAr(n); // after a preposition
const yearsEn = (n) => `${number(n)} ${n === 1 ? "year" : "years"}`;
const weeksEn = (n) => `${n} ${n === 1 ? "week" : "weeks"}`;

const TEXT = {
  ar: {
    skip: "انتقل إلى النموذج", academy: "أكاديمية سدايا", program: "برنامج أساسيات تعلم الآلة التطبيقي",
    title: "التطبيق الذكي", tagline: "اعرف مدى جاهزيتك للوظيفة التي تطمح إليها، وما الذي ينقصك للوصول إليها.",
    dark: "الوضع الداكن", light: "الوضع الفاتح", other: "English",
    profile: "بيانات المتقدم", examples: "أمثلة جاهزة", degree: "المؤهل العلمي", job: "الوظيفة المستهدفة", experience: "سنوات الخبرة",
    skills: "المهارات التقنية", scaleHint: "قيّم مستواك من 0 (لا يوجد) إلى 5 (خبير).", levels: ["لا يوجد", "مبتدئ", "معرفة أساسية", "متوسط", "متقدم", "خبير"],
    evaluate: "احسب جاهزيتي", emptyTitle: "نتيجتك ستظهر هنا", emptyText: "أدخل مؤهلك وخبرتك وقيّم مهاراتك، ثم اضغط «احسب جاهزيتي».",
    overview: "النتيجة العامة", outOf: "من 100", growth: "مقياس إمكانات النمو",
    status: { excellent: "تطابق ممتاز — أنت مؤهل تماماً لهذه الوظيفة", close: "أنت قريب جداً من التأهل لهذه الوظيفة", below: "للأسف، أنت لست مؤهلاً حالياً لهذه الوظيفة. استكشف وظائف مشابهة تتناسب مع مهاراتك" },
    weeksNeeded: (n) => `تحتاج إلى حوالي ${weeksAfterAr(n)} من التطوير لتصبح جاهزاً`, ready: "أنت جاهز للتقديم الآن.",
    skillFit: "توافق المهارات", expFit: "فرق الخبرة", eduFit: "المؤهل العلمي", deltaOver: (n) => n ? `أعلى بمقدار ${n === 2 ? "سنتين" : yearsAr(n)}` : "مطابقة للمطلوب", deltaUnder: (n) => `أقل بمقدار ${n === 2 ? "سنتين" : yearsAr(n)}`, eduMet: "يفي بالمطلوب", eduBelow: "أقل من المطلوب غالباً",
    alignment: "تفاصيل التوافق مع الوظيفة", category: "المجال", salary: "الراتب السنوي في أمريكا", demand: "الطلب", minDegree: "المؤهل المطلوب غالباً", anyDegree: "غير محدد غالباً",
    expCompare: "مقارنة سنوات الخبرة", required: "المطلوب عادةً", yours: "خبرتك",
    expOver: (n) => n ? `خبرتك تزيد عن المطلوب بمقدار ${n === 2 ? "سنتين" : yearsAr(n)}.` : "خبرتك تساوي المطلوب.", expUnder: (n) => `ينقصك ${yearsAr(n)} من الخبرة المطلوبة عادةً.`,
    acquired: "مهارات لديك", missing: "مهارات تحتاج إلى تطوير", noAcquired: "لم تصل أي مهارة إلى المستوى المطلوب بعد", noMissing: "لا توجد فجوات في المهارات الأساسية", levelTag: (a, b) => `${a} من ${b}`,
    recommend: "التوصيات", similar: "وظائف مشابهة تناسبك", similarHint: "محسوبة من المهارات التي قيّمتها. المهارات التي لم تقيّمها تُحسب صفراً.", choose: "اختر هذه الوظيفة",
    skillDev: "مهارات ننصح بتطويرها", high: "أولوية عالية", medium: "أولوية متوسطة", noGapAdvice: "مهاراتك تفي بالمطلوب. ركّز على زيادة خبرتك العملية.",
    devTip: (m) => `ارفع مستواك من ${m.level} إلى ${m.required} خلال ${weeksAfterAr(m.weeks)} تقريباً. مطلوبة في ${m.skill.demandPct}% من إعلانات هذه الوظيفة.`,
    plan: "خطة تحسين الجاهزية", and: " و", periods: ["الأسبوعان 1–2", "الأسبوعان 3–4", "الأسبوع 5 وما بعده"],
    planGap: ["سد الفجوات الأساسية", (s) => `ابدأ بـ ${s}، وخصص لها وقتاً يومياً مع تمارين عملية.`], planNoGap: ["تعميق المهارات", (s) => `عزّز مستواك في ${s} بحل مشكلات أكثر تقدماً.`],
    planProject: ["بناء مشروع عملي", (s, j) => `نفّذ مشروعاً يشبه عمل ${j} ويستخدم ${s}، وانشره في معرض أعمالك.`],
    planApply: ["الاستعداد للتقديم", (s, j) => `حدّث سيرتك الذاتية وملفك في لينكدإن، وتدرّب على أسئلة مقابلات ${j}.`],
    source: (d) => `متطلبات الوظائف مستخرجة من إعلانات لينكدإن (2023–2024) بعد تنظيف ${d.raw_rows.toLocaleString("en")} إعلان. مستويات المهارات المطلوبة تقدير مبني على تكرارها في الإعلانات.`,
  },
  en: {
    skip: "Skip to the form", academy: "SDAIA Academy", program: "Applied Machine Learning Fundamentals",
    title: "Smart Application", tagline: "See how ready you are for the job you want, and what you need to get there.",
    dark: "Dark mode", light: "Light mode", other: "العربية",
    profile: "Applicant profile", examples: "Examples", degree: "Education level", job: "Target job", experience: "Years of experience",
    skills: "Technical skills", scaleHint: "Rate yourself from 0 (none) to 5 (expert).", levels: ["None", "Novice", "Familiar", "Intermediate", "Advanced", "Expert"],
    evaluate: "Check my readiness", emptyTitle: "Your result will appear here", emptyText: "Enter your education and experience, rate your skills, then press “Check my readiness”.",
    overview: "Overall result", outOf: "out of 100", growth: "Growth potential meter",
    status: { excellent: "Excellent Match — You are highly qualified for this job.", close: "You are close to being qualified for this job.", below: "Unfortunately, you are not currently qualified for this job. Explore similar jobs that match your skills." },
    weeksNeeded: (n) => `You need about ${weeksEn(n)} of development to become ready`, ready: "You are ready to apply now.",
    skillFit: "Skill fit", expFit: "Experience difference", eduFit: "Education", deltaOver: (n) => n ? `${yearsEn(n)} above` : "Meets requirement", deltaUnder: (n) => `${yearsEn(n)} below`, eduMet: "Meets requirement", eduBelow: "Below what is usually asked",
    alignment: "Job alignment breakdown", category: "Field", salary: "Yearly salary in the US", demand: "Demand", minDegree: "Degree usually asked for", anyDegree: "Often not stated",
    expCompare: "Experience comparison", required: "Usually required", yours: "Your experience",
    expOver: (n) => n ? `You have ${yearsEn(n)} more than required.` : "Your experience meets the requirement.", expUnder: (n) => `You are ${yearsEn(n)} short of what is usually required.`,
    acquired: "Skills you have", missing: "Skills to develop", noAcquired: "No skill has reached the required level yet", noMissing: "No gaps in the core skills", levelTag: (a, b) => `${a} of ${b}`,
    recommend: "Recommendations", similar: "Similar jobs that suit you", similarHint: "Based on the skills you rated. Skills you have not rated count as zero.", choose: "Choose this job",
    skillDev: "Skills we recommend developing", high: "High priority", medium: "Medium priority", noGapAdvice: "Your skills meet the requirement. Focus on gaining practical experience.",
    devTip: (m) => `Move from level ${m.level} to ${m.required} in about ${weeksEn(m.weeks)}. Asked for in ${m.skill.demandPct}% of postings for this job.`,
    plan: "Readiness improvement plan", and: " and ", periods: ["Weeks 1–2", "Weeks 3–4", "Week 5 onwards"],
    planGap: ["Close the main gaps", (s) => `Start with ${s}. Practise a little every day with hands-on exercises.`], planNoGap: ["Deepen your skills", (s) => `Strengthen ${s} with more advanced problems.`],
    planProject: ["Build a practical project", (s, j) => `Complete a project like the work of a ${j}, using ${s}, and add it to your portfolio.`],
    planApply: ["Prepare to apply", (s, j) => `Update your CV and LinkedIn profile, and practise ${j} interview questions.`],
    source: (d) => `Job requirements come from LinkedIn postings (2023–2024), after cleaning ${d.raw_rows.toLocaleString("en")} postings. Required skill levels are estimates based on how often each skill is asked for.`,
  },
};
const PRESETS = [
  { ar: "خبير", en: "Experienced", degree: "master", job: "ml-engineer", experience: 5, offset: 0 },
  { ar: "قريب من الجاهزية", en: "Nearly ready", degree: "bachelor", job: "data-analyst", experience: 2, offset: -1 },
  { ar: "حديث تخرج", en: "New graduate", degree: "bachelor", job: "data-scientist", experience: 0, offset: -2 },
];
const state = { lang: "ar", theme: "dark", degree: "bachelor", job: JOB_MARKET_DATABASE[0].id, experience: 0, skills: {}, shown: false };
const $ = (id) => document.getElementById(id);
const currentJob = () => JOB_MARKET_DATABASE.find((j) => j.id === state.job);
const name = (o, key = "name") => o[state.lang === "ar" ? key + "Ar" : key];
const years = (n) => state.lang === "ar" ? (n === 0 ? "بدون خبرة" : yearsAr(n)) : yearsEn(n);
function el(tag, text, cls) { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; }
function fact(label, value) { const d = el("div"); d.append(el("dt", label), el("dd", value)); return d; }

function renderForm() {
  const t = TEXT[state.lang];
  $("degree").replaceChildren(...EDUCATION_LEVELS.map((e) => new Option(name(e), e.id, false, e.id === state.degree)));
  const groups = {};
  JOB_MARKET_DATABASE.forEach((j) => {
    const key = name(j, "category");
    if (!groups[key]) { groups[key] = el("optgroup"); groups[key].label = key; }
    groups[key].append(new Option(name(j, "title"), j.id, false, j.id === state.job));
  });
  $("job").replaceChildren(...Object.values(groups));
  $("exp").value = state.experience;
  $("expValue").textContent = years(state.experience);
  $("exp").setAttribute("aria-valuetext", years(state.experience));
  $("presets").replaceChildren(...PRESETS.map((p) => {
    const b = el("button", p[state.lang], "quiet");
    b.type = "button";
    b.onclick = () => {
      Object.assign(state, { degree: p.degree, job: p.job, experience: p.experience, skills: {} });
      currentJob().coreSkills.forEach((s) => { state.skills[s.name] = s.requiredLevel + p.offset; });
      renderForm(); submit();
    };
    return b;
  }));
  $("skills").replaceChildren(...currentJob().coreSkills.map((skill, i) => {
    const box = el("fieldset"), level = el("span", "", "level"), scale = el("div", undefined, "scale");
    const show = () => { const v = state.skills[skill.name] || 0; level.textContent = t.levels[v]; };
    for (let v = 0; v <= 5; v++) {
      const label = el("label"), input = el("input");
      Object.assign(input, { type: "radio", name: "skill" + i, value: v, checked: v === (state.skills[skill.name] || 0) });
      input.setAttribute("aria-label", `${v} ${t.levels[v]}`);
      input.onchange = () => { state.skills[skill.name] = v; show(); refresh(); };
      label.append(input, el("span", v));
      scale.append(label);
    }
    show();
    box.append(el("legend", name(skill)), level, scale);
    return box;
  }));
}

let counting = 0;
function countTo(target) {
  cancelAnimationFrame(counting);
  const from = parseInt($("score").textContent, 10) || 0, start = performance.now();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) { $("score").textContent = target + "%"; return; }
  const step = (now) => {
    const p = Math.min(Math.max(0, now - start) / 700, 1);
    $("score").textContent = Math.round(from + (target - from) * (1 - (1 - p) ** 3)) + "%";
    if (p < 1) counting = requestAnimationFrame(step);
  };
  counting = requestAnimationFrame(step);
}

function renderReport() {
  const t = TEXT[state.lang], job = currentJob(), r = evaluateMatch(job, state);
  const diff = state.experience - job.requiredExperience, rank = (id) => EDUCATION_LEVELS.findIndex((e) => e.id === id);
  $("empty").hidden = true; $("report").hidden = false;
  countTo(r.score);
  $("arcLine").style.strokeDashoffset = 326.7 * (1 - r.score / 100);
  $("status").textContent = t.status[r.status]; $("status").className = r.status;
  $("growthFill").style.width = (r.weeks ? r.score : 100) + "%";
  $("growthText").textContent = r.weeks ? t.weeksNeeded(r.weeks) : t.ready;
  $("facts").replaceChildren(fact(t.skillFit, r.skillScore + "%"), fact(t.expFit, diff >= 0 ? t.deltaOver(diff) : t.deltaUnder(-diff)), fact(t.eduFit, rank(state.degree) >= rank(job.minDegree) ? t.eduMet : t.eduBelow));

  const title = name(job, "title");
  $("roleTitle").textContent = title;
  const degree = EDUCATION_LEVELS.find((e) => e.id === job.minDegree);
  const pay = `$${job.salaryLow.toLocaleString("en")} – $${job.salaryHigh.toLocaleString("en")}`;
  const salary = fact(t.salary, pay); salary.lastChild.dir = "ltr";
  $("roleFacts").replaceChildren(fact(t.category, name(job, "category")), salary, fact(t.demand, name(job, "marketDemand")), fact(t.minDegree, degree ? name(degree) : t.anyDegree));
  const most = Math.max(job.requiredExperience, state.experience, 1);
  $("expBars").replaceChildren(...[[t.required, job.requiredExperience, ""], [t.yours, state.experience, "you"]].map(([label, n, cls]) => {
    const d = el("div"), line = el("div", undefined, "line"), bar = el("div", undefined, "bar"), fill = el("i", undefined, cls);
    line.append(el("span", label), el("b", years(n))); fill.style.width = (n / most) * 100 + "%"; bar.append(fill); d.append(line, bar);
    return d;
  }));
  $("expNote").textContent = diff >= 0 ? t.expOver(diff) : t.expUnder(-diff);
  const tags = (id, list, none) => $(id).replaceChildren(...(list.length ? list.map((m) => { const li = el("li"); li.append(el("bdi", name(m.skill)), ": ", el("bdi", t.levelTag(m.level, m.required))); return li; }) : [el("li", none, "none")]));
  tags("acquired", r.acquired, t.noAcquired); tags("missing", r.missing, t.noMissing);

  $("similar").replaceChildren(...similarJobs(JOB_MARKET_DATABASE, job.id, state).map(({ job: other, score }) => {
    const li = el("li"), info = el("div"), side = el("div"), b = el("button", t.choose, "quiet");
    b.type = "button"; b.setAttribute("aria-label", `${t.choose}: ${name(other, "title")}`);
    b.onclick = () => { state.job = other.id; renderForm(); submit(); };
    info.append(el("b", name(other, "title")), el("p", name(other, "category")));
    side.append(el("span", score + "%", "pct"), b); li.append(info, side);
    return li;
  }));
  $("skillDev").hidden = !r.showSkillDev;
  $("skillDevList").replaceChildren(...(r.missing.length ? r.missing.map((m) => {
    const li = el("li"), info = el("div");
    info.append(el("b", name(m.skill)), el("p", t.devTip(m)));
    li.append(info, el("span", m.gap >= 2 ? t.high : t.medium, m.gap >= 2 ? "below" : "close"));
    return li;
  }) : [el("li", t.noGapAdvice)]));
  const names = (list) => list.slice(0, 2).map((s) => name(s)).join(t.and);
  const core = names(job.coreSkills), first = r.missing.length ? t.planGap : t.planNoGap;
  const steps = [[first[0], first[1](r.missing.length ? names(r.missing.map((m) => m.skill)) : core)], [t.planProject[0], t.planProject[1](core, title)], [t.planApply[0], t.planApply[1](core, title)]];
  $("plan").replaceChildren(...steps.map(([head, body], i) => { const li = el("li"); li.append(el("span", t.periods[i]), el("b", head), el("p", body)); return li; }));
}
function refresh() { if (state.shown) renderReport(); }
function submit() { state.shown = true; renderReport(); $("overview").focus({ preventScroll: true }); $("overview").scrollIntoView({ block: "start" }); }
function renderAll() {
  const t = TEXT[state.lang], root = document.documentElement;
  root.lang = state.lang; root.dir = state.lang === "ar" ? "rtl" : "ltr"; root.dataset.theme = state.theme;
  document.title = t.title + " | " + t.academy;
  document.querySelectorAll("[data-t]").forEach((e) => { const v = t[e.dataset.t]; e.textContent = typeof v === "function" ? v(DATA_SUMMARY) : v; });
  $("lang").textContent = t.other; $("lang").lang = state.lang === "ar" ? "en" : "ar";
  $("theme").textContent = state.theme === "dark" ? t.light : t.dark;
  renderForm(); refresh();
}
$("form").onsubmit = (e) => { e.preventDefault(); submit(); };
$("degree").onchange = (e) => { state.degree = e.target.value; refresh(); };
$("job").onchange = (e) => { state.job = e.target.value; renderForm(); refresh(); };
$("exp").oninput = (e) => { state.experience = +e.target.value; $("expValue").textContent = years(state.experience); e.target.setAttribute("aria-valuetext", years(state.experience)); refresh(); };
$("lang").onclick = () => { state.lang = state.lang === "ar" ? "en" : "ar"; renderAll(); };
$("theme").onclick = () => { state.theme = state.theme === "dark" ? "light" : "dark"; renderAll(); };
renderAll();

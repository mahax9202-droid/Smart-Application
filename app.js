const number = (n) => String(Math.round(n * 10) / 10);
// Arabic changes the noun with the number: سنة، سنتان، سنوات، سنة.
function arabicCount(n, one, two, few, many) {
  if (n === 1) return one;
  if (n === 2) return two;
  return Number.isInteger(n) && n >= 3 && n <= 10 ? `${n} ${few}` : `${number(n)} ${many}`;
}
const yearsAr = (n) => arabicCount(n, "سنة واحدة", "سنتان", "سنوات", "سنة");
const pointsAr = (n) => arabicCount(n, "نقطة واحدة", "نقطتان", "نقاط", "نقطة");
const weeksAr = (n) => arabicCount(n, "أسبوع واحد", "أسبوعان", "أسابيع", "أسبوعاً");
const weeksAfterAr = (n) => n === 2 ? "أسبوعين" : weeksAr(n); // after a preposition
const adsAr = (n) => `${n} ${n % 100 >= 3 && n % 100 <= 10 ? "إعلانات" : n % 100 >= 11 ? "إعلاناً" : "إعلان"}`;
const yearsEn = (n) => `${number(n)} ${n === 1 ? "year" : "years"}`;
const weeksEn = (n) => `${n} ${n === 1 ? "week" : "weeks"}`;

const TEXT = {
  ar: {
    steps: ["الوظيفة", "خلفيتك", "مهاراتك", "هدفك"], step1: "ما الوظيفة التي تريدها؟", step2: "حدّثنا عن خلفيتك", step3: "ما مستوى مهاراتك؟", step4: "ما الذي تبحث عنه؟",
    step4Lead: "اختياري، ولا يغيّر نسبتك.",
    next: "التالي", back: "السابق", edit: "عدّل إجاباتك", stepOf: (a, b) => `الخطوة ${a} من ${b}`,
    minDegree: "المؤهل المطلوب غالباً", expected: "الراتب الشهري الذي تتوقعه", expectedHint: "اختياري، بالريال", region: "أين تريد أن تعمل؟", anyRegion: "كل مناطق السعودية", townIn: (town, region) => `${town} (منطقة ${region})`,
    regionPay: (n, v) => `الراتب الوسيط في إعلانات ${n}: ${v} ريال`, regionFew: (n) => `إعلانات ${n} في بياناتنا قليلة، فلا نعرض لها راتباً.`,
    startPay: "راتب البداية", startFrom: (v) => `من ${v} ريال شهرياً`, startAbout: (v) => `نحو ${v} ريال شهرياً`,
    startSource: { rule: (g, y) => `الحد الذي تعتمده وزارة الموارد البشرية لاحتساب السعودي في ${g} (${y})`, ads: (n) => `وسيط ${adsAr(n)} تقبل المبتدئين، 2022–2023`, low: (n) => `الحد الأدنى للنطاق المعتاد في ${adsAr(n)}، 2022–2023`, group: (g) => `وسيط إعلانات المبتدئين في فئة «${g}»، 2022–2023` },
    ask: {
      situation: ["ما وضعك الحالي؟", { student: "أدرس", graduate: "تخرجت حديثاً", employed: "أعمل", changing: "أغيّر مجالي" }],
      english: ["ما مستواك في الإنجليزية؟", { none: "لا أتحدثها", basic: "أساسي", good: "جيد", fluent: "طلِق" }],
      licence: ["هل لديك الترخيص المهني لهذه الوظيفة؟", { yes: "نعم", no: "ليس بعد" }],
      projects: ["هل لديك أعمال تعرضها على جهة التوظيف؟", { none: "لا", some: "عمل أو اثنان", many: "ثلاثة أو أكثر" }],
      cv: ["هل سيرتك الذاتية محدّثة؟", { yes: "نعم", no: "ليس بعد" }],
      hours: ["كم ساعة تستطيع التعلم أسبوعياً؟", { 5: "5", 10: "10", 15: "15", 20: "20" }],
    },
    payRange: (a, b) => a === b ? `نحو ${a} ريال شهرياً` : `من ${a} إلى ${b} ريال شهرياً`, payMiddle: (v) => `الوسيط ${v}`, payExpected: "توقعك", payBand: "نصف الإعلانات",
    payFrom: (n) => `${n} ${n >= 3 && n <= 10 ? "إعلانات" : "إعلاناً"} من جدارات، 2022–2023`,
    payPosition: { below: "توقعك أقل من معظم الإعلانات. يمكنك طلب راتب أعلى.", inside: "توقعك ضمن النطاق المعتاد في الإعلانات.", above: "توقعك أعلى من معظم الإعلانات. جهّز ما يبرره من خبرة وأعمال." },
    payGroup: "متوسط السعوديين في القطاع الخاص بكل سنوات الخبرة: الراتب الأساسي وبدل السكن. المرصد الوطني للعمل، الربع الثالث 2026.",
    
    payShort: (v) => `نحو ${v} ريال شهرياً`, payGroupName: (g) => `متوسط فئة «${g}» 2026`, groupPay: "متوسط الفئة 2026", adsPay: "راتب الإعلانات 2022–2023", englishShare: (n) => `تطلبها ${n}% من الإعلانات السعودية`, 
    apply: "أين تقدّم؟", applyHint: "تفتح الإعلانات المنشورة حالياً في السعودية. تأكد من موعد الإغلاق في الإعلان.", applySites: { linkedin: ["لينكدإن", "آخر 30 يوماً"], bayt: ["بيت.كوم", "وظائف في السعودية"], jadarat: ["جدارات", (j) => `ابحث فيها عن «${j}»`] }, newTab: "يفتح في صفحة جديدة", aboutData: "عن البيانات",
    checks: "قبل أن تقدّم",
    check: {
      english: { ok: ["الإنجليزية جاهزة", "اذكر مستواك في السيرة."], todo: ["طوّر الإنجليزية", "ركّز على مفردات مجالك والمقابلات."] },
      licence: { ok: ["لديك الترخيص المهني", "أرفقه مع طلب التقديم."], todo: ["احصل على الترخيص المهني", "ابدأ به مبكراً، فمعظم الجهات تطلبه قبل التعيين."] },
      projects: { ok: ["لديك أعمال تعرضها", "ضع أقربها إلى الوظيفة أولاً."], todo: ["جهّز عملاً واحداً تعرضه", "مشروع صغير مكتمل يوضح مستواك أكثر من وصفه."] },
      cv: { ok: ["سيرتك محدّثة", "عدّل ملخصها ليناسب كل وظيفة."], todo: ["حدّث سيرتك الذاتية", "أضف المهارات التي وصلت فيها إلى المستوى المطلوب."] },
    },
    tips: { student: ["وأنت تدرس", "اختر تدريباً تعاونياً قريباً من هذه الوظيفة."], graduate: ["لحديثي التخرج", "اطّلع على برنامج «تمهير» للتدريب على رأس العمل، وتأكد من شروطه."], employed: ["وأنت تعمل", "اطلب مهمة في عملك الحالي تستخدم إحدى المهارات الناقصة."], changing: ["عند تغيير المجال", "ابدأ سيرتك بالمهارات المشتركة بين مجالك السابق وهذه الوظيفة."] },
    newJob: (n) => `وظيفة حديثة، متطلباتها من ${n} إعلاناً (2026).`,
    byPrompting: (n) => `متطلباتها من ${n} إعلاناً لوظائف ذكاء اصطناعي تطلب كتابة الأوامر (2026).`,
    pace: (h) => `الخطة على أساس ${h} ${h <= 10 ? "ساعات" : "ساعة"} أسبوعياً.`, 
    chartYears: "الراتب حسب الخبرة", chartAge: "متوسط الأجر حسب العمر", chartDegree: "متوسط الأجر حسب المؤهل", officialHint: "السعوديون، الربع الثالث 2026، الهيئة العامة للإحصاء", tipWomen: (v) => `النساء: ${v} ريال`, tipMen: (v) => `الرجال: ${v} ريال`, chartRegions: "الراتب حسب المنطقة", chartAllJobs: "ريال شهرياً", yearsLabel: { 0: "بدون خبرة", 2: "2–3 سنوات", 4: "4–6 سنوات", "7+": "7 سنوات فأكثر" },
    salaryHint: (n) => `الشريط: نصف الإعلانات. الخط: الوسيط.${n}`, noRange: "لا توجد إعلانات سعودية كافية في هذا المجال لتحديد نطاق.", groupsNote: "متوسط السعوديين في القطاع الخاص، الربع الثالث 2026: ", groupItem: (g, v) => `${g} ${v} ريال`, allNote: (all, mid) => `متوسط السعوديين في القطاع الخاص ${all} ريال، ونصفهم يتقاضون ${mid} ريال أو أقل (الربع الثالث 2026).`, saudiAds: "إعلانات جدارات", kpiSaudi: "إعلانات سعودية", tipMiddle: (v) => `الراتب الوسيط: ${v} ريال`, tipRange: (a, b) => `نصف الإعلانات بين ${a} و${b} ريال`, tipAds: (n) => `إعلانات جدارات: ${n}`,
    jobSearch: "ابحث عن وظيفة", jobCount: (n) => n === 0 ? "لا توجد وظيفة بهذا الاسم. جرّب كلمة أخرى." : `الوظائف المطابقة: ${n}`,
    print: "اطبع أو احفظ PDF", copy: "انسخ الملخص", copied: "تم النسخ", copyFailed: "تعذر النسخ", saved: "إجاباتك محفوظة على جهازك فقط.", reset: "ابدأ من جديد",
    boost: (s, level, a, b) => `طوّر «${s}» إلى المستوى ${level} لتصل إلى ${b}%.`,
    licence: "تتطلب عادةً ترخيصاً مهنياً.", more: "اعرض 10 وظائف", less: "اعرض 3 فقط",
    summary: (j, n, m) => `نتيجتي لوظيفة ${j}: ${n}%${m ? `. مهارات أعمل على تطويرها: ${m}` : ""}`,
    compareTitle: "قارن بين وظيفتين", firstJob: "الوظيفة الأولى", secondJob: "الوظيفة الثانية", yourScore: "نتيجتك", notYet: "احسب جاهزيتك أولاً", topOnly: (n) => ` أعلى ${n} وظيفة.`,
    views: "أقسام التطبيق", viewAssess: "جاهزيتي", viewMarket: "سوق العمل",
    modeLabel: "طريقة إدخال البيانات", modeQuestions: "أجب عن الأسئلة", modeResume: "ارفع سيرتك الذاتية",
    dropTitle: "اختر ملف سيرتك الذاتية أو اسحبه إلى هنا", dropHint: "PDF أو DOCX أو TXT، حتى 10 ميجابايت", pasteTitle: "أو الصق نص السيرة", pasteLabel: "نص السيرة الذاتية", pasteButton: "اقرأ النص",
    privacy: "تُقرأ سيرتك على جهازك ولا تُرفع.", reading: "جارٍ قراءة السيرة…",
    resumeDone: (n, picked) => `وجدنا ${n === 1 ? "مهارة واحدة" : n === 2 ? "مهارتين" : n <= 10 ? `${n} مهارات` : `${n} مهارة`} وعبّأنا الأسئلة${picked ? "، واخترنا أقرب وظيفة لها" : ""}. راجع الإجابات ثم اضغط «احسب جاهزيتي».`,
    resumeGuess: "المهارات التي لم تذكر السيرة مستواها وضعناها عند 3.", resumeNoYears: "لم نجد سنوات الخبرة، فأدخلها بنفسك.", resumeNoDegree: "لم نجد المؤهل العلمي، فاختره بنفسك.",
    resumeErrors: { type: "هذا النوع غير مدعوم. استخدم ملف PDF أو DOCX أو TXT.", size: "الملف أكبر من 10 ميجابايت.", empty: "لم نجد نصاً في الملف. قد يكون صورة ممسوحة ضوئياً، فالصق النص بدلاً من ذلك.", unreadable: "تعذرت قراءة الملف. الصق نص السيرة بدلاً من ذلك.", noSkills: "لم نجد مهارات نعرفها في السيرة. أجب عن الأسئلة أدناه." },
    marketTitle: "سوق العمل بالأرقام", marketHint: "اضغط على وظيفة لتقيس جاهزيتك لها.", fieldFilter: "المجال", allFields: "كل المجالات",
    kpiPostings: "إعلانات محللة", kpiJobs: "وظائف", kpiSkill: "المهارة الأكثر طلباً", kpiSalary: "أعلى راتب وسيط",
    chartDemand: "الوظائف الأكثر إعلاناً", chartSalary: "الراتب الشهري بالريال", chartSkills: "المهارات الأكثر طلباً", chartSkillsHint: "نسبة الإعلانات التي تذكرها",
    tipPostings: (n) => `الإعلانات: ${n}`, tipExperience: (n) => `الخبرة المطلوبة عادةً: ${yearsAr(n)}`, tipPick: "اضغط لتقييم جاهزيتك", tipSkill: (n) => `مذكورة في ${n}% من الإعلانات`, pickJob: (j, n) => `${j}، الإعلانات: ${n}. قيّم جاهزيتك لها`,
    tableTitle: "كل الوظائف في جدول", jobColumn: "الوظيفة", experienceNeeded: "الخبرة المطلوبة عادةً", tableSkills: "أهم المهارات",
    skip: "انتقل إلى النموذج",
    title: "التطبيق الذكي", tagline: "نقيس جاهزيتك، ونوضح لك ما تطوره وأين تقدّم.",
    dark: "الوضع الداكن", light: "الوضع الفاتح", other: "English",
    examples: "أمثلة جاهزة", degree: "المؤهل العلمي", job: "الوظيفة المستهدفة", experience: "سنوات الخبرة",
    skills: "المهارات", scaleHint: "من 0 (لا يوجد) إلى 5 (خبير)", levels: ["لا يوجد", "مبتدئ", "معرفة أساسية", "متوسط", "متقدم", "خبير"],
    evaluate: "احسب جاهزيتي", 
    overview: "جاهزيتك لوظيفة", growth: "مقياس إمكانات النمو",
    status: { excellent: "تطابق ممتاز — أنت مؤهل تماماً لهذه الوظيفة", close: "أنت قريب جداً من التأهل لهذه الوظيفة" },
    below: (n) => n >= 50 ? "لديك أساس جيد لهذه الوظيفة" : "هذه نقطة بدايتك لهذه الوظيفة",
    weeksNeeded: (n) => `تحتاج إلى حوالي ${weeksAfterAr(n)} من التطوير لتصبح جاهزاً`, ready: "أنت جاهز للتقديم الآن.",
    skillFit: "توافق المهارات", expFit: "فرق الخبرة", eduFit: "المؤهل العلمي", deltaOver: (n) => n ? `أعلى بمقدار ${n === 2 ? "سنتين" : yearsAr(n)}` : "مطابقة للمطلوب", deltaUnder: (n) => `أقل بمقدار ${n === 2 ? "سنتين" : yearsAr(n)}`, eduMet: "يفي بالمطلوب", eduBelow: "أقل من المطلوب غالباً",
    alignment: "تفاصيل الحساب", category: "المجال", salary: "الراتب", demand: "الطلب", anyDegree: "غير محدد غالباً",
    expCompare: "مقارنة سنوات الخبرة", required: "المطلوب عادةً", yours: "خبرتك",
    expOver: (n) => n ? `خبرتك تزيد عن المطلوب بمقدار ${n === 2 ? "سنتين" : yearsAr(n)}.` : "خبرتك تساوي المطلوب.", expUnder: (n) => `ينقصك ${yearsAr(n)} من الخبرة المطلوبة عادةً.`,
    acquired: "مهارات لديك", missing: "تحتاج إلى تطوير", noAcquired: "لم تصل أي مهارة إلى المستوى المطلوب بعد", noMissing: "لا توجد فجوات في المهارات الأساسية", levelTag: (a, b) => `${a} من ${b}`,
    similar: "وظائف مشابهة", choose: "اختر",
    skillDev: "مهارات ننصح بتطويرها", high: "أولوية عالية", medium: "أولوية متوسطة", noGapAdvice: "مهاراتك تفي بالمطلوب. ركّز على زيادة خبرتك العملية.",
    devTip: (m) => `من المستوى ${m.level} إلى ${m.required}، نحو ${weeksAfterAr(m.weeks)}`,
    plan: "خطة التعلم", and: " و", periods: ["الأسبوعان 1–2", "الأسبوعان 3–4", "الأسبوع 5 وما بعده"],
    planGap: ["سد الفجوات الأساسية", (s) => `ابدأ بـ ${s}، وخصص لها وقتاً يومياً مع تمارين عملية.`], planNoGap: ["تعميق المهارات", (s) => `عزّز مستواك في ${s} بحل مشكلات أكثر تقدماً.`],
    planProject: ["بناء مشروع عملي", (s, j) => `نفّذ مشروعاً يشبه عمل ${j} ويستخدم ${s}، وانشره في معرض أعمالك.`],
    planApply: ["الاستعداد للتقديم", (s, j) => `حدّث سيرتك الذاتية وملفك في لينكدإن، وتدرّب على أسئلة مقابلات ${j}.`],
    source: (d) => `المتطلبات: ${d.raw_rows.toLocaleString("en")} إعلان من لينكدإن (2023–2024، ومعظمها في أمريكا) قبل التنظيف، وإعلانات الذكاء الاصطناعي من 12 دولة (2026). الرواتب: إعلانات جدارات (أواخر 2022 وبداية 2023، وكثير منها للمبتدئين)، وقرارات التوطين (2021–2026)، ومتوسطات الأجور الرسمية للربع الثالث 2026. مستويات المهارات ومدد التعلم تقديرات.`,
  },
  en: {
    steps: ["Job", "Background", "Skills", "Goal"], step1: "Which job do you want?", step2: "Tell us about your background", step3: "How strong are your skills?", step4: "What are you looking for?",
    step4Lead: "Optional. Does not change your percentage.",
    next: "Next", back: "Back", edit: "Edit your answers", stepOf: (a, b) => `Step ${a} of ${b}`,
    minDegree: "Degree usually asked for", expected: "Monthly salary you expect", expectedHint: "Optional, in riyals", region: "Where do you want to work?", anyRegion: "All of Saudi Arabia", townIn: (town, region) => `${town} (${region} region)`,
    regionPay: (n, v) => `Median salary in ads from ${n}: SAR ${v}`, regionFew: (n) => `Our data has few ads from ${n}, so no salary is shown for it.`,
    startPay: "Starting salary", startFrom: (v) => `From SAR ${v} a month`, startAbout: (v) => `About SAR ${v} a month`,
    startSource: { rule: (g, y) => `The Ministry of Human Resources minimum for counting a Saudi employee: ${g} (${y})`, ads: (n) => `Median of ${n} ads open to beginners, 2022–2023`, low: (n) => `Lower end of the usual range in ${n} ads, 2022–2023`, group: (g) => `Median of beginner ads for “${g}”, 2022–2023` },
    ask: {
      situation: ["Where are you now?", { student: "Studying", graduate: "Recent graduate", employed: "Working", changing: "Changing field" }],
      english: ["How good is your English?", { none: "None", basic: "Basic", good: "Good", fluent: "Fluent" }],
      licence: ["Do you have the professional licence for this job?", { yes: "Yes", no: "Not yet" }],
      projects: ["Do you have work to show an employer?", { none: "No", some: "One or two pieces", many: "Three or more" }],
      cv: ["Is your CV up to date?", { yes: "Yes", no: "Not yet" }],
      hours: ["How many hours can you study each week?", { 5: "5", 10: "10", 15: "15", 20: "20" }],
    },
    payRange: (a, b) => a === b ? `About SAR ${a} a month` : `SAR ${a} to ${b} a month`, payMiddle: (v) => `Median ${v}`, payExpected: "You expect", payBand: "Half of the ads",
    payFrom: (n) => `${n} Jadarat ads, 2022–2023`,
    payPosition: { below: "You expect less than most ads offer. You can ask for more.", inside: "What you expect is within the usual range.", above: "You expect more than most ads offer. Prepare the experience and work that support it." },
    payGroup: "Average for Saudis in the private sector at every experience level: basic salary and housing. National Labor Observatory, third quarter of 2026.",
    
    payShort: (v) => `About SAR ${v} a month`, payGroupName: (g) => `Average for “${g}”, 2026`, groupPay: "Group average 2026", adsPay: "Salary in ads, 2022–2023", englishShare: (n) => `Asked for in ${n}% of Saudi ads`, 
    apply: "Where to apply", applyHint: "Opens the ads posted now in Saudi Arabia. Check the closing date in the ad.", applySites: { linkedin: ["LinkedIn", "Last 30 days"], bayt: ["Bayt.com", "Jobs in Saudi Arabia"], jadarat: ["Jadarat", (j) => `Search there for “${j}”`] }, newTab: "opens in a new page", aboutData: "About the data",
    checks: "Before you apply",
    check: {
      english: { ok: ["Your English is ready", "State your level in your CV."], todo: ["Improve your English", "Focus on the vocabulary of your field and on interviews."] },
      licence: { ok: ["You have the professional licence", "Attach it to your application."], todo: ["Get the professional licence", "Start early, because most employers need it before hiring."] },
      projects: { ok: ["You have work to show", "Put the piece closest to the job first."], todo: ["Prepare one piece of work to show", "A small finished project shows your level better than a description."] },
      cv: { ok: ["Your CV is up to date", "Adjust its summary for each job."], todo: ["Update your CV", "Add the skills that have reached the required level."] },
    },
    tips: { student: ["While you study", "Choose co-op training close to this job."], graduate: ["For recent graduates", "Look at the Tamheer on-the-job training programme and check its conditions."], employed: ["While you work", "Ask for a task in your current job that uses one of the missing skills."], changing: ["When changing field", "Open your CV with the skills your old field shares with this job."] },
    newJob: (n) => `A new kind of job. Requirements from ${n} ads (2026).`,
    byPrompting: (n) => `Requirements from ${n} AI job ads that ask for prompt writing (2026).`,
    pace: (h) => `The plan assumes ${h} hours a week.`, 
    chartYears: "Salary by experience", chartAge: "Average wage by age", chartDegree: "Average wage by degree", officialHint: "Saudis, third quarter of 2026, GASTAT", tipWomen: (v) => `Women: SAR ${v}`, tipMen: (v) => `Men: SAR ${v}`, chartRegions: "Salary by region", chartAllJobs: "Riyals a month", yearsLabel: { 0: "No experience", 2: "2–3 years", 4: "4–6 years", "7+": "7 years or more" },
    salaryHint: (n) => `Bar: half of the ads. Line: the median.${n}`, noRange: "There are not enough Saudi ads in this field to give a range.", groupsNote: "Average for Saudis in the private sector, third quarter of 2026: ", groupItem: (g, v) => `${g} SAR ${v}`, allNote: (all, mid) => `Saudis in the private sector earn SAR ${all} on average, and half of them earn SAR ${mid} or less (third quarter of 2026).`, saudiAds: "Jadarat ads", kpiSaudi: "Saudi ads", tipMiddle: (v) => `Median salary: SAR ${v}`, tipRange: (a, b) => `Half of the ads are between SAR ${a} and ${b}`, tipAds: (n) => `Jadarat ads: ${n}`,
    jobSearch: "Search for a job", jobCount: (n) => n === 0 ? "No job with that name. Try another word." : `Matching jobs: ${n}`,
    print: "Print or save as PDF", copy: "Copy summary", copied: "Copied", copyFailed: "Could not copy", saved: "Your answers stay on this device.", reset: "Start over",
    boost: (s, level, a, b) => `Bring “${s}” to level ${level} to reach ${b}%.`,
    licence: "Usually needs a professional licence.", more: "Show 10 jobs", less: "Show only 3",
    summary: (j, n, m) => `My score for ${j}: ${n}%${m ? `. Skills I am developing: ${m}` : ""}`,
    compareTitle: "Compare two jobs", firstJob: "First job", secondJob: "Second job", yourScore: "Your score", notYet: "Check your readiness first", topOnly: (n) => ` Top ${n} jobs.`,
    views: "App sections", viewAssess: "My readiness", viewMarket: "Job market",
    modeLabel: "How to enter your details", modeQuestions: "Answer the questions", modeResume: "Upload your resume",
    dropTitle: "Choose your resume or drop it here", dropHint: "PDF, DOCX or TXT, up to 10 MB", pasteTitle: "Or paste the resume text", pasteLabel: "Resume text", pasteButton: "Read the text",
    privacy: "Your resume is read on your device and never uploaded.", reading: "Reading your resume…",
    resumeDone: (n, picked) => `We found ${n} ${n === 1 ? "skill" : "skills"}${picked ? ", filled in the questions and picked the closest job" : " and filled in the questions"}. Review the answers, then press “Check my readiness”.`,
    resumeGuess: "Skills with no level in the resume are set to 3.", resumeNoYears: "We could not find your years of experience, so please enter them.", resumeNoDegree: "We could not find your education level, so please choose it.",
    resumeErrors: { type: "This file type is not supported. Use PDF, DOCX or TXT.", size: "The file is larger than 10 MB.", empty: "We found no text in the file. It may be a scanned image, so paste the text instead.", unreadable: "We could not read the file. Paste the resume text instead.", noSkills: "We found no skills we know in the resume. Answer the questions below." },
    marketTitle: "The job market in numbers", marketHint: "Press a job to check your readiness for it.", fieldFilter: "Field", allFields: "All fields",
    kpiPostings: "Ads analysed", kpiJobs: "Jobs", kpiSkill: "Most requested skill", kpiSalary: "Highest median salary",
    chartDemand: "Most advertised jobs", chartSalary: "Monthly salary in riyals", chartSkills: "Most requested skills", chartSkillsHint: "Share of ads that mention it",
    tipPostings: (n) => `Postings: ${n}`, tipExperience: (n) => `Experience usually required: ${yearsEn(n)}`, tipPick: "Press to check your readiness", tipSkill: (n) => `Mentioned in ${n}% of postings`, pickJob: (j, n) => `${j}, ${n} postings. Check your readiness for it`,
    tableTitle: "All jobs in a table", jobColumn: "Job", experienceNeeded: "Experience usually required", tableSkills: "Top skills",
    skip: "Skip to the form",
    title: "Smart Application", tagline: "See how ready you are, what to develop and where to apply.",
    dark: "Dark mode", light: "Light mode", other: "العربية",
    examples: "Examples", degree: "Education level", job: "Target job", experience: "Years of experience",
    skills: "Skills", scaleHint: "From 0 (none) to 5 (expert)", levels: ["None", "Novice", "Familiar", "Intermediate", "Advanced", "Expert"],
    evaluate: "Check my readiness", 
    overview: "Your readiness for", growth: "Growth potential meter",
    status: { excellent: "Excellent Match — You are highly qualified for this job.", close: "You are close to being qualified for this job." },
    below: (n) => n >= 50 ? "You have a good base for this job" : "This is your starting point for this job",
    weeksNeeded: (n) => `You need about ${weeksEn(n)} of development to become ready`, ready: "You are ready to apply now.",
    skillFit: "Skill fit", expFit: "Experience difference", eduFit: "Education", deltaOver: (n) => n ? `${yearsEn(n)} above` : "Meets requirement", deltaUnder: (n) => `${yearsEn(n)} below`, eduMet: "Meets requirement", eduBelow: "Below what is usually asked",
    alignment: "How it is calculated", category: "Field", salary: "Salary", demand: "Demand", anyDegree: "Often not stated",
    expCompare: "Experience comparison", required: "Usually required", yours: "Your experience",
    expOver: (n) => n ? `You have ${yearsEn(n)} more than required.` : "Your experience meets the requirement.", expUnder: (n) => `You are ${yearsEn(n)} short of what is usually required.`,
    acquired: "Skills you have", missing: "To develop", noAcquired: "No skill has reached the required level yet", noMissing: "No gaps in the core skills", levelTag: (a, b) => `${a} of ${b}`,
    similar: "Similar jobs", choose: "Choose",
    skillDev: "Skills we recommend developing", high: "High priority", medium: "Medium priority", noGapAdvice: "Your skills meet the requirement. Focus on gaining practical experience.",
    devTip: (m) => `Level ${m.level} to ${m.required}, about ${weeksEn(m.weeks)}`,
    plan: "Learning plan", and: " and ", periods: ["Weeks 1–2", "Weeks 3–4", "Week 5 onwards"],
    planGap: ["Close the main gaps", (s) => `Start with ${s}. Practise a little every day with hands-on exercises.`], planNoGap: ["Deepen your skills", (s) => `Strengthen ${s} with more advanced problems.`],
    planProject: ["Build a practical project", (s, j) => `Complete a project based on real ${j} work, using ${s}, and add it to your portfolio.`],
    planApply: ["Prepare to apply", (s, j) => `Update your CV and LinkedIn profile, and practise ${j} interview questions.`],
    source: (d) => `Requirements: ${d.raw_rows.toLocaleString("en")} LinkedIn ads before cleaning (2023–2024, mostly in the US), and AI job ads from 12 countries (2026). Salaries: Jadarat ads (late 2022 and early 2023, many for beginners), Saudization decisions (2021–2026) and official wage averages (third quarter of 2026). Skill levels and learning times are estimates.`,
  },
};
const PRESETS = [
  { ar: "خبير", en: "Experienced", degree: "master", job: "ml-engineer", experience: 5, offset: 0 },
  { ar: "قريب من الجاهزية", en: "Nearly ready", degree: "bachelor", job: "data-analyst", experience: 2, offset: -1 },
  { ar: "حديث تخرج", en: "New graduate", degree: "bachelor", job: "data-scientist", experience: 0, offset: -2 },
];
// Extra questions. They add advice and never change the score.
const CHOICES = [
  { id: "situation", step: 2, icon: "user" }, { id: "english", step: 2, icon: "chat" }, { id: "licence", step: 2, icon: "badge", only: (job) => job.licensed },
  { id: "hours", step: 4, icon: "clock" }, { id: "projects", step: 4, icon: "briefcase" }, { id: "cv", step: 4, icon: "file" },
];
const LAST_STEP = 4, TEETH = 50;
const fresh = () => ({ degree: "bachelor", job: JOB_MARKET_DATABASE[0].id, experience: 0, skills: {}, situation: null, english: null, licence: null, projects: null, cv: null, expected: null, region: "", hours: 10, chosen: false });
const ANSWERS = Object.keys(fresh());
const state = { lang: "ar", theme: "dark", ...fresh(), step: 1, shown: false, mode: "questions", resume: null, moreJobs: false };
// Answers stay in this browser. Storage can be blocked, and then the app works without saving.
function save() { try { localStorage.setItem("smart-application", JSON.stringify(Object.fromEntries(["lang", "theme", ...ANSWERS].map((k) => [k, state[k]])))); } catch (error) { /* not saved */ } }
function restore() {
  try {
    const kept = JSON.parse(localStorage.getItem("smart-application")) || {};
    if (JOB_MARKET_DATABASE.some((j) => j.id === kept.job) && EDUCATION_LEVELS.some((e) => e.id === kept.degree)) Object.assign(state, kept);
  } catch (error) { /* start with empty answers */ }
}
const $ = (id) => document.getElementById(id);
const currentJob = () => JOB_MARKET_DATABASE.find((j) => j.id === state.job);
const payFor = (job) => SAUDI_PAY.jobs[job.id];
const plain = (n) => n.toLocaleString("en");
const name = (o, key = "name") => o[state.lang === "ar" ? key + "Ar" : key];
const years = (n) => state.lang === "ar" ? (n === 0 ? "بدون خبرة" : yearsAr(n)) : yearsEn(n);
function el(tag, text, cls) { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; }
function icon(id) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  svg.setAttribute("class", "icon"); svg.setAttribute("aria-hidden", "true"); use.setAttribute("href", "#i-" + id); svg.append(use);
  return svg;
}
function fact(label, value) { const d = el("div"); d.append(el("dt", label), el("dd", value)); return d; }

function jobGroups(jobs, selected) {
  const groups = {};
  jobs.forEach((j) => {
    const key = name(j, "category");
    if (!groups[key]) { groups[key] = el("optgroup"); groups[key].label = key; }
    groups[key].append(new Option(name(j, "title"), j.id, false, j.id === selected));
  });
  return Object.values(groups);
}
function fieldOptions(selected) {
  return [["all", TEXT[state.lang].allFields], ...new Map(JOB_MARKET_DATABASE.map((j) => [j.category, name(j, "category")]))].map(([id, label]) => new Option(label, id, false, id === selected));
}
// The chosen job always stays in the list, so searching never changes the answer by itself.
function renderJobs() {
  const word = plainText($("jobSearch").value.trim());
  const hits = JOB_MARKET_DATABASE.filter((j) => plainText(`${j.title} ${j.titleAr} ${j.category} ${j.categoryAr}`).includes(word));
  $("job").replaceChildren(...jobGroups(JOB_MARKET_DATABASE.filter((j) => hits.includes(j) || j.id === state.job), state.job));
  $("jobCount").textContent = word ? TEXT[state.lang].jobCount(hits.length) : "";
}
// The newest official average for the group the job belongs to. It exists for every job.
const groupPay = (job) => TEXT[state.lang].payShort(plain(SAUDI_PAY.groups[payFor(job).group].pay));
const adsPay = (job) => payFor(job).mid ? TEXT[state.lang].payShort(plain(payFor(job).mid)) : "–";
// What a beginner can expect, and where the number comes from.
function startPay(job) {
  const t = TEXT[state.lang], { start, group } = payFor(job), rule = SAUDI_PAY.rules[start.rule];
  const source = rule ? t.startSource.rule(name(rule), rule.year) : start.from === "group" ? t.startSource.group(name(SAUDI_PAY.groups[group])) : t.startSource[start.from](start.ads);
  return { text: (rule ? t.startFrom : t.startAbout)(plain(start.pay)), source };
}
function renderRegions() {
  const t = TEXT[state.lang], regions = SAUDI_PAY.byRegion, { towns } = SAUDI_PAY, town = towns.find((p) => p.name === state.region);
  const regionOf = (id) => regions.find((r) => r.name === id), chosen = regionOf(town ? town.region : state.region);
  $("region").replaceChildren(new Option(t.anyRegion, ""), ...towns.map((p) => new Option(t.townIn(name(p), name(regionOf(p.region))), p.name, false, p.name === state.region)), ...regions.map((r) => new Option(name(r), r.name, false, r.name === state.region)));
  $("regionNote").textContent = !chosen ? "" : chosen.mid ? t.regionPay(name(chosen), plain(chosen.mid)) : t.regionFew(name(chosen));
}
const degreeName = (job) => { const e = EDUCATION_LEVELS.find((x) => x.id === job.minDegree); return e ? name(e) : TEXT[state.lang].anyDegree; };

const degreeMet = (job) => { const at = (id) => EDUCATION_LEVELS.findIndex((e) => e.id === id); return at(state.degree) >= at(job.minDegree); };

function choiceBox(choice) {
  const t = TEXT[state.lang], [question, options] = t.ask[choice.id], box = el("fieldset"), legend = el("legend"), list = el("div", undefined, "options");
  legend.append(icon(choice.icon), question);
  Object.entries(options).forEach(([value, text]) => {
    const label = el("label"), input = el("input");
    Object.assign(input, { type: "radio", name: choice.id, value, checked: String(state[choice.id]) === value });
    input.onchange = () => { state[choice.id] = choice.id === "hours" ? +value : value; refresh(); };
    label.append(input, el("span", text)); list.append(label);
  });
  box.append(legend, list);
  return box;
}

function renderForm() {
  const t = TEXT[state.lang], job = currentJob();
  renderJobs();
  renderRegions();
  const start = startPay(job), first = fact(t.startPay, start.text);
  first.className = "start"; first.append(el("dd", start.source, "hint"));
  $("jobCard").replaceChildren(first,
    fact(t.payGroupName(name(SAUDI_PAY.groups[payFor(job).group])), groupPay(job)),
    fact(t.experienceNeeded, years(job.requiredExperience)),
    fact(t.tableSkills, job.coreSkills.slice(0, 3).map((s) => name(s)).join(state.lang === "ar" ? "، " : ", ")));
  $("degree").replaceChildren(...EDUCATION_LEVELS.map((e) => new Option(name(e), e.id, false, e.id === state.degree)));
  $("exp").value = state.experience; $("exp").style.setProperty("--p", (state.experience / 12) * 100 + "%");
  $("expValue").textContent = years(state.experience);
  $("exp").setAttribute("aria-valuetext", years(state.experience));
  [2, 4].forEach((step) => $("choices" + step).replaceChildren(...CHOICES.filter((c) => c.step === step && (!c.only || c.only(job))).map(choiceBox)));
  $("expected").value = state.expected ? plain(state.expected) : "";
  $("presets").replaceChildren(...PRESETS.map((p) => {
    const b = el("button", p[state.lang], "quiet");
    b.type = "button";
    b.onclick = () => {
      Object.assign(state, { chosen: true, degree: p.degree, job: p.job, experience: p.experience, skills: {} });
      currentJob().coreSkills.forEach((s) => { state.skills[s.name] = s.requiredLevel + p.offset; });
      $("jobSearch").value = ""; renderForm(); submit();
    };
    return b;
  }));
  $("skills").replaceChildren(...job.coreSkills.map((skill, i) => {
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

function renderStep() {
  const t = TEXT[state.lang], waiting = state.mode === "resume" && $("questions").hidden;
  document.querySelectorAll("[data-step]").forEach((s) => { s.hidden = +s.dataset.step !== state.step; });
  $("steps").replaceChildren(...t.steps.map((label, i) => {
    const li = el("li"), b = el("button", label), n = i + 1;
    b.type = "button"; b.setAttribute("aria-label", `${t.stepOf(n, LAST_STEP)}: ${label}`); b.onclick = () => goTo(n);
    if (n === state.step) li.setAttribute("aria-current", "step"); else if (n < state.step) li.className = "done";
    li.append(b);
    return li;
  }));
  $("back").hidden = state.step === 1;
  $("next").hidden = state.step === 1 && waiting;
  $("nextText").textContent = state.step === LAST_STEP ? t.evaluate : t.next;
}
function goTo(step) {
  state.step = step; renderStep(); scrollTo(0, 0);
  document.querySelector(`[data-step="${step}"] h2`).focus({ preventScroll: true });
}

// The gauge is a woven ring: each tooth is two percent.
function drawRing() {
  const shape = (d, i, cls) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); p.setAttribute("transform", `rotate(${(i * 360) / TEETH} 60 60)`); p.setAttribute("class", cls); return p; };
  $("ring").replaceChildren(...Array.from({ length: TEETH }, (_, i) => [shape("M56.6 13 60 2l3.400 11z", i, "out"), shape("M57.200 15h5.600L60 21z", i, "in")]).flat());
}
function lightRing(score) { [...$("ring").children].forEach((p, i) => p.classList.toggle("on", Math.floor(i / 2) < Math.round((score / 100) * TEETH))); }
let counting = 0;
function countTo(target) {
  cancelAnimationFrame(counting);
  const from = parseInt($("score").textContent, 10) || 0, start = performance.now();
  const show = (n) => { $("score").textContent = n + "%"; lightRing(n); };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) { show(target); return; }
  const step = (now) => {
    const p = Math.min(Math.max(0, now - start) / 800, 1);
    show(Math.round(from + (target - from) * (1 - (1 - p) ** 3)));
    if (p < 1) counting = requestAnimationFrame(step);
  };
  counting = requestAnimationFrame(step);
}

function renderPay(job) {
  const t = TEXT[state.lang], pay = payFor(job), start = startPay(job), out = [el("p", `${t.startPay}: ${start.text}`, "pay-main"), el("p", start.source, "hint"),
    el("h3", t.payGroupName(name(SAUDI_PAY.groups[pay.group]))), el("p", groupPay(job)), el("p", t.payGroup, "hint")];
  if (pay.mid) {
    const most = Math.max(pay.high, state.expected || 0) * 1.15, at = (n) => (n / most) * 100 + "%";
    const bar = el("div", undefined, "scale-pay"), band = el("i"), middle = el("i", undefined, "mid"), key = el("ul", undefined, "key");
    band.style.insetInlineStart = at(pay.low); band.style.width = `max(6px, ${((pay.high - pay.low) / most) * 100}%)`; middle.style.insetInlineStart = at(pay.mid); bar.append(band, middle);
    const entry = (cls, text) => { const li = el("li"); li.append(el("i", undefined, cls), text); key.append(li); };
    entry("", t.payBand); entry("mid", t.payMiddle(plain(pay.mid)));
    if (state.expected) { const want = el("i", undefined, "want"); want.style.insetInlineStart = at(state.expected); bar.append(want); entry("want", `${t.payExpected} ${plain(state.expected)}`); }
    bar.setAttribute("aria-hidden", "true");
    out.push(el("h3", t.adsPay), el("p", t.payRange(plain(pay.low), plain(pay.high))), bar, key);
    const position = payPosition(pay, state.expected);
    if (position !== "unknown") out.push(el("p", t.payPosition[position]));
    out.push(el("p", t.payFrom(pay.ads), "hint"));
  }
  $("pay").replaceChildren(...out);
}
// Each link opens a live search on the site itself, so the ads shown there are the ones open now.
function renderApply(job) {
  const t = TEXT[state.lang];
  $("apply").replaceChildren(...applyLinks(job, state.region, SAUDI_PAY.towns).map(({ id, url }) => {
    const li = el("li"), a = el("a"), [site, note] = t.applySites[id];
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    a.append(el("b", site), el("span", typeof note === "function" ? note(name(job, "title")) : note), icon("out"), el("span", `(${t.newTab})`, "sr")); li.append(a);
    return li;
  }));
}
function renderChecks(job) {
  const t = TEXT[state.lang], pay = payFor(job);
  const row = (symbol, cls, [title, text], extra) => { const li = el("li", undefined, cls); li.append(icon(symbol), el("b", title), el("p", [text, extra].filter(Boolean).join(" "))); return li; };
  const rows = applicationChecks(job, state).map((c) => row(c.ok ? "check" : "up", c.ok ? "ok" : "", t.check[c.id][c.ok ? "ok" : "todo"], c.id === "english" && pay.english !== undefined && t.englishShare(pay.english) + "."));
  if (state.situation) rows.push(row("route", "tip", t.tips[state.situation]));
  $("checksBox").hidden = !rows.length; $("checks").replaceChildren(...rows);
}

function renderReport() {
  const t = TEXT[state.lang], job = currentJob(), r = evaluateMatch(job, state), weeks = paceWeeks(r.weeks, state.hours);
  const diff = state.experience - job.requiredExperience, title = name(job, "title");
  $("form").hidden = true; $("report").hidden = false;
  countTo(r.score);
  $("overviewJob").textContent = title;
  $("status").textContent = r.status === "below" ? t.below(r.score) : t.status[r.status]; $("status").className = r.status;
  $("growthFill").style.width = (r.weeks ? r.score : 100) + "%";
  $("growthText").textContent = r.weeks ? `${t.weeksNeeded(weeks)}` : t.ready;
  $("facts").replaceChildren(...[[t.skillFit, Math.round(r.skillScore) + "%"], [t.expFit, diff >= 0 ? t.deltaOver(diff) : t.deltaUnder(-diff)], [t.eduFit, degreeMet(job) ? t.eduMet : t.eduBelow]].map(([label, value]) => fact(label, value)));
  $("parts").replaceChildren(...[[t.skills, r.parts.skills, 65], [t.experience, r.parts.experience, 25], [t.degree, r.parts.education, 10]].map(([label, got, of]) => fact(label, `${number(got)} / ${of}`)));
  const boost = biggestBoost(job, state);
  $("boost").hidden = !boost;
  if (boost) $("boost").replaceChildren(icon("trend"), el("span", t.boost(name(boost.skill), boost.required, boost.from, boost.to)));

  $("roleTitle").textContent = title;
  $("roleFacts").replaceChildren(fact(t.category, name(job, "category")), fact(t.demand, name(job, "marketDemand")), fact(t.minDegree, degreeName(job)));
  $("licence").hidden = !job.licensed && !job.year;
  $("licence").textContent = job.year ? (job.byPrompting ? t.byPrompting : t.newJob)(plain(job.postings)) : t.licence;
  const most = Math.max(job.requiredExperience, state.experience, 1);
  $("expBars").replaceChildren(...[[t.required, job.requiredExperience, "need"], [t.yours, state.experience, ""]].map(([label, n, cls]) => {
    const d = el("div"), line = el("div", undefined, "line"), bar = el("div", undefined, "bar"), fill = el("i", undefined, cls);
    line.append(el("span", label), el("b", years(n))); fill.style.width = (n / most) * 100 + "%"; bar.append(fill); d.append(line, bar);
    return d;
  }));
  $("expNote").textContent = diff >= 0 ? t.expOver(diff) : t.expUnder(-diff);
  const tags = (id, list, none) => $(id).replaceChildren(...(list.length ? list.map((m) => { const li = el("li"); li.append(icon(id === "acquired" ? "check" : "up"), el("bdi", name(m.skill)), el("bdi", t.levelTag(m.level, m.required))); return li; }) : [el("li", none, "none")]));
  tags("acquired", r.acquired, t.noAcquired); tags("missing", r.missing, t.noMissing);
  renderApply(job); renderPay(job); renderChecks(job);
  $("paceNote").textContent = t.pace(state.hours);

  $("similar").replaceChildren(...similarJobs(JOB_MARKET_DATABASE, job.id, state, state.moreJobs ? 10 : 3).map(({ job: other, score }) => {
    const li = el("li"), info = el("div"), side = el("div"), b = el("button", t.choose, "quiet");
    b.type = "button"; b.setAttribute("aria-label", `${t.choose}: ${name(other, "title")}`);
    b.onclick = () => { state.job = other.id; renderForm(); submit(); };
    info.append(el("b", name(other, "title")), el("p", `${t.startPay}: ${startPay(other).text}`));
    side.append(el("span", score + "%", "pct"), b); li.append(info, side);
    return li;
  }));
  $("moreJobs").textContent = state.moreJobs ? t.less : t.more; $("moreJobs").setAttribute("aria-expanded", state.moreJobs);
  $("copied").textContent = "";
  $("skillDev").hidden = !r.showSkillDev;
  $("skillDevList").replaceChildren(...(r.missing.length ? r.missing.map((m) => {
    const li = el("li"), info = el("div");
    info.append(el("b", name(m.skill)), el("p", t.devTip({ ...m, weeks: paceWeeks(m.weeks, state.hours) })));
    li.append(info, el("span", m.gap >= 2 ? t.high : t.medium, m.gap >= 2 ? "below" : "close"));
    return li;
  }) : [el("li", t.noGapAdvice)]));
  const names = (list) => list.slice(0, 2).map((s) => name(s)).join(t.and);
  const core = names(job.coreSkills), first = r.missing.length ? t.planGap : t.planNoGap;
  const steps = [[first[0], first[1](r.missing.length ? names(r.missing.map((m) => m.skill)) : core)], [t.planProject[0], t.planProject[1](core, title)], [t.planApply[0], t.planApply[1](core, title)]];
  $("plan").replaceChildren(...steps.map(([heading, body], i) => { const li = el("li"); li.append(el("span", t.periods[i]), el("b", heading), el("p", body)); return li; }));
}
// Shows the questions, or the resume box first. A resume fills in the same questions.
function renderMode() {
  const t = TEXT[state.lang], resume = state.mode === "resume", r = state.resume;
  $("modeQuestions").setAttribute("aria-pressed", !resume); $("modeResume").setAttribute("aria-pressed", resume);
  $("resumeBox").hidden = !resume;
  $("questions").hidden = resume && !(r && (r.skills || r.error === "noSkills"));
  const note = !r ? "" : r.reading ? t.reading : r.error ? t.resumeErrors[r.error] : [t.resumeDone(Object.keys(r.skills).length, r.picked),
    r.stated.length < Object.keys(r.skills).length && t.resumeGuess, r.experience === null && t.resumeNoYears, r.degree === null && t.resumeNoDegree].filter(Boolean).join(" ");
  $("resumeNote").textContent = note; $("resumeNote").className = r && r.error ? "below" : "";
  renderStep();
}
function useResumeText(text) {
  const r = parseResume(text, SKILL_PATTERNS);
  if (!Object.keys(r.skills).length) state.resume = { error: "noSkills" };
  else {
    state.resume = r; state.skills = { ...r.skills };
    state.experience = r.experience === null ? 0 : r.experience;
    if (r.degree) state.degree = r.degree;
    r.picked = !state.chosen; // a job the applicant chose stays
    if (r.picked) { state.job = similarJobs(JOB_MARKET_DATABASE, "", state, 1)[0].job.id; $("jobSearch").value = ""; }
    save();
    renderForm();
  }
  renderMode();
}
async function useResumeFile(file) {
  if (!file) return;
  state.resume = { reading: true }; renderMode();
  try { useResumeText(await readResume(file)); } catch (error) { state.resume = { error: error.message }; renderMode(); }
  $("resumeFile").value = "";
}
function showView() {
  const market = location.hash === "#market";
  $("assess-view").hidden = market; $("market-view").hidden = !market;
  document.querySelectorAll(".views a").forEach((a) => { if ((a.hash === "#market") === market) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
}
function refresh() { save(); if (state.shown) renderReport(); }
function submit() { state.shown = true; save(); renderReport(); scrollTo(0, 0); $("overview").focus({ preventScroll: true }); }
function edit(step) { state.shown = false; $("report").hidden = true; $("form").hidden = false; goTo(step); }
function renderAll() {
  const t = TEXT[state.lang], root = document.documentElement;
  root.lang = state.lang; root.dir = state.lang === "ar" ? "rtl" : "ltr"; root.dataset.theme = state.theme;
  document.title = t.title;
  document.querySelectorAll("[data-t]").forEach((e) => { const v = t[e.dataset.t]; e.textContent = typeof v === "function" ? v(DATA_SUMMARY) : v; });
  document.querySelectorAll("[data-label]").forEach((e) => e.setAttribute("aria-label", t[e.dataset.label]));
  $("lang").textContent = t.other; $("lang").lang = state.lang === "ar" ? "en" : "ar";
  $("theme").replaceChildren(icon(state.theme === "dark" ? "sun" : "moon"), el("span", state.theme === "dark" ? t.light : t.dark));
  renderForm(); renderMode(); refresh(); renderDashboard();
}
$("modeQuestions").onclick = () => { state.mode = "questions"; renderMode(); };
$("modeResume").onclick = () => { state.mode = "resume"; renderMode(); };
$("resumeFile").onchange = (e) => useResumeFile(e.target.files[0]);
$("readText").onclick = () => useResumeText($("resumeText").value);
$("drop").ondragover = (e) => { e.preventDefault(); $("drop").classList.add("over"); };
$("drop").ondragleave = () => $("drop").classList.remove("over");
$("drop").ondrop = (e) => { e.preventDefault(); $("drop").classList.remove("over"); useResumeFile(e.dataTransfer.files[0]); };
// Typing a title also selects the closest job, so the details below always belong to it.
$("jobSearch").oninput = (e) => { state.job = findJob(JOB_MARKET_DATABASE, plainText(e.target.value.trim()), state.job, plainText); if (e.target.value.trim()) state.chosen = true; renderForm(); refresh(); };
$("jobSearch").onkeydown = (e) => { if (e.key === "Enter") e.preventDefault(); };
$("moreJobs").onclick = () => { state.moreJobs = !state.moreJobs; renderReport(); };
$("edit").onclick = () => edit(1);
$("back").onclick = () => goTo(state.step - 1);
$("print").onclick = () => print();
$("copy").onclick = async () => {
  const t = TEXT[state.lang], r = evaluateMatch(currentJob(), state);
  const text = t.summary(name(currentJob(), "title"), r.score, r.missing.slice(0, 3).map((m) => name(m.skill)).join(state.lang === "ar" ? "، " : ", "));
  try { await navigator.clipboard.writeText(text); $("copied").textContent = t.copied; } catch (error) { $("copied").textContent = t.copyFailed; }
};
$("reset").onclick = () => {
  Object.assign(state, fresh(), { shown: false, resume: null, moreJobs: false });
  $("jobSearch").value = ""; $("resumeText").value = "";
  save(); renderForm(); renderMode(); goTo(1);
};
window.onhashchange = () => { showView(); if (location.hash === "#market") renderDashboard(); scrollTo(0, 0); };
$("form").onsubmit = (e) => { e.preventDefault(); if (state.step < LAST_STEP) goTo(state.step + 1); else submit(); };
$("degree").onchange = (e) => { state.degree = e.target.value; refresh(); };
$("job").onchange = (e) => { state.job = e.target.value; state.chosen = true; renderForm(); refresh(); };
$("exp").oninput = (e) => { state.experience = +e.target.value; e.target.style.setProperty("--p", (state.experience / 12) * 100 + "%"); $("expValue").textContent = years(state.experience); e.target.setAttribute("aria-valuetext", years(state.experience)); refresh(); };
$("expected").onchange = (e) => { state.expected = +plainText(e.target.value).replace(/[^0-9.]/g, "") || null; e.target.value = state.expected ? plain(state.expected) : ""; refresh(); };
$("region").onchange = (e) => { state.region = e.target.value; renderRegions(); refresh(); };
$("lang").onclick = () => { state.lang = state.lang === "ar" ? "en" : "ar"; renderAll(); };
$("theme").onclick = () => { state.theme = state.theme === "dark" ? "light" : "dark"; renderAll(); };
$("fields").onchange = (e) => { market.field = e.target.value; renderDashboard(); };
$("compareA").onchange = (e) => { market.a = e.target.value; renderCompare(); };
$("compareB").onchange = (e) => { market.b = e.target.value; renderCompare(); };
addEventListener("beforeprint", () => document.querySelectorAll("#report details").forEach((d) => { d.open = true; }));
drawRing();
restore();
renderAll();
showView();

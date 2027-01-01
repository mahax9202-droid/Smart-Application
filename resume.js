// Reads a resume on the visitor's own device and turns it into answers to the app's questions.
const PDF_READER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
const PDF_READER_HASH = "sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ==";

// One spelling for Arabic letters and digits, so «الإحصاء» and «الاحصاء» match.
function plainText(text) {
  return text.normalize("NFKC").toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا")
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
}

const LEVEL_WORDS = [
  [5, /\bexpert\b|خبير/], [4, /\badvanced\b|\bproficient\b|\bstrong\b|متقدم/], [3, /\bintermediate\b|متوسط/],
  [2, /\bbasics?\b|\bfamiliar\b|اساسي|مبادئ/], [1, /\bbeginner\b|\bnovice\b|مبتدئ/],
];
const levelIn = (text) => (LEVEL_WORDS.find(([, words]) => words.test(text)) || [0])[0];

// The level written next to a skill ("Python (advanced)") or at the start of its line ("Advanced: Python, SQL").
function statedLevel(text, at, length) {
  const before = text.slice(0, at), after = text.slice(at + length);
  const near = before.split(/[,;•|\n،؛:]|\.\s/).pop() + " " + after.split(/[,;•|\n،؛]|\.\s/)[0];
  const label = before.split("\n").pop().match(/^[^:]{0,40}:/);
  return (near.length <= 60 && levelIn(near)) || (label && levelIn(label[0])) || 0;
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const SECTION = /^\W*(education|academic|skills|technical skills|projects|certificat|courses|languages|volunteer|awards|التعليم|المؤهل|المهارات|المشاريع|الشهادات|الدورات|اللغات|التطوع)/;
const WORK_SECTION = /^\W*((work|professional|employment)\s+)?(experience|history)\b|^\W*(الخبرات|الخبره|الخبرة)/;

// Total years of the dated jobs in the work section. Overlapping jobs count once.
function yearsFromDates(text, now) {
  let inWork = false;
  const work = text.split("\n").filter((line) => {
    if (line.length < 50 && WORK_SECTION.test(line)) inWork = true;
    else if (line.length < 50 && SECTION.test(line)) inWork = false;
    return inWork;
  }).join("\n");
  const date = "(?:([a-z]{3,9})\\.?,?\\s+|(\\d{1,2})\\/)?((?:19|20)\\d{2})";
  const range = new RegExp(`${date}\\s*(?:-|–|—|to|الى|حتى)\\s*(?:${date}|present|current|now|الان|الحاضر|حتى الان)`, "g");
  const month = (name, digits, year) => +year * 12 + (digits ? +digits - 1 : Math.max(0, MONTHS.indexOf((name || "").slice(0, 3))));
  const jobs = [...work.matchAll(range)].map((m) => [month(m[1], m[2], m[3]), m[6] ? month(m[4], m[5], m[6]) : now.getFullYear() * 12 + now.getMonth()])
    .filter(([a, b]) => b > a).sort((a, b) => a[0] - b[0]);
  let months = 0, end = 0;
  jobs.forEach(([a, b]) => { months += Math.max(0, b - Math.max(a, end)); end = Math.max(end, b); });
  return jobs.length ? months / 12 : null;
}

function yearsOfExperience(text, now) {
  const stated = [
    ...text.matchAll(/(\d{1,2}(?:\.\d)?)\s*\+?\s*(?:years?|yrs?)(?:\s+of)?(?:\s+[\w/&-]+){0,3}\s+experience/g),
    ...text.matchAll(/experience\s*:?\s*(\d{1,2}(?:\.\d)?)\s*\+?\s*(?:years?|yrs?)/g),
    ...text.matchAll(/(\d{1,2}(?:\.\d)?)\s*(?:سنوات|سنة|سنه|اعوام|عاما)(?:\s+\S+){0,2}\s+(?:ال)?خبرة/g),
    ...text.matchAll(/خبرة(?:\s+\S+){0,3}\s+(\d{1,2}(?:\.\d)?)\s*(?:سنوات|سنة|سنه|اعوام|عاما)/g),
  ].map((m) => +m[1]).filter((n) => n <= 45);
  if (/خبرة(\s+\S+){0,2}\s+(سنتين|سنتان|عامين)|(سنتين|سنتان|عامين)(\s+\S+){0,2}\s+خبرة/.test(text)) stated.push(2);
  const years = stated.length ? Math.max(...stated) : yearsFromDates(text, now);
  return years === null ? null : Math.min(12, Math.round(years * 2) / 2);
}

const DEGREE_WORDS = [
  ["phd", /\bph\.?\s?d\b|\bdoctorate\b|دكتوراه/],
  ["master", /\bmaster['’]?s?\s+(degree|of|in)\b|\bm\.?sc\b|\bmba\b|ماجستير/],
  ["bachelor", /\bbachelor|\bb\.?sc\b|\bb\.?[sa]\.?\s+(in|degree)\b|\bb\.?eng\b|بكالوريوس/],
  ["high-school", /\bhigh school\b|\bdiploma\b|ثانوي|دبلوم/],
];

function parseResume(raw, skills, now = new Date()) {
  const text = plainText(raw).replace(/https?:\/\/\S+|\S+@\S+|\S+\.(com|org|io|sa|edu|dev)\b\S*/g, " ");
  const found = {}, stated = [];
  skills.forEach((skill) => {
    const arabic = plainText(skill.nameAr).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`${skill.pattern}|(?<![\\u0620-\\u064A])[وب]?${arabic}(?![\\u0620-\\u064A\\w])`, "g");
    const levels = [...text.matchAll(pattern)].map((m) => statedLevel(text, m.index, m[0].length));
    if (!levels.length) return;
    const level = Math.max(...levels);
    if (level) stated.push(skill.name);
    found[skill.name] = level || 3; // A resume that only names a skill does not say how strong it is.
  });
  const degree = DEGREE_WORDS.find(([, words]) => words.test(text));
  return { skills: found, stated, experience: yearsOfExperience(text, now), degree: degree ? degree[0] : null };
}

// A .docx file is a zip. This finds word/document.xml in it and returns its text.
async function readDocx(buffer) {
  const view = new DataView(buffer);
  let end = buffer.byteLength - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error("not a docx file");
  let at = view.getUint32(end + 16, true);
  for (let i = view.getUint16(end + 10, true); i > 0; i--) {
    const nameLength = view.getUint16(at + 28, true);
    const name = new TextDecoder().decode(new Uint8Array(buffer, at + 46, nameLength));
    if (name === "word/document.xml") {
      const size = view.getUint32(at + 20, true), local = view.getUint32(at + 42, true);
      const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
      let stream = new Blob([new Uint8Array(buffer, start, size)]).stream();
      if (view.getUint16(at + 10, true) === 8) stream = stream.pipeThrough(new DecompressionStream("deflate-raw"));
      const xml = await new Response(stream).text();
      return xml.replace(/<\/w:p>|<w:br[^>]*>/g, "\n").replace(/<w:tab[^>]*>/g, " ").replace(/<[^>]+>/g, "")
        .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
    }
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
  }
  throw new Error("no text in docx file");
}

let pdfReader;
function loadPdfReader() {
  pdfReader = pdfReader || new Promise((resolve, reject) => {
    const script = document.createElement("script");
    Object.assign(script, { src: PDF_READER + "pdf.min.js", integrity: PDF_READER_HASH, crossOrigin: "anonymous", onload: resolve });
    script.onerror = () => { pdfReader = null; reject(new Error("PDF reader did not load")); };
    document.head.append(script);
  });
  return pdfReader;
}

async function readPdf(buffer) {
  await loadPdfReader();
  pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_READER + "pdf.worker.min.js";
  const pdf = await pdfjsLib.getDocument({ data: buffer, isEvalSupported: false }).promise;
  let text = "";
  for (let n = 1; n <= Math.min(pdf.numPages, 15); n++) {
    const content = await (await pdf.getPage(n)).getTextContent();
    text += content.items.map((item) => item.str + (item.hasEOL ? "\n" : "")).join("") + "\n";
  }
  return text;
}

// Throws an Error whose message is the name of a text in TEXT[lang].resumeErrors.
async function readResume(file) {
  const type = file.name.split(".").pop().toLowerCase();
  if (!["pdf", "docx", "txt"].includes(type)) throw new Error("type");
  if (file.size > 10 * 1024 * 1024) throw new Error("size");
  let text;
  try {
    text = type === "txt" ? await file.text() : await (type === "pdf" ? readPdf : readDocx)(await file.arrayBuffer());
  } catch (error) {
    throw new Error("unreadable");
  }
  if (text.trim().length < 30) throw new Error("empty");
  return text;
}

if (typeof module !== "undefined") module.exports = { parseResume, readDocx };

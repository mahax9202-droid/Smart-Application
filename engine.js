// Scoring rules. Skills 65%, experience 25%, education 10%.
const EDUCATION_LEVELS = [
  { id: "high-school", name: "High School / Diploma", nameAr: "ثانوية عامة / دبلوم", scoreVal: 65 },
  { id: "bachelor", name: "Bachelor's Degree", nameAr: "بكالوريوس", scoreVal: 90 },
  { id: "master", name: "Master's Degree", nameAr: "ماجستير", scoreVal: 98 },
  { id: "phd", name: "Ph.D. / Doctorate", nameAr: "دكتوراه", scoreVal: 100 },
];

function evaluateMatch(job, applicant) {
  let total = 0, earned = 0, gapUnits = 0;
  const acquired = [], missing = [];
  job.coreSkills.forEach((skill) => {
    const level = applicant.skills[skill.name] || 0, required = skill.requiredLevel;
    total += skill.weight;
    if (level >= required) {
      earned += (level > required ? 1.05 : 1) * skill.weight;
      acquired.push({ skill, level, required });
    } else {
      earned += (level / required) * skill.weight;
      gapUnits += required - level;
      missing.push({ skill, level, required, gap: required - level, weeks: Math.ceil((required - level) * skill.learningWeeks) });
    }
  });
  const skillScore = Math.min(100, (earned / total) * 100);
  const expGap = job.requiredExperience - applicant.experience;
  const expScore = expGap <= 0 ? 100 : (applicant.experience / job.requiredExperience) * 70 + 30;
  const eduScore = EDUCATION_LEVELS.find((e) => e.id === applicant.degree).scoreVal;
  const score = Math.min(100, Math.max(10, Math.round(0.65 * skillScore + 0.25 * expScore + 0.1 * eduScore)));
  const status = score >= 80 ? "excellent" : score >= 70 ? "close" : "below";
  const weeks = status === "excellent" ? 0
    : status === "close" ? Math.max(2, Math.min(4, Math.round(gapUnits * 1.2)))
    : Math.max(5, Math.min(12, Math.round(gapUnits * 1.5) + (expGap > 0 ? 2 : 0)));
  missing.sort((a, b) => b.gap * b.skill.weight - a.gap * a.skill.weight);
  return { score, status, weeks, acquired, missing, skillScore: Math.round(skillScore), expScore: Math.round(expScore), eduScore, parts: { skills: 0.65 * skillScore, experience: 0.25 * expScore, education: 0.1 * eduScore }, showSkillDev: score < 70 };
}

// Scores every other role with the same rules and returns the best ones.
function similarJobs(jobs, currentId, applicant, count = 3) {
  return jobs.filter((j) => j.id !== currentId)
    .map((job) => ({ job, score: evaluateMatch(job, applicant).score }))
    .sort((a, b) => b.score - a.score).slice(0, count);
}

// The single skill that raises the score most when it reaches the required level.
function biggestBoost(job, applicant) {
  const now = evaluateMatch(job, applicant);
  return now.missing.map((m) => ({ ...m, from: now.score, to: evaluateMatch(job, { ...applicant, skills: { ...applicant.skills, [m.skill.name]: m.required } }).score }))
    .sort((a, b) => b.to - a.to).find((m) => m.to > m.from) || null;
}

// The estimates assume 10 hours of practice a week. This changes them to the applicant's own pace.
function paceWeeks(weeks, hours) { return weeks ? Math.max(1, Math.round((weeks * 10) / (hours || 10))) : 0; }

// Where the expected monthly salary stands against the middle half of Saudi ads.
function payPosition(pay, expected) {
  if (!expected || !pay.mid) return "unknown";
  return expected < pay.low ? "below" : expected > pay.high ? "above" : "inside";
}

// Things employers ask for that are not part of the score. Unanswered questions are left out.
function applicationChecks(job, applicant) {
  const checks = [];
  if (applicant.english) checks.push({ id: "english", ok: ["good", "fluent"].includes(applicant.english) });
  if (job.licensed && applicant.licence) checks.push({ id: "licence", ok: applicant.licence === "yes" });
  if (applicant.projects) checks.push({ id: "projects", ok: applicant.projects !== "none" });
  if (applicant.cv) checks.push({ id: "cv", ok: applicant.cv === "yes" });
  return checks;
}

if (typeof module !== "undefined") module.exports = { EDUCATION_LEVELS, evaluateMatch, similarJobs, biggestBoost, paceWeeks, payPosition, applicationChecks };

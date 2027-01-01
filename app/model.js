// Runs the trained model in the browser. Mirrors src/features.py exactly;
// tests/test_parity.py fails if the two ever disagree.
(function (root) {
  function create(M) {
    const stop = new Set(M.stop);
    const DATA_YEAR = 2024;
    const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
    const flat = (text, re) => " " + (text.toLowerCase().match(re) || []).join(" ") + " ";
    const tokens = (text) => (text.toLowerCase().match(/[a-z][a-z0-9+#]*/g) || []).filter((t) => !stop.has(t));

    function findSkills(text) {
      const f = flat(text, /[a-z0-9+#]+/g);
      return Object.keys(M.skills).filter((name) => M.skills[name].some((form) => f.includes(" " + form + " ")));
    }
    function yearsRequired(text) {
      const re = /([0-9]{1,2})\s*\+?\s*(?:-|to)?\s*(?:[0-9]{1,2})?\s*\+?\s*(?:years|yrs|year)/g;
      return Math.max(0, ...[...text.toLowerCase().matchAll(re)].map((m) => +m[1]).filter((y) => y > 0 && y <= 20));
    }
    function yearsWorked(text) {
      const re = /(?:[0-9]{1,2}\/)?((?:19|20)[0-9]{2})\s*(?:-|–|to)\s*(?:(?:[0-9]{1,2}\/)?((?:19|20)[0-9]{2})|current|present)/g;
      const covered = new Set();
      for (const m of text.toLowerCase().matchAll(re)) {
        const first = +m[1], last = m[2] ? +m[2] : DATA_YEAR;
        if (first >= 1960 && first <= last && last <= DATA_YEAR) for (let y = first; y < last; y++) covered.add(y);
      }
      return Math.min(Math.max(covered.size, yearsRequired(text)), 40);
    }
    function education(text) {
      const f = flat(text, /[a-z]+/g), any = (list) => list.some((w) => f.includes(" " + w + " "));
      if (any(["phd", "ph d", "doctorate", "doctoral"])) return 4;
      if (any(["master", "masters", "mba", "master s"])) return 3;
      if (any(["bachelor", "bachelors", "bachelor s", "undergraduate"])) return 2;
      return any(["associate degree", "associates", "diploma"]) ? 1 : 0;
    }
    function describe(text) {
      const toks = tokens(text), counts = new Map();
      toks.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
      return { counts, first: new Set(toks.slice(0, 25)), size: toks.length, skills: findSkills(text),
        yearsRequired: yearsRequired(text), yearsWorked: yearsWorked(text), education: education(text) };
    }
    function vector(d) {
      const v = new Map();
      let sum = 0;
      d.counts.forEach((c, t) => {
        if (has(M.idf, t)) { const x = (1 + Math.log(c)) * M.idf[t]; v.set(t, x); sum += x * x; }
      });
      const norm = Math.sqrt(sum) || 1;
      v.forEach((x, t) => v.set(t, x / norm));
      return v;
    }
    function predict(resume, job) {
      const r = describe(resume), j = describe(job), rv = vector(r), jv = vector(j);
      let similarity = 0;
      jv.forEach((x, t) => { if (rv.has(t)) similarity += x * rv.get(t); });
      const top = [...jv.keys()].sort((a, b) => jv.get(b) - jv.get(a) || (a < b ? -1 : 1)).slice(0, 30);
      const add = (list, f) => list.reduce((s, t) => s + f(t), 0);
      const coverage = top.length ? add(top.filter((t) => rv.has(t)), (t) => jv.get(t)) / add(top, (t) => jv.get(t)) : 0;
      const first = [...j.first].filter((t) => has(M.idf, t));
      const title = first.length ? add(first.filter((t) => rv.has(t)), (t) => M.idf[t]) / add(first, (t) => M.idf[t]) : 0;
      const matched = j.skills.filter((s) => r.skills.includes(s)), missing = j.skills.filter((s) => !r.skills.includes(s));
      const x = [similarity, coverage, title, j.skills.length ? matched.length / j.skills.length : 0.5, missing.length,
        j.yearsRequired, Math.max(0, j.yearsRequired - r.yearsWorked), Math.max(0, j.education - r.education)];
      const part = x.map((v, i) => ((Math.min(Math.max(v, M.low[i]), M.high[i]) - M.mean[i]) / M.scale[i]) * M.coef[i]);
      const logit = part.reduce((a, b) => a + b, M.intercept);
      return {
        probability: 1 / (1 + Math.exp(-logit)), features: x, matched, missing,
        effects: { wording: part[0] + part[1] + part[2], skills: part[3] + part[4], experience: part[5] + part[6], education: part[7] },
        yearsRequired: j.yearsRequired, yearsWorked: r.yearsWorked, resumeWords: r.size, jobWords: j.size,
      };
    }
    return { predict };
  }
  if (typeof module !== "undefined") module.exports = create;
  else root.SmartModel = create(root.MODEL);
})(this);

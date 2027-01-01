// Job market dashboard. Every chart and the table follow the one field filter.
const market = { field: "all", a: "data-analyst", b: "data-scientist" };
const TOP = 12;
const money = (n) => "$" + Math.round(n / 1000) + "K";
const jobsInField = () => JOB_MARKET_DATABASE.filter((j) => market.field === "all" || j.category === market.field);

function showTip(event, lines) {
  const tip = $("tip"), box = event.currentTarget.getBoundingClientRect();
  tip.replaceChildren(...lines.map((line, i) => el(i ? "span" : "b", line)));
  tip.hidden = false;
  const x = event.type === "focus" ? box.left + box.width / 2 : event.clientX;
  tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, x - tip.offsetWidth / 2)) + "px";
  tip.style.top = (box.top > tip.offsetHeight + 12 ? box.top - tip.offsetHeight - 6 : box.bottom + 6) + "px";
}
const hideTip = () => { $("tip").hidden = true; };

// from and to are percentages of the plot width.
function chartRow(label, from, to, value, tip, onPick, pickLabel) {
  const row = el(onPick ? "button" : "div", undefined, "chart-row"), plot = el("span", undefined, "plot"), fill = el("i");
  fill.style.insetInlineStart = from + "%"; fill.style.width = to - from + "%";
  if (from) fill.className = "span";
  const number = el("span", value, "value"); number.dir = "ltr";
  plot.append(fill); row.append(el("span", label, "name"), plot, number);
  if (onPick) {
    row.type = "button"; row.onclick = onPick; row.setAttribute("aria-label", pickLabel);
    row.onfocus = (e) => { if (row.matches(":focus-visible")) showTip(e, tip); }; row.onblur = hideTip;
  }
  row.onpointermove = (e) => showTip(e, tip); row.onpointerleave = hideTip;
  const li = el("li"); li.append(row);
  return li;
}

function renderDashboard() {
  const t = TEXT[state.lang], jobs = jobsInField();
  hideTip();
  const fields = [["all", t.allFields], ...new Map(JOB_MARKET_DATABASE.map((j) => [j.category, name(j, "category")]))];
  $("fields").replaceChildren(...fields.map(([id, label]) => new Option(label, id, false, id === market.field)));
  const pick = (job) => () => { state.job = job.id; hideTip(); renderForm(); refresh(); location.hash = "assess"; };
  const tip = (j) => [name(j, "title"), t.tipPostings(j.postings), t.tipSalary(money(j.salaryLow), money(j.salaryHigh), j.salaryPostings), t.tipExperience(j.requiredExperience), t.tipPick];
  const skills = SKILL_DEMAND[market.field], best = [...jobs].sort((a, b) => b.salaryLow + b.salaryHigh - a.salaryLow - a.salaryHigh);
  const total = jobs.reduce((n, j) => n + j.postings, 0);
  $("kpis").replaceChildren(...[["file", t.kpiPostings, total.toLocaleString("en")], ["briefcase", t.kpiJobs, String(jobs.length)], ["code", t.kpiSkill, name(skills[0])], ["money", t.kpiSalary, name(best[0], "title")]]
    .map(([i, label, value]) => fact(label, value, i)));

  const byCount = [...jobs].sort((a, b) => b.postings - a.postings), most = byCount[0].postings;
  const note = jobs.length > TOP ? t.topOnly(TOP) : "";
  $("demandNote").textContent = t.chartDemandHint + "." + note; $("salaryNote").textContent = t.chartSalaryHint + "." + note;
  $("demandChart").replaceChildren(...byCount.slice(0, TOP).map((j) => chartRow(name(j, "title"), 0, (j.postings / most) * 100, j.postings.toLocaleString("en"), tip(j), pick(j), t.pickJob(name(j, "title"), j.postings))));
  const paid = best.slice(0, TOP), least = Math.min(...paid.map((j) => j.salaryLow)) / 1000, top = Math.max(...paid.map((j) => j.salaryHigh)) / 1000;
  const step = [10, 20, 25, 50, 100].find((n) => Math.ceil(top / n) - Math.floor(least / n) <= 5);
  const low = Math.floor(least / step) * step, parts = Math.ceil(top / step) - low / step;
  const place = (n) => ((n / 1000 - low) / (step * parts)) * 100;
  $("salaryChart").style.setProperty("--step", 100 / parts + "%");
  $("salaryChart").replaceChildren(...paid.map((j) => chartRow(name(j, "title"), place(j.salaryLow), place(j.salaryHigh), `${money(j.salaryLow)}–${money(j.salaryHigh)}`, tip(j), pick(j), t.pickJob(name(j, "title"), j.postings))));
  $("salaryAxis").replaceChildren(...Array.from({ length: parts + 1 }, (_, i) => { const s = el("span"), b = el("bdi", `$${low + i * step}K`); b.dir = "ltr"; s.append(b); return s; }));
  $("skillChart").replaceChildren(...skills.map((s) => chartRow(name(s), 0, s.pct, s.pct + "%", [name(s), t.tipSkill(s.pct)])));

  const head = el("tr"); [t.jobColumn, t.tablePostings, t.salary, t.experienceNeeded, t.tableSkills].forEach((h) => { const th = el("th", h); th.scope = "col"; head.append(th); });
  $("marketTable").replaceChildren(head, ...byCount.map((j) => {
    const tr = el("tr"), th = el("th", name(j, "title")), pay = el("td"), range = el("bdi", `${money(j.salaryLow)}–${money(j.salaryHigh)}`);
    th.scope = "row"; range.dir = "ltr"; pay.append(range);
    tr.append(th, el("td", j.postings.toLocaleString("en")), pay, el("td", number(j.requiredExperience)), el("td", j.coreSkills.slice(0, 3).map((s) => name(s)).join(state.lang === "ar" ? "، " : ", ")));
    return tr;
  }));
  renderCompare();
}

function renderCompare() {
  const t = TEXT[state.lang];
  $("compareA").replaceChildren(...jobGroups(JOB_MARKET_DATABASE, market.a)); $("compareB").replaceChildren(...jobGroups(JOB_MARKET_DATABASE, market.b));
  const pair = [market.a, market.b].map((id) => JOB_MARKET_DATABASE.find((j) => j.id === id));
  const degree = (j) => { const e = EDUCATION_LEVELS.find((x) => x.id === j.minDegree); return e ? name(e) : t.anyDegree; };
  const rows = [
    [t.yourScore, (j) => state.shown ? evaluateMatch(j, state).score + "%" : t.notYet], [t.salary, (j) => `${money(j.salaryLow)}–${money(j.salaryHigh)}`, "ltr"],
    [t.experienceNeeded, (j) => years(j.requiredExperience)], [t.minDegree, degree], [t.tablePostings, (j) => j.postings.toLocaleString("en")],
    [t.tableSkills, (j) => j.coreSkills.map((s) => name(s)).join(state.lang === "ar" ? "، " : ", ")],
  ];
  const head = el("tr"); head.append(el("td", ""), ...pair.map((j) => { const th = el("th", name(j, "title")); th.scope = "col"; return th; }));
  $("compareTable").replaceChildren(head, ...rows.map(([label, value, dir]) => {
    const tr = el("tr"), th = el("th", label); th.scope = "row";
    tr.append(th, ...pair.map((j) => { const td = el("td"), v = el("bdi", value(j)); if (dir) v.dir = dir; td.append(v); return td; }));
    return tr;
  }));
}

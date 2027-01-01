// Job market dashboard. Every chart and the table follow the one field filter.
const market = { field: "all", a: "ai-engineer", b: "forward-deployed-engineer" };
const TOP = 8;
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

// from, to and middle are percentages of the plot width.
function chartRow(label, from, to, value, tip, onPick, pickLabel, middle) {
  const row = el(onPick ? "button" : "div", undefined, "chart-row"), plot = el("span", undefined, "plot"), fill = el("i");
  fill.style.insetInlineStart = from + "%"; fill.style.width = `max(4px, ${to - from}%)`;
  const text = el("span", value, "value"); text.dir = "ltr";
  plot.append(fill);
  if (middle !== undefined) { const line = el("i", undefined, "mid"); line.style.insetInlineStart = middle + "%"; plot.append(line); }
  row.append(el("span", label, "name"), plot, text);
  if (onPick) {
    row.type = "button"; row.onclick = onPick; row.setAttribute("aria-label", pickLabel);
    row.onfocus = (e) => { if (row.matches(":focus-visible")) showTip(e, tip); }; row.onblur = hideTip;
  }
  row.onpointermove = (e) => showTip(e, tip); row.onpointerleave = hideTip;
  const li = el("li"); li.append(row);
  return li;
}
const payText = (p) => p.low === p.high ? plain(p.low) : `${plain(p.low)}–${plain(p.high)}`;
const payTip = (title, p) => { const t = TEXT[state.lang]; return [title, t.tipMiddle(plain(p.mid)), t.tipRange(plain(p.low), plain(p.high)), t.tipAds(plain(p.ads))]; };

// Saudi salary ranges on a shared axis that starts at zero.
function payRows(list, top) { return list.map(({ label, pay, pick, pickLabel }) => chartRow(label, (pay.low / top) * 100, (pay.high / top) * 100, payText(pay), [...payTip(label, pay), ...(pick ? [TEXT[state.lang].tipPick] : [])], pick, pickLabel, (pay.mid / top) * 100)); }

function renderDashboard() {
  const t = TEXT[state.lang], jobs = jobsInField();
  hideTip();
  $("fields").replaceChildren(...fieldOptions(market.field));
  const pick = (job) => () => { state.job = job.id; state.chosen = true; hideTip(); location.hash = "assess"; edit(1); renderForm(); save(); };
  const paid = jobs.filter((j) => payFor(j).mid).sort((a, b) => payFor(b).mid - payFor(a).mid || payFor(b).high - payFor(a).high);
  const skills = SKILL_DEMAND[market.field], saudi = jobs.reduce((n, j) => n + payFor(j).ads, 0);
  const ads = market.field === "all" ? DATA_SUMMARY.postings_used + DATA_SUMMARY.ai_postings_2026 : market.field === "Artificial Intelligence" ? DATA_SUMMARY.ai_postings_2026 : jobs.reduce((n, j) => n + j.postings, 0);
  $("kpis").replaceChildren(...[[t.kpiPostings, plain(ads)], [t.kpiSaudi, plain(market.field === "all" ? SAUDI_PAY.summary.clean_ads : saudi)], [t.kpiSkill, name(skills[0])], ...(paid.length ? [[t.kpiSalary, name(paid[0], "title")]] : [[t.kpiJobs, String(jobs.length)]])].map(([label, value]) => fact(label, value)));

  const shown = paid.slice(0, TOP), high = Math.max(...shown.map((j) => payFor(j).high), 1), step = [1000, 2000, 2500, 5000].find((n) => high / n <= 6) || 10000, parts = Math.ceil(high / step);
  $("salaryNote").textContent = paid.length ? t.salaryHint(paid.length > TOP ? t.topOnly(TOP) : "") : t.noRange;
  $("salaryChart").replaceChildren(...payRows(shown.map((j) => ({ label: name(j, "title"), pay: payFor(j), pick: pick(j), pickLabel: `${name(j, "title")}: ${payText(payFor(j))}. ${t.tipPick}` })), step * parts));
  $("salaryAxis").replaceChildren(...(paid.length ? Array.from({ length: parts + 1 }, (_, i) => { const s = el("span"), b = el("bdi", plain(i * step)); b.dir = "ltr"; s.append(b); return s; }) : []));
  const groups = [...new Set(jobs.map((j) => payFor(j).group))].map((g) => SAUDI_PAY.groups[g]);
  $("groupNote").textContent = market.field === "all" ? t.allNote(plain(SAUDI_PAY.private.all), plain(SAUDI_PAY.private.median)) : t.groupsNote + groups.map((g) => t.groupItem(name(g), plain(g.pay))).join(state.lang === "ar" ? "، " : "; ") + ".";
  const wide = (list) => Math.max(...list.map((p) => p.high));
  $("yearsChart").replaceChildren(...payRows(SAUDI_PAY.byYears.map((p) => ({ label: t.yearsLabel[p.years], pay: p })), wide(SAUDI_PAY.byYears)));
  const regions = SAUDI_PAY.byRegion.filter((p) => p.mid);
  $("regionChart").replaceChildren(...payRows(regions.map((p) => ({ label: name(p), pay: p })), wide(regions)));
  const wages = (list) => list.map((p) => chartRow(name(p), 0, (p.all / Math.max(...list.map((x) => x.all))) * 100, plain(p.all), [name(p), t.tipWomen(plain(p.women)), t.tipMen(plain(p.men))]));
  $("ageChart").replaceChildren(...wages(SAUDI_PAY.official.byAge)); $("degreeChart").replaceChildren(...wages(SAUDI_PAY.official.byDegree));

  // The 2026 AI ads were collected separately, so their counts cannot be compared with the 2024 ones.
  const counted = jobs.filter((j) => market.field === "Artificial Intelligence" || !j.year).sort((a, b) => b.postings - a.postings);
  $("demandNote").textContent = counted.length > TOP ? t.topOnly(TOP) : "";
  $("demandChart").replaceChildren(...counted.slice(0, TOP).map((j) => chartRow(name(j, "title"), 0, (j.postings / counted[0].postings) * 100, plain(j.postings), [name(j, "title"), t.tipPostings(plain(j.postings)), t.tipExperience(j.requiredExperience), t.tipPick], pick(j), t.pickJob(name(j, "title"), j.postings))));
  $("skillChart").replaceChildren(...skills.map((s) => chartRow(name(s), 0, s.pct, s.pct + "%", [name(s), t.tipSkill(s.pct)])));

  const head = el("tr"); [t.jobColumn, t.startPay, t.groupPay, t.adsPay, t.saudiAds, t.experienceNeeded, t.tableSkills].forEach((h) => { const th = el("th", h); th.scope = "col"; head.append(th); });
  $("marketTable").replaceChildren(head, ...[...jobs].sort((a, b) => name(a, "title").localeCompare(name(b, "title"), state.lang)).map((j) => {
    const tr = el("tr"), th = el("th", name(j, "title")); th.scope = "row";
    tr.append(th, el("td", plain(payFor(j).start.pay)), el("td", plain(SAUDI_PAY.groups[payFor(j).group].pay)), el("td", payFor(j).mid ? plain(payFor(j).mid) : "–"), el("td", plain(payFor(j).ads)), el("td", years(j.requiredExperience)), el("td", j.coreSkills.slice(0, 3).map((s) => name(s)).join(state.lang === "ar" ? "، " : ", ")));
    return tr;
  }));
  renderCompare();
}

function renderCompare() {
  const t = TEXT[state.lang];
  $("compareA").replaceChildren(...jobGroups(JOB_MARKET_DATABASE, market.a)); $("compareB").replaceChildren(...jobGroups(JOB_MARKET_DATABASE, market.b));
  const pair = [market.a, market.b].map((id) => JOB_MARKET_DATABASE.find((j) => j.id === id));
  const rows = [
    [t.yourScore, (j) => Object.keys(state.skills).length ? evaluateMatch(j, state).score + "%" : t.notYet], [t.startPay, (j) => startPay(j).text], [t.groupPay, groupPay], [t.adsPay, adsPay],
    [t.experienceNeeded, (j) => years(j.requiredExperience)], [t.minDegree, degreeName], [t.saudiAds, (j) => plain(payFor(j).ads)],
    [t.tableSkills, (j) => j.coreSkills.map((s) => name(s)).join(state.lang === "ar" ? "، " : ", ")],
  ];
  const head = el("tr"); head.append(el("td", ""), ...pair.map((j) => { const th = el("th", name(j, "title")); th.scope = "col"; return th; }));
  $("compareTable").replaceChildren(head, ...rows.map(([label, value]) => {
    const tr = el("tr"), th = el("th", label); th.scope = "row";
    tr.append(th, ...pair.map((j) => { const td = el("td"), v = el("bdi", value(j)); td.append(v); return td; }));
    return tr;
  }));
}

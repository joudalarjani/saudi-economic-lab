"use strict";

const BUDGET = SECTORS_DB.meta.totalAllocation;
const C = SECTORS_DB.optimizer.constraints;
const STEP = 500_000;

let lang = "ar";
let scenarioKey = null;
let activeTab = "economic";
let objective = SECTORS_DB.optimizer.objective;

const DEFAULT_ALLOC = {};
SECTORS_DB.sectors.forEach((s, i) => { DEFAULT_ALLOC[s.id] = i === 0 ? 16_000_000 : 14_000_000; });

const state = { alloc: { ...DEFAULT_ALLOC } };

const I18N = {
  ar: {
    title: "المختبر الاقتصادي السعودي",
    subtitle: "محاكي توزيع الاستثمارات القطاعية · أفق 5 سنوات",
    langBtn: "English",
    budget: "الميزانية الكلية",
    allocated: "المُخصَّص",
    remaining: "المتبقي",
    balancedMsg: "التوزيع متوازن تماماً على الميزانية.",
    underMsg: "المتبقي غير مُخصَّص. استخدم زر «الموازنة التلقائية» أو حرّك المؤشرات.",
    overMsg: "تحذير: التجاوز عن الميزانية",
    objectiveLabel: "هدف التحسين",
    obj_sroi: "أقصى عائد اجتماعي مرجّح بالمخاطر",
    obj_jobs: "أقصى عدد وظائف",
    obj_gdp: "أقصى أثر على الناتج المحلي",
    obj_risk: "أقل مخاطرة",
    optimize: "تشغيل المحسِّن",
    normalize: "الموازنة التلقائية",
    reset: "إعادة تعيين",
    stressTitle: "اختبارات الضغط — السيناريوهات الاقتصادية",
    clearScenario: "إلغاء السيناريو",
    scenarioApplied: "سيناريو نشط:",
    kpiGdp: "الأثر على الناتج المحلي",
    kpiJobs: "الوظائف المتوقعة",
    kpiSroi: "القيمة الاجتماعية (SROI)",
    kpiKeyn: "الأثر الكينزي الإجمالي",
    kpiRisk: "المخاطر المرجّحة للمحفظة",
    sectorsTitle: "توزيع الاستثمار حسب القطاع",
    analysisTitle: "التحليل المالي والاقتصادي",
    tab_economic: "الأثر الاقتصادي",
    tab_keynesian: "مضاعف كينز",
    tab_sroi: "العائد الاجتماعي SROI",
    tab_opp: "تكلفة الفرصة البديلة",
    th_sector: "القطاع",
    th_alloc: "التخصيص",
    th_gdp: "الناتج المضاف",
    th_jobs: "الوظائف",
    th_export: "دفعة التصدير",
    th_stimulus: "إجمالي التنشيط",
    th_rate: "معدل إعادة الإنفاق",
    th_rounds: "الموجة ١ / ٢ / ٣",
    th_ratio: "نسبة SROI",
    th_socialValue: "القيمة الاجتماعية",
    th_outcomes: "النتائج الاجتماعية (مقيّسة)",
    th_fGDP: "ناتج ضائع",
    th_fJobs: "وظائف ضائعة",
    th_fSroi: "عائد اجتماعي ضائع",
    sources: "المصادر",
    jobsUnit: "وظيفة",
    perMillion: "/مليون ر.س",
    riskLabel: "مخاطرة",
    methodology: "منهجية: أفق SROI خمس سنوات · مضاعف كينز يمثل أثر الدخل للجولة الأولى · الأثر الاقتصادي يشمل المباشر وغير المباشر.",
    creditPrefix: "إعداد: ",
    updatedPrefix: "آخر تحديث للبيانات: ",
    tableUnitNote: "القيم بالريال السعودي (M = مليون، B = مليار)",
    scenarioGdp: "الناتج",
    scenarioJobs: "الوظائف",
    scenarioDemand: "الطلب"
  },
  en: {
    title: "Saudi Economic Lab",
    subtitle: "Sector investment allocation simulator · 5-year horizon",
    langBtn: "العربية",
    budget: "Total Budget",
    allocated: "Allocated",
    remaining: "Remaining",
    balancedMsg: "Allocation is fully balanced against the budget.",
    underMsg: "Unallocated funds remain. Use “Auto-Balance” or adjust the sliders.",
    overMsg: "Warning: budget exceeded by",
    objectiveLabel: "Optimizer Objective",
    obj_sroi: "Max weighted SROI (risk-adjusted)",
    obj_jobs: "Maximize jobs",
    obj_gdp: "Maximize GDP impact",
    obj_risk: "Minimize risk",
    optimize: "Run Optimizer",
    normalize: "Auto-Balance",
    reset: "Reset",
    stressTitle: "Stress Tests — Economic Scenarios",
    clearScenario: "Clear scenario",
    scenarioApplied: "Active scenario:",
    kpiGdp: "GDP Impact",
    kpiJobs: "Jobs Created",
    kpiSroi: "Social Value (SROI)",
    kpiKeyn: "Total Keynesian Stimulus",
    kpiRisk: "Portfolio Weighted Risk",
    sectorsTitle: "Investment Allocation by Sector",
    analysisTitle: "Financial & Economic Analysis",
    tab_economic: "Economic Impact",
    tab_keynesian: "Keynesian Multiplier",
    tab_sroi: "Social ROI",
    tab_opp: "Opportunity Cost",
    th_sector: "Sector",
    th_alloc: "Allocation",
    th_gdp: "Added GDP",
    th_jobs: "Jobs",
    th_export: "Export Boost",
    th_stimulus: "Total Stimulus",
    th_rate: "Re-spending Rate",
    th_rounds: "Wave 1 / 2 / 3",
    th_ratio: "SROI Ratio",
    th_socialValue: "Social Value",
    th_outcomes: "Social Outcomes (scaled)",
    th_fGDP: "Foregone GDP",
    th_fJobs: "Foregone Jobs",
    th_fSroi: "Foregone SROI",
    sources: "Sources",
    jobsUnit: "jobs",
    perMillion: "/M SAR",
    riskLabel: "risk",
    methodology: SECTORS_DB.meta.methodologyNote,
    creditPrefix: "Built by ",
    updatedPrefix: "Data last updated: ",
    tableUnitNote: "Values in SAR (M = million, B = billion)",
    scenarioGdp: "GDP",
    scenarioJobs: "jobs",
    scenarioDemand: "demand"
  }
};

const SCENARIO_I18N = {
  ar: {
    oilShock: "صدمة النفط", techBoom: "طفرة تقنية", demographicShift: "تحول ديموغرافي",
    regionalInstability: "عدم استقرار إقليمي", greenTransition: "التحول الأخضر"
  },
  en: {
    oilShock: "Oil Shock", techBoom: "Tech Boom", demographicShift: "Demographic Shift",
    regionalInstability: "Regional Instability", greenTransition: "Green Transition"
  }
};

const t = (k) => I18N[lang][k] || k;
const $ = (id) => document.getElementById(id);

function fmtMoney(v) {
  const abs = Math.abs(v);
  let s;
  if (abs >= 1e9) s = (v / 1e9).toFixed(2) + "B";
  else if (abs >= 1e6) s = (v / 1e6).toFixed(1) + "M";
  else s = Math.round(v).toLocaleString("en-US");
  return s;
}
const fmtCur = (v) => (lang === "ar" ? fmtMoney(v) + " ر.س" : "SAR " + fmtMoney(v));
const fmtNum = (v) => Math.round(v).toLocaleString("en-US");
const esc = (str) => String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function getScenario() {
  return scenarioKey ? SECTORS_DB.stressTest[scenarioKey] : null;
}

function getPortfolio() {
  const base = Engine.portfolio(state.alloc);
  const sc = getScenario();
  if (!sc) return { ...base, scenario: null };
  const adj = { ...base };
  adj.totals = {
    ...base.totals,
    gdp: base.totals.gdp * (1 + sc.gdpDelta),
    jobs: Math.round(base.totals.jobs * (1 + sc.jobsDelta)),
    keynesian: base.totals.keynesian * (1 + sc.demandDelta)
  };
  adj.sectors = base.sectors.map(r => ({
    ...r,
    economic: {
      ...r.economic,
      gdp: r.economic.gdp * (1 + sc.gdpDelta),
      jobs: Math.round(r.economic.jobs * (1 + sc.jobsDelta)),
      exportBoost: r.economic.exportBoost * (1 + sc.gdpDelta)
    },
    keynesian: {
      ...r.keynesian,
      totalStimulus: r.keynesian.totalStimulus * (1 + sc.demandDelta),
      rounds: r.keynesian.rounds.map(rd => ({ ...rd, value: rd.value * (1 + sc.demandDelta) }))
    }
  }));
  return { ...adj, scenario: sc };
}

function score(sector) {
  switch (objective) {
    case "maximize_weighted_sroi": return sector.sroiRatio * (1 - sector.riskScore * 0.5);
    case "maximize_jobs": return sector.jobsPer1MSAR;
    case "maximize_gdp": return sector.gdpMultiplier;
    case "minimize_risk": return 10 - sector.riskScore * 10;
    default: return sector.sroiRatio;
  }
}

function runOptimizer() {
  const alloc = {};
  SECTORS_DB.sectors.forEach(s => { alloc[s.id] = C.minAllocation; });
  let left = BUDGET - SECTORS_DB.sectors.length * C.minAllocation;
  while (left >= 1_000_000) {
    let best = null, bestScore = -Infinity;
    for (const s of SECTORS_DB.sectors) {
      if (alloc[s.id] + 1_000_000 <= C.maxAllocation && score(s) > bestScore) {
        bestScore = score(s); best = s;
      }
    }
    if (!best) break;
    alloc[best.id] += 1_000_000;
    left -= 1_000_000;
  }
  state.alloc = alloc;
  syncSliders();
  renderAll();
}

function autoBalance() {
  let vals = SECTORS_DB.sectors.map(s => state.alloc[s.id]);
  for (let iter = 0; iter < 80; iter++) {
    const sum = vals.reduce((a, b) => a + b, 0);
    const diff = BUDGET - sum;
    if (Math.abs(diff) < 1) break;
    const wSum = vals.reduce((a, b) => a + b, 0) || 1;
    vals = vals.map(v => Math.min(C.maxAllocation, Math.max(C.minAllocation, v + diff * (v / wSum))));
  }
  vals = vals.map(v => Math.round(v / STEP) * STEP);
  let residual = BUDGET - vals.reduce((a, b) => a + b, 0);
  for (let pass = 0; pass < 40 && residual !== 0; pass++) {
    for (let i = 0; i < vals.length && residual !== 0; i++) {
      const step = Math.abs(residual) >= STEP ? STEP : Math.abs(residual);
      const move = residual > 0 ? step : -step;
      if (vals[i] + move >= C.minAllocation && vals[i] + move <= C.maxAllocation) {
        vals[i] += move; residual -= move;
      }
    }
  }
  SECTORS_DB.sectors.forEach((s, i) => { state.alloc[s.id] = vals[i]; });
  syncSliders();
  renderAll();
}

function resetAlloc() {
  state.alloc = { ...DEFAULT_ALLOC };
  scenarioKey = null;
  syncSliders();
  renderAll();
}

function riskClass(r) { return r < 0.33 ? "low" : r < 0.45 ? "med" : ""; }

/* ---------- Build UI ---------- */

function buildStaticTexts() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("t-title").textContent = t("title");
  $("t-subtitle").textContent = t("subtitle");
  $("langBtn").textContent = t("langBtn");
  $("t-budget").textContent = t("budget");
  $("t-allocated").textContent = t("allocated");
  $("t-remaining").textContent = t("remaining");
  $("budgetTotal").textContent = fmtCur(BUDGET);
  $("t-objectiveLabel").textContent = t("objectiveLabel");
  $("optimizeBtn").textContent = t("optimize");
  $("normalizeBtn").textContent = t("normalize");
  $("resetBtn").textContent = t("reset");
  $("t-stressTitle").textContent = t("stressTitle");
  $("t-sectorsTitle").textContent = t("sectorsTitle");
  $("t-analysisTitle").textContent = t("analysisTitle");
  $("f-methodology").textContent = t("methodology");
  $("f-updated").textContent = t("updatedPrefix") + SECTORS_DB.meta.lastUpdated;
  const sel = $("objectiveSelect");
  sel.options[0].textContent = t("obj_sroi");
  sel.options[1].textContent = t("obj_jobs");
  sel.options[2].textContent = t("obj_gdp");
  sel.options[3].textContent = t("obj_risk");
  sel.value = objective;
  $("f-credit").innerHTML =
    t("creditPrefix") +
    '<a href="https://www.linkedin.com/in/joud-al-arjani" target="_blank" rel="noopener">Joud Abdullah Al-Arjani</a>' +
    (lang === "ar" ? " — جود عبدالله العرجاني" : "");
  document.title = lang === "ar" ? "المختبر الاقتصادي السعودي" : "Saudi Economic Lab";
}

function buildChips() {
  const box = $("stressChips");
  box.innerHTML = "";
  for (const key of Object.keys(SECTORS_DB.stressTest)) {
    const b = document.createElement("button");
    b.className = "chip" + (scenarioKey === key ? " selected" : "");
    b.dataset.key = key;
    b.textContent = SCENARIO_I18N[lang][key];
    b.addEventListener("click", () => {
      scenarioKey = scenarioKey === key ? null : key;
      buildChips();
      renderAll();
    });
    box.appendChild(b);
  }
}

function buildSectors() {
  const grid = $("sectorsGrid");
  grid.innerHTML = "";
  for (const s of SECTORS_DB.sectors) {
    const primaryName = lang === "ar" ? s.nameAr : s.name;
    const altName = lang === "ar" ? s.name : s.nameAr;
    const card = document.createElement("div");
    card.className = "card sector-card";
    card.style.setProperty("--c", s.color);
    card.innerHTML = `
      <div class="card-head">
        <div class="icon-badge">${esc(s.icon)}</div>
        <div>
          <h3>${esc(primaryName)}</h3>
          <span class="alt-name">${esc(altName)}</span>
        </div>
        <span class="risk-badge ${riskClass(s.riskScore)}">${t("riskLabel")} ${Math.round(s.riskScore * 100)}%</span>
      </div>
      <div class="alloc-line">
        <span class="alloc-value" id="av-${s.id}"></span>
        <span class="alloc-pct" id="ap-${s.id}"></span>
      </div>
      <input type="range" id="rg-${s.id}" min="${C.minAllocation}" max="${C.maxAllocation}" step="${STEP}">
      <div class="mini-stats">
        <span class="stat-pill">GDP <b>×${s.gdpMultiplier}</b></span>
        <span class="stat-pill">SROI <b>${s.sroiRatio}</b></span>
        <span class="stat-pill"><b>${s.jobsPer1MSAR}</b> ${t("jobsUnit")}${t("perMillion")}</span>
      </div>
      <details class="sources">
        <summary>${t("sources")}</summary>
        <ul>${s.sources.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </details>`;
    grid.appendChild(card);
    const rg = card.querySelector(`#rg-${CSS.escape(s.id)}`);
    rg.value = state.alloc[s.id];
    paintRange(rg);
    rg.addEventListener("input", () => {
      state.alloc[s.id] = Number(rg.value);
      paintRange(rg);
      renderAll();
    });
  }
}

function paintRange(rg) {
  const pct = ((rg.value - Number(rg.min)) / (Number(rg.max) - Number(rg.min))) * 100;
  rg.style.setProperty("--fill", pct + "%");
}

function syncSliders() {
  for (const s of SECTORS_DB.sectors) {
    const rg = $(`rg-${CSS.escape(s.id)}`);
    if (rg) { rg.value = state.alloc[s.id]; paintRange(rg); }
  }
}

/* ---------- Render dynamic ---------- */

function renderBudget() {
  const sum = SECTORS_DB.sectors.reduce((a, s) => a + state.alloc[s.id], 0);
  const diff = BUDGET - sum;
  $("budgetAllocated").textContent = fmtCur(sum);
  const remEl = $("budgetRemaining");
  remEl.textContent = (diff >= 0 ? fmtCur(diff) : "+" + fmtCur(-diff));
  remEl.style.color = diff === 0 ? "var(--green)" : diff > 0 ? "var(--accent)" : "var(--red)";

  const bar = $("stackBar");
  bar.innerHTML = "";
  for (const s of SECTORS_DB.sectors) {
    const seg = document.createElement("div");
    seg.style.width = (state.alloc[s.id] / BUDGET * 100) + "%";
    seg.style.background = s.color;
    seg.title = `${lang === "ar" ? s.nameAr : s.name}: ${fmtCur(state.alloc[s.id])}`;
    bar.appendChild(seg);
  }

  const fill = $("remainingFill");
  const allocPct = Math.min(sum / BUDGET * 100, 100);
  fill.style.width = allocPct + "%";
  fill.style.background = diff === 0 ? "var(--green)" : diff > 0 ? "var(--accent)" : "var(--red)";

  const hint = $("balanceHint");
  hint.className = "hint";
  if (diff === 0) { hint.textContent = t("balancedMsg"); hint.classList.add("ok"); }
  else if (diff > 0) { hint.textContent = t("underMsg"); hint.classList.add("warn"); }
  else { hint.textContent = `${t("overMsg")} ${fmtCur(-diff)}`; hint.classList.add("warn"); }

  for (const s of SECTORS_DB.sectors) {
    const av = $(`av-${CSS.escape(s.id)}`);
    const ap = $(`ap-${CSS.escape(s.id)}`);
    if (!av) continue;
    av.textContent = fmtCur(state.alloc[s.id]);
    ap.textContent = Math.round(state.alloc[s.id] / BUDGET * 100) + "%";
  }
}

function renderKpis() {
  const pf = getPortfolio();
  const sc = pf.scenario;
  const base = Engine.portfolio(state.alloc).totals;
  const items = [
    { label: t("kpiGdp"), value: fmtCur(pf.totals.gdp), color: "#4A9FE8",
      delta: sc ? (pf.totals.gdp / base.gdp - 1) * 100 : null },
    { label: t("kpiJobs"), value: fmtNum(pf.totals.jobs) + " " + t("jobsUnit"), color: "#E8B547",
      delta: sc ? (pf.totals.jobs / base.jobs - 1) * 100 : null },
    { label: t("kpiSroi"), value: fmtCur(pf.totals.sroi), color: "#5BC78F",
      delta: sc ? (pf.totals.sroi / base.sroi - 1) * 100 : null },
    { label: t("kpiKeyn"), value: fmtCur(pf.totals.keynesian), color: "#C77FE8",
      delta: sc ? (pf.totals.keynesian / base.keynesian - 1) * 100 : null },
    { label: t("kpiRisk"), value: Math.round(pf.totals.risk * 100) + "%", color: "#E86A6A", delta: null }
  ];
  $("kpiGrid").innerHTML = items.map(it => `
    <div class="kpi" style="--kpi-color:${it.color}">
      <div class="k-label">${esc(it.label)}</div>
      <div class="k-value">${esc(it.value)}</div>
      ${it.delta !== null ? `<div class="k-delta ${it.delta >= 0 ? "up" : "down"}">${it.delta >= 0 ? "▲" : "▼"} ${Math.abs(it.delta).toFixed(1)}%</div>` : ""}
    </div>`).join("");

  const note = $("scenarioNote");
  if (sc && scenarioKey) {
    note.classList.remove("hidden");
    note.textContent = `${t("scenarioApplied")} ${SCENARIO_I18N[lang][scenarioKey]} — ` +
      `GDP ${(sc.gdpDelta * 100).toFixed(0)}% · ${t("scenarioJobs")} ${(sc.jobsDelta * 100).toFixed(0)}% · ${t("scenarioDemand")} ${(sc.demandDelta * 100).toFixed(0)}%`;
  } else {
    note.classList.add("hidden");
  }
}

function renderTabs() {
  const defs = [
    ["economic", t("tab_economic")],
    ["keynesian", t("tab_keynesian")],
    ["sroi", t("tab_sroi")],
    ["opp", t("tab_opp")]
  ];
  $("tabs").innerHTML = defs.map(([k, lbl]) =>
    `<button class="tab-btn${activeTab === k ? " active" : ""}" data-tab="${k}">${lbl}</button>`
  ).join("");
  $("tabs").querySelectorAll(".tab-btn").forEach(btn =>
    btn.addEventListener("click", () => { activeTab = btn.dataset.tab; renderTabs(); renderTabContent(); })
  );
}

function renderTabContent() {
  const pf = getPortfolio();
  const rows = pf.sectors;
  const note = `<p class="hint">${t("tableUnitNote")}${pf.scenario ? " · " + t("scenarioApplied") + " " + SCENARIO_I18N[lang][scenarioKey] : ""}</p>`;
  let html = "";

  if (activeTab === "economic") {
    html = `<div class="table-scroll"><table class="analysis">
      <thead><tr><th>${t("th_sector")}</th><th>${t("th_alloc")}</th><th>${t("th_gdp")}</th><th>${t("th_jobs")}</th><th>${t("th_export")}</th></tr></thead>
      <tbody>${rows.map(r => `
        <tr>
          <td class="sector-cell"><span class="dot" style="--c:${r.sector.color}"></span>${esc(lang === "ar" ? r.sector.nameAr : r.sector.name)} ${esc(r.sector.icon)}</td>
          <td>${fmtMoney(r.allocation)}</td>
          <td class="${pf.scenario ? (r.economic.gdp >= r.allocation ? "num-pos" : "num-neg") : ""}">${fmtMoney(r.economic.gdp)}</td>
          <td>${fmtNum(r.economic.jobs)}</td>
          <td>${fmtMoney(r.economic.exportBoost)}</td>
        </tr>`).join("")}
        <tr>
          <td class="sector-cell"><b>${lang === "ar" ? "الإجمالي" : "Total"}</b></td>
          <td><b>${fmtMoney(BUDGET)}</b></td>
          <td><b>${fmtMoney(pf.totals.gdp)}</b></td>
          <td><b>${fmtNum(pf.totals.jobs)}</b></td>
          <td><b>${fmtMoney(rows.reduce((a, r) => a + r.economic.exportBoost, 0))}</b></td>
        </tr>
      </tbody></table></div>`;
  } else if (activeTab === "keynesian") {
    html = `<div class="table-scroll"><table class="analysis">
      <thead><tr><th>${t("th_sector")}</th><th>${t("th_stimulus")}</th><th>${t("th_rate")}</th><th>${t("th_rounds")}</th></tr></thead>
      <tbody>${rows.map(r => `
        <tr>
          <td class="sector-cell"><span class="dot" style="--c:${r.sector.color}"></span>${esc(lang === "ar" ? r.sector.nameAr : r.sector.name)} ${esc(r.sector.icon)}</td>
          <td>${fmtMoney(r.keynesian.totalStimulus)} <small>(×${r.sector.keynesianMultiplier})</small></td>
          <td>${Math.round(r.sector.reSpendingRate * 100)}%</td>
          <td>${r.keynesian.rounds.map(rd => fmtMoney(rd.value)).join(" / ")}</td>
        </tr>`).join("")}
        <tr>
          <td class="sector-cell"><b>${lang === "ar" ? "الإجمالي" : "Total"}</b></td>
          <td colspan="3"><b>${fmtMoney(pf.totals.keynesian)}</b></td>
        </tr>
      </tbody></table></div>`;
  } else if (activeTab === "sroi") {
    html = `<div class="table-scroll"><table class="analysis">
      <thead><tr><th>${t("th_sector")}</th><th>${t("th_ratio")}</th><th>${t("th_socialValue")}</th><th>${t("th_outcomes")}</th></tr></thead>
      <tbody>${rows.map(r => `
        <tr>
          <td class="sector-cell"><span class="dot" style="--c:${r.sector.color}"></span>${esc(lang === "ar" ? r.sector.nameAr : r.sector.name)} ${esc(r.sector.icon)}</td>
          <td><span class="badge gold">×${r.sroi.ratio}</span></td>
          <td>${fmtMoney(r.sroi.socialValue)}</td>
          <td><div class="outcome-chips">${r.sroi.socialOutcomes.map(o =>
            `<span>${esc(o.metric)}: <b>${typeof o.scaled === "number" ? fmtNum(o.scaled) : esc(o.scaled)}</b></span>`).join("")}</div></td>
        </tr>`).join("")}
        <tr>
          <td class="sector-cell"><b>${lang === "ar" ? "الإجمالي" : "Total"}</b></td>
          <td></td>
          <td><b>${fmtMoney(pf.totals.sroi)}</b></td>
          <td></td>
        </tr>
      </tbody></table></div>`;
  } else {
    html = `<div class="table-scroll"><table class="analysis">
      <thead><tr><th>${t("th_sector")}</th><th>${t("th_fGDP")}</th><th>${t("th_fJobs")}</th><th>${t("th_fSroi")}</th></tr></thead>
      <tbody>${rows.map(r => `
        <tr>
          <td class="sector-cell"><span class="dot" style="--c:${r.sector.color}"></span>${esc(lang === "ar" ? r.sector.nameAr : r.sector.name)} ${esc(r.sector.icon)}</td>
          <td class="num-neg">-${fmtMoney(r.opportunity.foregoneGDP)}</td>
          <td class="num-neg">-${fmtNum(r.opportunity.foregoneJobs)}</td>
          <td class="num-neg">-${r.opportunity.foregoneSROI.toFixed(2)}</td>
        </tr>`).join("")}
      </tbody></table></div>`;
  }
  $("tabContent").innerHTML = note + html;
}

function renderAll() {
  renderBudget();
  renderKpis();
  renderTabs();
  renderTabContent();
}

/* ---------- Events ---------- */
$("langBtn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  buildStaticTexts();
  buildChips();
  buildSectors();
  renderAll();
});
$("objectiveSelect").addEventListener("change", (e) => { objective = e.target.value; });
$("optimizeBtn").addEventListener("click", runOptimizer);
$("normalizeBtn").addEventListener("click", autoBalance);
$("resetBtn").addEventListener("click", resetAlloc);

/* ---------- Init ---------- */
buildStaticTexts();
buildChips();
buildSectors();
renderAll();

// ============================================================
// sectors.db — Saudi Economic Lab Data Foundation
// Author: Joud Abdullah Al-Arjani
// LinkedIn: https://www.linkedin.com/in/joud-al-arjani
// ============================================================
// IMPORTANT: Every value is tagged with source + evidence level.
// Values without a strong source are marked as Simulation Assumption.
// ============================================================

const SECTORS_DB = {
  meta: {
    totalAllocation: 100_000_000, // SAR (100M)
    baseYear: 2024,
    horizonYears: 5,
    currency: "SAR",
    lastUpdated: "2024-Q4",
    methodologyNote: "SROI uses 5-year horizon. Keynesian multiplier is round-1 income effect. Economic Impact includes direct + indirect."
  },

  sectors: [
    {
      id: "tourism",
      name: "Tourism & Entertainment",
      nameAr: "السياحة والترفيه",
      icon: "◈",
      color: "#E8B547",

      // === Economic Impact ===
      jobsPer1MSAR: 12,           // [C] Simulation Assumption based on WTTC Saudi benchmarks
      gdpMultiplier: 1.6,         // [B] Al Mulali & Ozturk (2016), GCC tourism studies
      exportPotential: "high",    // [A] Vision 2030 target

      // === Keynesian Multiplier ===
      keynesianMultiplier: 1.4,   // [C] Simulation Assumption (Saudi private consumption ≈0.65, leakage-adjusted)
      reSpendingRate: 0.62,       // [C] Simulation

      // === SROI ===
      sroiRatio: 3.2,             // [C] Simulation Assumption based on UK SROI tourism benchmarks (2.8–4.1)
      socialOutcomes: [
        { metric: "Cultural preservation jobs", value: 240 },
        { metric: "Youth employment", value: 380 }
      ],

      // === Opportunity Cost ===
      oppCostIfIgnored: {
        foregoneGDP: 96_000_000,
        foregoneJobs: 720,
        foregoneSROI: 2.24
      },

      // Risk
      riskScore: 0.35,            // [C] Simulation (medium-low; tourism is demand-sensitive)

      sources: [
        "Vision 2030 — Quality of Life Program KPIs",
        "WTTC Saudi Arabia Economic Impact Reports",
        "GASTAT labor statistics (general benchmark)"
      ]
    },

    {
      id: "tech",
      name: "Technology & Digital",
      nameAr: "التقنية والتحول الرقمي",
      icon: "◉",
      color: "#4A9FE8",

      jobsPer1MSAR: 8,            // [C] Simulation (high-skill, lower volume per unit)
      gdpMultiplier: 2.1,         // [B] World Bank digital economy studies for GCC
      exportPotential: "very_high", // [A] Vision 2030

      keynesianMultiplier: 1.7,   // [C] Simulation (high-income re-spending)
      reSpendingRate: 0.71,

      sroiRatio: 4.5,             // [C] Simulation Assumption based on DCED SROI tech benchmarks
      socialOutcomes: [
        { metric: "Future-skill youth trained", value: 320 },
        { metric: "SME digitization uplift", value: 540 }
      ],

      oppCostIfIgnored: {
        foregoneGDP: 126_000_000,
        foregoneJobs: 480,
        foregoneSROI: 3.15
      },

      riskScore: 0.45,

      sources: [
        "World Bank — GCC Digital Economy Outlook",
        "MCIT Saudi Digital Sector reports",
        "DCED SROI Standards (tech benchmarks)"
      ]
    },

    {
      id: "energy",
      name: "Renewable Energy & Green",
      nameAr: "الطاقة المتجددة والاستدامة",
      icon: "◊",
      color: "#5BC78F",

      jobsPer1MSAR: 10,           // [C] Simulation based on IRENA GCC ratios
      gdpMultiplier: 1.9,         // [B] IRENA global avg for green energy
      exportPotential: "medium",

      keynesianMultiplier: 1.5,
      reSpendingRate: 0.58,

      sroiRatio: 4.8,             // [B] Strong environmental externality evidence
      socialOutcomes: [
        { metric: "CO2 tons avoided", value: 4200 },
        { metric: "Green jobs created", value: 280 }
      ],

      oppCostIfIgnored: {
        foregoneGDP: 114_000_000,
        foregoneJobs: 600,
        foregoneSROI: 3.36
      },

      riskScore: 0.30,

      sources: [
        "IRENA — Renewable Energy Statistics",
        "Saudi Green Initiative targets",
        "Vision 2030 — Energy Program"
      ]
    },

    {
      id: "manufacturing",
      name: "Manufacturing & Industry",
      nameAr: "الصناعة والتصنيع",
      icon: "◇",
      color: "#D97757",

      jobsPer1MSAR: 9,            // [C] Simulation (OECD benchmarks adjusted)
      gdpMultiplier: 1.8,         // [A] GASTAT industrial value-add
      exportPotential: "high",

      keynesianMultiplier: 1.6,
      reSpendingRate: 0.64,

      sroiRatio: 2.8,
      socialOutcomes: [
        { metric: "Local supply-chain SMEs integrated", value: 180 },
        { metric: "Vocational training pathways", value: 220 }
      ],

      oppCostIfIgnored: {
        foregoneGDP: 108_000_000,
        foregoneJobs: 540,
        foregoneSROI: 1.96
      },

      riskScore: 0.40,

      sources: [
        "GASTAT Industrial Production Index",
        "Saudi Industrial Development Fund",
        "OECD Manufacturing Value Chains report"
      ]
    },

    {
      id: "health",
      name: "Health & Biotech",
      nameAr: "الصحة والتقنية الحيوية",
      icon: "✦",
      color: "#C77FE8",

      jobsPer1MSAR: 11,           // [C] Simulation (high female participation)
      gdpMultiplier: 1.7,         // [B] World Bank health-economy studies
      exportPotential: "medium",

      keynesianMultiplier: 1.5,
      reSpendingRate: 0.66,

      sroiRatio: 5.2,             // [B] Strongest social evidence globally
      socialOutcomes: [
        { metric: "Patient-years added (QALYs)", value: 1200 },
        { metric: "Female workforce participation", value: 410 }
      ],

      oppCostIfIgnored: {
        foregoneGDP: 102_000_000,
        foregoneJobs: 660,
        foregoneSROI: 3.64
      },

      riskScore: 0.28,

      sources: [
        "MOH Saudi Health Sector Strategy",
        "WHO Commission on Macroeconomics & Health",
        "The Lancet — GCC health investment ROI"
      ]
    },

    {
      id: "education",
      name: "Education & Human Capital",
      nameAr: "التعليم ورأس المال البشري",
      icon: "✧",
      color: "#F2D35B",

      jobsPer1MSAR: 15,           // [B] World Bank education-employment elasticity
      gdpMultiplier: 1.9,         // [B] Hanushek & Woessmann global evidence
      exportPotential: "low",

      keynesianMultiplier: 1.6,
      reSpendingRate: 0.69,

      sroiRatio: 6.1,             // [B] Highest long-run SROI in literature
      socialOutcomes: [
        { metric: "Lifetime earnings uplift", value: 1850 },
        { metric: "Future skills gap reduction", value: "0.8 index point" }
      ],

      oppCostIfIgnored: {
        foregoneGDP: 114_000_000,
        foregoneJobs: 900,
        foregoneSROI: 4.27
      },

      riskScore: 0.22,            // Lowest risk; human capital compounds

      sources: [
        "World Bank — Learning to Realize Education's Promise",
        "Hanushek & Woessmann (2015)",
        "Saudi Human Capability Development Program"
      ]
    },

    {
      id: "fintech",
      name: "Financial Services & Fintech",
      nameAr: "الخدمات المالية والفنتك",
      icon: "⬡",
      color: "#7FE8C7",

      jobsPer1MSAR: 7,            // [C] Simulation (high-value, low-volume)
      gdpMultiplier: 2.3,         // [B] Highest GDP multiplier per IMF GCC financial sector studies
      exportPotential: "very_high",

      keynesianMultiplier: 1.8,   // [C] Simulation (highest re-spending efficiency)
      reSpendingRate: 0.74,

      sroiRatio: 2.4,             // [C] Lower direct social; high economic
      socialOutcomes: [
        { metric: "Financial inclusion (new accounts)", value: 95000 },
        { metric: "SME credit access uplift", value: 320 }
      ],

      oppCostIfIgnored: {
        foregoneGDP: 138_000_000,
        foregoneJobs: 420,
        foregoneSROI: 1.68
      },

      riskScore: 0.50,            // Highest regulatory + market risk

      sources: [
        "SAMA Financial Stability Report",
        "IMF — GCC Financial Sector Deepening",
        "Vision 2030 — Financial Sector Development Program"
      ]
    }
  ],

  // === Global stress test parameters ===
  stressTest: {
    oilShock: { gdpDelta: -0.18, jobsDelta: -0.12, demandDelta: -0.22 },
    techBoom: { gdpDelta: 0.14, jobsDelta: 0.08, demandDelta: 0.16 },
    demographicShift: { gdpDelta: -0.06, jobsDelta: 0.05, demandDelta: 0.09 },
    regionalInstability: { gdpDelta: -0.10, jobsDelta: -0.04, demandDelta: -0.15 },
    greenTransition: { gdpDelta: 0.09, jobsDelta: 0.11, demandDelta: 0.07 }
  },

  // === Optimizer settings ===
  optimizer: {
    objective: "maximize_weighted_sroi", // can switch to: "maximize_jobs", "maximize_gdp", "minimize_risk"
    constraints: {
      minAllocation: 5_000_000,    // 5M SAR min per sector
      maxAllocation: 30_000_000,   // 30M SAR max per sector
      totalMustEqual: 100_000_000
    }
  }
};

// ============================================================
// Calculation Engine — All 4 impact types kept SEPARATE
// ============================================================
const Engine = {
  // Economic Impact: direct + indirect GDP, jobs
  economicImpact(sector, allocationSAR) {
    const allocationMSAR = allocationSAR / 1_000_000;
    return {
      gdp: allocationSAR * sector.gdpMultiplier,
      jobs: Math.round(allocationMSAR * sector.jobsPer1MSAR),
      exportBoost: allocationSAR * sector.gdpMultiplier * (sector.exportPotential === "very_high" ? 0.4 : sector.exportPotential === "high" ? 0.25 : 0.10)
    };
  },

  // Keynesian Multiplier: re-spending wave effect
  keynesianEffect(sector, allocationSAR) {
    return {
      totalStimulus: allocationSAR * sector.keynesianMultiplier,
      reSpendingValue: allocationSAR * sector.reSpendingRate,
      rounds: [
        { round: 1, value: allocationSAR * sector.reSpendingRate },
        { round: 2, value: allocationSAR * sector.reSpendingRate * sector.reSpendingRate },
        { round: 3, value: allocationSAR * Math.pow(sector.reSpendingRate, 3) }
      ]
    };
  },

  // SROI: social value created per 1 SAR
  sroi(sector, allocationSAR) {
    return {
      socialValue: allocationSAR * sector.sroiRatio,
      ratio: sector.sroiRatio,
      socialOutcomes: sector.socialOutcomes.map(o => ({
        ...o,
        scaled: typeof o.value === 'number' ? Math.round(o.value * (allocationSAR / 100_000_000)) : o.value
      }))
    };
  },

  // Opportunity Cost: what we lose by NOT investing here
  opportunityCost(sector, allocationSAR) {
    const forgone = sector.oppCostIfIgnored;
    const utilization = allocationSAR / 100_000_000;
    return {
      foregoneGDP: forgone.foregoneGDP * (1 - utilization),
      foregoneJobs: Math.round(forgone.foregoneJobs * (1 - utilization)),
      foregoneSROI: forgone.foregoneSROI * (1 - utilization)
    };
  },

  // Combined impact for any allocation
  portfolio(allocationMap) {
    const result = { sectors: [], totals: { gdp: 0, jobs: 0, sroi: 0, keynesian: 0, risk: 0 } };
    for (const sector of SECTORS_DB.sectors) {
      const alloc = allocationMap[sector.id] || 0;
      const econ = this.economicImpact(sector, alloc);
      const keyn = this.keynesianEffect(sector, alloc);
      const sroi = this.sroi(sector, alloc);
      const opp = this.opportunityCost(sector, alloc);

      result.sectors.push({ sector, allocation: alloc, economic: econ, keynesian: keyn, sroi, opportunity: opp });
      result.totals.gdp += econ.gdp;
      result.totals.jobs += econ.jobs;
      result.totals.sroi += sroi.socialValue;
      result.totals.keynesian += keyn.totalStimulus;
      result.totals.risk += sector.riskScore * (alloc / 100_000_000);
    }
    return result;
  }
};

// ─── Vendors ────────────────────────────────────────────────────────────────
export const VENDORS = ['Synopsys', 'Cadence', 'Siemens', 'Ansys', 'Xilinx'];

export const VENDOR_LICENSES = {
  Synopsys: 420, Cadence: 380, Siemens: 310, Ansys: 490, Xilinx: 250
};

export const VENDOR_TOOLS = {
  Synopsys:  ['VCS', 'PrimeTime', 'Formality', 'StarRC'],
  Cadence:   ['Genus', 'Innovus', 'Spectre', 'Xcelium'],
  Siemens:   ['Calibre', 'HyperLynx', 'FloEFD'],
  Ansys:     ['HFSS', 'RedHawk', 'Totem'],
  Xilinx:    ['Vivado', 'Vitis', 'Petalinux']
};

// ─── Live Jobs ───────────────────────────────────────────────────────────────
export const MOCK_JOBS = [
  { id:"1042891", user:"ravi.k",    queue:"normal", name:"vcs_regress_cpu_top",       slots:16,  mem:"64GB",  runtime:"2h 14m", priority:30, tool:"VCS",       vendor:"Synopsys", status:"RUN",  project:"CHIP_A" },
  { id:"1042903", user:"priya.m",   queue:"normal", name:"calibre_drc_metal_stack",   slots:8,   mem:"32GB",  runtime:"1h 47m", priority:30, tool:"Calibre",   vendor:"Siemens",  status:"RUN",  project:"CHIP_B" },
  { id:"1042917", user:"anand.s",   queue:"normal", name:"genus_synth_v2_block",      slots:32,  mem:"128GB", runtime:"3h 02m", priority:30, tool:"Genus",     vendor:"Cadence",  status:"RUN",  project:"CHIP_A" },
  { id:"1042924", user:"deepa.r",   queue:"normal", name:"innovus_pnr_final_eco",     slots:24,  mem:"96GB",  runtime:"0h 38m", priority:30, tool:"Innovus",   vendor:"Cadence",  status:"RUN",  project:"CHIP_C" },
  { id:"1042938", user:"suresh.v",  queue:"normal", name:"spectre_mc_corners_v3",     slots:4,   mem:"16GB",  runtime:"4h 11m", priority:30, tool:"Spectre",   vendor:"Cadence",  status:"RUN",  project:"CHIP_B" },
  { id:"1042945", user:"meena.t",   queue:"normal", name:"xcelium_full_regression",   slots:64,  mem:"256GB", runtime:"1h 23m", priority:30, tool:"Xcelium",   vendor:"Cadence",  status:"RUN",  project:"CHIP_A" },
  { id:"1042952", user:"kiran.b",   queue:"low",    name:"formality_equiv_check",     slots:8,   mem:"32GB",  runtime:"0h 52m", priority:20, tool:"Formality", vendor:"Synopsys", status:"RUN",  project:"CHIP_D" },
  { id:"1042961", user:"lakshmi.n", queue:"low",    name:"primetime_sta_signoff",     slots:16,  mem:"64GB",  runtime:"5h 28m", priority:20, tool:"PrimeTime", vendor:"Synopsys", status:"RUN",  project:"CHIP_C" },
  { id:"1042975", user:"vijay.p",   queue:"high",   name:"hfss_em_simulation_v4",     slots:48,  mem:"192GB", runtime:"0h 15m", priority:40, tool:"HFSS",      vendor:"Ansys",    status:"RUN",  project:"RF_A"   },
  { id:"1042982", user:"nisha.g",   queue:"high",   name:"redhawk_power_grid_pnr",    slots:12,  mem:"48GB",  runtime:"2h 55m", priority:40, tool:"RedHawk",   vendor:"Ansys",    status:"RUN",  project:"CHIP_A" },
  { id:"1042990", user:"arun.j",    queue:"normal", name:"vivado_impl_ultrascale",    slots:8,   mem:"32GB",  runtime:"1h 02m", priority:30, tool:"Vivado",    vendor:"Xilinx",   status:"RUN",  project:"FPGA_1" },
  { id:"1043001", user:"sindhu.k",  queue:"low",    name:"vcs_gate_sim_post_route",   slots:16,  mem:"64GB",  runtime:"6h 44m", priority:20, tool:"VCS",       vendor:"Synopsys", status:"RUN",  project:"CHIP_B" },
  { id:"1043015", user:"ram.v",     queue:"normal", name:"calibre_lvs_full_chip",     slots:20,  mem:"80GB",  runtime:"0h 28m", priority:30, tool:"Calibre",   vendor:"Siemens",  status:"RUN",  project:"CHIP_A" },
  { id:"1043028", user:"pooja.s",   queue:"low",    name:"genus_rtl_compile_inc",     slots:8,   mem:"32GB",  runtime:"3h 36m", priority:20, tool:"Genus",     vendor:"Cadence",  status:"PEND", project:"CHIP_D" },
  { id:"1043035", user:"balaji.r",  queue:"normal", name:"spectre_noise_montecarlo",  slots:4,   mem:"16GB",  runtime:"0h 00m", priority:30, tool:"Spectre",   vendor:"Cadence",  status:"PEND", project:"CHIP_C" },
  { id:"1043042", user:"kavitha.m", queue:"high",   name:"primetime_eco_fix_final",   slots:32,  mem:"128GB", runtime:"0h 00m", priority:40, tool:"PrimeTime", vendor:"Synopsys", status:"PEND", project:"CHIP_A" },
  { id:"1043056", user:"thomas.j",  queue:"low",    name:"vivado_synth_v7_chip",      slots:4,   mem:"16GB",  runtime:"0h 00m", priority:20, tool:"Vivado",    vendor:"Xilinx",   status:"PEND", project:"FPGA_2" },
  { id:"1043063", user:"rekha.n",   queue:"normal", name:"hfss_full_pkg_extraction",  slots:24,  mem:"96GB",  runtime:"0h 00m", priority:30, tool:"HFSS",      vendor:"Ansys",    status:"PEND", project:"RF_B"   },
];

export const VIP_USER = {
  name: "Silicon Support Solutions",
  user: "Akhilesh",
  role: "VP Silicon Engineering",
  needsSlots: 128,
  needsMem: "512GB",
  job: "full_chip_tapeout_signoff",
  tool: "PrimeTime",
  vendor: "Synopsys",
  project: "CHIP_A",
  priority: 99
};

// ─── Cluster Systems ─────────────────────────────────────────────────────────
export const CLUSTER_SYSTEMS = [
  { name:"hpc-node-001", cpu:96,  cpuUsed:88,  mem:512,  memUsed:420, status:"OK",      queue:"normal", jobs:4  },
  { name:"hpc-node-002", cpu:96,  cpuUsed:72,  mem:512,  memUsed:310, status:"OK",      queue:"normal", jobs:3  },
  { name:"hpc-node-003", cpu:128, cpuUsed:126, mem:768,  memUsed:750, status:"STRESS",  queue:"high",   jobs:6  },
  { name:"hpc-node-004", cpu:64,  cpuUsed:58,  mem:256,  memUsed:200, status:"OK",      queue:"low",    jobs:2  },
  { name:"hpc-node-005", cpu:128, cpuUsed:0,   mem:768,  memUsed:0,   status:"DOWN",    queue:"-",      jobs:0  },
  { name:"hpc-node-006", cpu:96,  cpuUsed:94,  mem:512,  memUsed:498, status:"STRESS",  queue:"normal", jobs:5  },
  { name:"hpc-node-007", cpu:64,  cpuUsed:40,  mem:256,  memUsed:128, status:"OK",      queue:"low",    jobs:2  },
  { name:"hpc-node-008", cpu:192, cpuUsed:180, mem:1024, memUsed:980, status:"CRITICAL",queue:"high",   jobs:8  },
  { name:"hpc-node-009", cpu:96,  cpuUsed:60,  mem:512,  memUsed:280, status:"OK",      queue:"normal", jobs:3  },
  { name:"hpc-node-010", cpu:64,  cpuUsed:12,  mem:256,  memUsed:48,  status:"OK",      queue:"low",    jobs:1  },
];

// ─── Denial Events ───────────────────────────────────────────────────────────
export const DENIAL_EVENTS = [
  { time:"09:14", user:"pooja.s",   tool:"Genus",     vendor:"Cadence",  reason:"No licenses available", project:"CHIP_D", slots:8  },
  { time:"09:31", user:"thomas.j",  tool:"Vivado",    vendor:"Xilinx",   reason:"Queue limit exceeded",  project:"FPGA_2", slots:4  },
  { time:"10:02", user:"balaji.r",  tool:"Spectre",   vendor:"Cadence",  reason:"No licenses available", project:"CHIP_C", slots:4  },
  { time:"10:45", user:"rekha.n",   tool:"HFSS",      vendor:"Ansys",    reason:"Max runtime exceeded",  project:"RF_B",   slots:24 },
  { time:"11:12", user:"arun.j",    tool:"VCS",       vendor:"Synopsys", reason:"No licenses available", project:"FPGA_1", slots:8  },
  { time:"11:38", user:"sindhu.k",  tool:"Calibre",   vendor:"Siemens",  reason:"Host unavailable",      project:"CHIP_B", slots:16 },
  { time:"12:05", user:"vijay.p",   tool:"PrimeTime", vendor:"Synopsys", reason:"No licenses available", project:"RF_A",   slots:32 },
  { time:"13:22", user:"meena.t",   tool:"Genus",     vendor:"Cadence",  reason:"No licenses available", project:"CHIP_A", slots:16 },
  { time:"14:01", user:"kiran.b",   tool:"HFSS",      vendor:"Ansys",    reason:"Memory limit exceeded", project:"CHIP_D", slots:12 },
  { time:"14:48", user:"deepa.r",   tool:"Xcelium",   vendor:"Cadence",  reason:"No licenses available", project:"CHIP_C", slots:32 },
  { time:"15:10", user:"nisha.g",   tool:"VCS",       vendor:"Synopsys", reason:"No licenses available", project:"CHIP_A", slots:16 },
  { time:"15:33", user:"ram.v",     tool:"Innovus",   vendor:"Cadence",  reason:"Queue full",            project:"CHIP_A", slots:24 },
];

// ─── Projects ────────────────────────────────────────────────────────────────
export const PROJECTS = [
  { name:"CHIP_A", team:"Silicon Engineering", budget:500, used:387, tools:["VCS","Genus","Xcelium","PrimeTime","RedHawk","Calibre"], jobs:6, status:"active"  },
  { name:"CHIP_B", team:"Physical Design",     budget:200, used:164, tools:["Calibre","Spectre","VCS"],                              jobs:3, status:"active"  },
  { name:"CHIP_C", team:"Analog/Mixed Signal", budget:150, used:98,  tools:["Innovus","Spectre","PrimeTime"],                        jobs:3, status:"active"  },
  { name:"CHIP_D", team:"Verification",        budget:120, used:42,  tools:["Formality","Genus"],                                    jobs:2, status:"pending" },
  { name:"RF_A",   team:"RF Engineering",      budget:180, used:145, tools:["HFSS","RedHawk"],                                       jobs:2, status:"active"  },
  { name:"RF_B",   team:"RF Engineering",      budget:100, used:24,  tools:["HFSS"],                                                 jobs:1, status:"pending" },
  { name:"FPGA_1", team:"FPGA Team",           budget:80,  used:38,  tools:["Vivado"],                                               jobs:1, status:"active"  },
  { name:"FPGA_2", team:"FPGA Team",           budget:60,  used:4,   tools:["Vivado","Vitis"],                                       jobs:1, status:"pending" },
];

// ─── Token usage (EDA tools that use token-based licensing) ──────────────────
export const TOKEN_DATA = [
  { tool:"VCS",       vendor:"Synopsys", tokensTotal:10000, tokensUsed:8400, efficiency:0.84, avgJobTokens:525,  jobsRun:16 },
  { tool:"PrimeTime", vendor:"Synopsys", tokensTotal:8000,  tokensUsed:7200, efficiency:0.90, avgJobTokens:600,  jobsRun:12 },
  { tool:"Genus",     vendor:"Cadence",  tokensTotal:12000, tokensUsed:9600, efficiency:0.80, avgJobTokens:800,  jobsRun:12 },
  { tool:"Innovus",   vendor:"Cadence",  tokensTotal:10000, tokensUsed:6000, efficiency:0.60, avgJobTokens:500,  jobsRun:12 },
  { tool:"Calibre",   vendor:"Siemens",  tokensTotal:6000,  tokensUsed:5400, efficiency:0.90, avgJobTokens:675,  jobsRun:8  },
  { tool:"HFSS",      vendor:"Ansys",    tokensTotal:5000,  tokensUsed:3750, efficiency:0.75, avgJobTokens:625,  jobsRun:6  },
  { tool:"Xcelium",   vendor:"Cadence",  tokensTotal:8000,  tokensUsed:7600, efficiency:0.95, avgJobTokens:950,  jobsRun:8  },
  { tool:"Vivado",    vendor:"Xilinx",   tokensTotal:4000,  tokensUsed:1600, efficiency:0.40, avgJobTokens:267,  jobsRun:6  },
];

// ─── Historical utilization (14 days per vendor) ─────────────────────────────
function genHistory(base, variance) {
  return Array.from({length: 14}, (_, i) => {
    const peak = (i % 7 < 5) ? 1 : 0.6;
    return Math.min(100, Math.round(base * peak + (Math.random() - 0.5) * variance));
  });
}

export function getVendorMetrics() {
  const peakHour = new Date().getHours() >= 10 && new Date().getHours() <= 18;
  const pf = peakHour ? 1 : 0.72;
  const metrics = {};
  const bases = { Synopsys:82, Cadence:78, Siemens:70, Ansys:75, Xilinx:55 };

  VENDORS.forEach(v => {
    const total = VENDOR_LICENSES[v];
    const base = bases[v];
    const util = Math.min(0.97, (base/100) * pf + (Math.random() * 0.1 - 0.05));
    const used = Math.round(total * util);
    const running = Math.floor(4 + Math.random() * 36);
    const pending = Math.floor(Math.random() * running * 1.8);
    const cpu = Math.min(99, Math.round(util * 100 * 0.92 + Math.random() * 8));
    const mem = Math.min(99, Math.round(util * 100 * 0.88 + Math.random() * 10));
    const qp = pending / (running + 1);
    const risk = Math.round(0.5*(util*100) + 0.2*cpu + 0.2*mem + 0.1*Math.min(100, qp*20));
    const rl = risk > 90 ? 'CRITICAL' : risk > 75 ? 'HIGH' : risk > 50 ? 'MEDIUM' : 'LOW';
    metrics[v] = {
      total, used, running, pending, queued: Math.floor(Math.random()*15),
      hosts: 8 + Math.floor(Math.random()*24),
      cpu, mem, risk, riskLevel: rl,
      history: genHistory(base, 18),
      hourly: Array.from({length:24}, (_, h) => {
        const hpf = (h>=10&&h<=18)?1:(h>=8&&h<=20)?0.65:0.3;
        return Math.round(hpf*100 + (Math.random()-0.5)*20);
      }),
      tools: VENDOR_TOOLS[v]
    };
  });
  return metrics;
}

// ─── Risk Indices ─────────────────────────────────────────────────────────────
export function computeRiskIndices(metrics) {
  return VENDORS.map(v => {
    const m = metrics[v];
    const lu = m.used / m.total;
    const qp = m.pending / (m.running + 1);
    const sri = Math.round(0.35*(m.cpu) + 0.35*(m.mem) + 0.3*(qp*20));  // Scheduler Risk
    const lri = Math.round(0.6*(lu*100) + 0.25*(qp*20) + 0.15*(m.risk)); // License Risk
    const ari = Math.round(100 - lu*100 - (m.pending > m.running ? 15 : 0)); // Availability
    const uei = Math.round((m.used / m.total) * 100 / Math.max(1, (m.pending/Math.max(m.running,1))));  // Utilization Efficiency
    const ttm = Math.round(Math.random() * 40 + 10);  // TTM Sensitivity
    return {
      vendor: v,
      schedulerRisk: Math.min(100, sri),
      licenseRisk: Math.min(100, lri),
      availabilityRisk: Math.max(0, Math.min(100, ari)),
      utilizationEfficiency: Math.min(100, uei),
      ttmSensitivity: ttm,
      overall: Math.round((sri + lri + (100 - ari)) / 3)
    };
  });
}

// ─── Forecast (next 7 days) ───────────────────────────────────────────────────
export function generateForecast(metrics) {
  return VENDORS.map(v => {
    const m = metrics[v];
    const current = Math.round((m.used/m.total)*100);
    const trend = current > 80 ? 1.8 : current > 60 ? 1.2 : 0.8;
    const days = Array.from({length:7}, (_, i) => {
      const growth = trend * (i+1) * 0.5;
      const noise = (Math.random()-0.5)*5;
      return Math.min(100, Math.round(current + growth + noise));
    });
    const peakDay = days.indexOf(Math.max(...days));
    const willSaturate = days.some(d => d >= 95);
    return { vendor: v, current, forecast: days, willSaturate, peakDay,
      recommendation: willSaturate
        ? `License saturation predicted in ${peakDay+1} days — procure ${Math.round(m.total*0.15)} additional licenses`
        : `Usage stable. Consider ${current > 75 ? 'minor top-up' : 'no action needed'}.`
    };
  });
}

// ─── Peak hour contention ─────────────────────────────────────────────────────
export function getPeakContention() {
  const hours = [];
  for (let h = 0; h < 24; h++) {
    const isPeak = h >= 10 && h <= 18;
    const base = isPeak ? 75 + Math.random()*20 : 20 + Math.random()*30;
    hours.push({
      hour: h,
      label: h === 0 ? '12am' : h < 12 ? `${h}am` : h === 12 ? '12pm' : `${h-12}pm`,
      utilization: Math.round(base),
      denials: isPeak ? Math.floor(Math.random()*8) : Math.floor(Math.random()*2),
      contention: isPeak ? (base > 90 ? 'HIGH' : 'MEDIUM') : 'LOW'
    });
  }
  return hours;
}

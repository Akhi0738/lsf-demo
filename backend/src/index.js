import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';
import * as XLSX from 'xlsx';
import {
  MOCK_JOBS, VIP_USER, CLUSTER_SYSTEMS, DENIAL_EVENTS,
  PROJECTS, TOKEN_DATA, VENDORS,
  getVendorMetrics, computeRiskIndices, generateForecast, getPeakContention
} from './mockData.js';

const app = express();
app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ─── Helper ───────────────────────────────────────────────────────────────────
function buildDashboardContext(metrics, anomalies, indices) {
  const lines = ['=== LSF ENTERPRISE DASHBOARD — LIVE SNAPSHOT ===', ''];

  lines.push('VENDOR METRICS:');
  VENDORS.forEach(v => {
    const m = metrics[v];
    lines.push(`  ${v}: ${m.used}/${m.total} licenses (${Math.round(m.used/m.total*100)}%), ` +
      `CPU=${m.cpu}%, MEM=${m.mem}%, running=${m.running}, pending=${m.pending}, risk=${m.risk} [${m.riskLevel}]`);
  });

  lines.push('\nRISK INDICES:');
  indices.forEach(r => {
    lines.push(`  ${r.vendor}: SRI=${r.schedulerRisk}, LRI=${r.licenseRisk}, ARI=${r.availabilityRisk}, UEI=${r.utilizationEfficiency}, TTM=${r.ttmSensitivity}`);
  });

  lines.push('\nCURRENT JOBS RUNNING:');
  MOCK_JOBS.filter(j => j.status === 'RUN').forEach(j => {
    lines.push(`  [${j.id}] ${j.user} | ${j.tool}/${j.vendor} | slots=${j.slots} | ${j.project} | ${j.runtime}`);
  });

  lines.push('\nDENIAL EVENTS TODAY:');
  DENIAL_EVENTS.slice(0, 6).forEach(d => {
    lines.push(`  ${d.time} - ${d.user}: ${d.tool} (${d.vendor}) denied — ${d.reason}`);
  });

  lines.push('\nPROJECT ALLOCATIONS:');
  PROJECTS.forEach(p => {
    lines.push(`  ${p.name} [${p.team}]: ${p.used}/${p.budget} tokens used (${Math.round(p.used/p.budget*100)}%)`);
  });

  lines.push('\nCLUSTER SYSTEMS:');
  CLUSTER_SYSTEMS.forEach(s => {
    lines.push(`  ${s.name}: CPU ${s.cpuUsed}/${s.cpu}, MEM ${s.memUsed}/${s.mem}GB, status=${s.status}, jobs=${s.jobs}`);
  });

  if (anomalies?.length) {
    lines.push('\nANOMALIES:');
    anomalies.forEach(a => lines.push(`  [${a.sev.toUpperCase()}] ${a.vendor} — ${a.type}: ${a.msg}`));
  }

  return lines.join('\n');
}

function detectAnomalies(metrics) {
  const anomalies = [];
  VENDORS.forEach(v => {
    const m = metrics[v];
    const avgH = m.history.reduce((a, b) => a + b, 0) / m.history.length;
    const pct = (m.used / m.total) * 100;
    if (pct > avgH * 1.3) anomalies.push({ vendor: v, type: 'spike', sev: 'critical', msg: `Usage ${Math.round(pct)}% vs avg ${Math.round(avgH)}% — ${Math.round(pct/avgH*100-100)}% spike` });
    if (m.pending > m.running * 2) anomalies.push({ vendor: v, type: 'queue', sev: 'high', msg: `${m.pending} pending vs ${m.running} running — queue pressure` });
    if (m.cpu > 90 && m.mem > 90) anomalies.push({ vendor: v, type: 'saturation', sev: 'critical', msg: `CPU ${m.cpu}% & MEM ${m.mem}% — full saturation` });
    if (m.used === m.total) anomalies.push({ vendor: v, type: 'starvation', sev: 'critical', msg: `All ${m.total} licenses consumed — starvation` });
  });
  return anomalies;
}

// ─── Routes ───────────────────────────────────────────────────────────────────

// Dashboard overview
app.get('/api/dashboard', (req, res) => {
  const metrics = getVendorMetrics();
  const anomalies = detectAnomalies(metrics);
  const indices = computeRiskIndices(metrics);
  const forecast = generateForecast(metrics);
  const peakContention = getPeakContention();

  const totalLic = VENDORS.reduce((a, v) => a + metrics[v].total, 0);
  const usedLic = VENDORS.reduce((a, v) => a + metrics[v].used, 0);
  const totalRunning = MOCK_JOBS.filter(j => j.status === 'RUN').length;
  const totalPending = MOCK_JOBS.filter(j => j.status === 'PEND').length;
  const criticalVendors = VENDORS.filter(v => metrics[v].riskLevel === 'CRITICAL').length;
  const systemsOnline = CLUSTER_SYSTEMS.filter(s => s.status !== 'DOWN').length;

  res.json({
    summary: { totalLic, usedLic, utilPct: Math.round(usedLic/totalLic*100), totalRunning, totalPending, criticalVendors, systemsOnline, totalSystems: CLUSTER_SYSTEMS.length },
    metrics, anomalies, indices, forecast, peakContention,
    jobs: MOCK_JOBS, vipUser: VIP_USER,
    systems: CLUSTER_SYSTEMS,
    denials: DENIAL_EVENTS,
    projects: PROJECTS,
    tokens: TOKEN_DATA
  });
});

// Anomalies only
app.get('/api/anomalies', (req, res) => {
  const metrics = getVendorMetrics();
  res.json(detectAnomalies(metrics));
});

// Risk indices
app.get('/api/risk-indices', (req, res) => {
  const metrics = getVendorMetrics();
  res.json(computeRiskIndices(metrics));
});

// License forecast
app.get('/api/forecast', (req, res) => {
  const metrics = getVendorMetrics();
  res.json(generateForecast(metrics));
});

// Denial analysis
app.get('/api/denials', (req, res) => {
  const byVendor = {};
  const byTool = {};
  const byReason = {};
  DENIAL_EVENTS.forEach(d => {
    byVendor[d.vendor] = (byVendor[d.vendor] || 0) + 1;
    byTool[d.tool] = (byTool[d.tool] || 0) + 1;
    byReason[d.reason] = (byReason[d.reason] || 0) + 1;
  });
  res.json({ events: DENIAL_EVENTS, byVendor, byTool, byReason, total: DENIAL_EVENTS.length });
});

// Project allocation
app.get('/api/projects', (req, res) => {
  const enriched = PROJECTS.map(p => ({
    ...p,
    utilizationPct: Math.round(p.used / p.budget * 100),
    jobs: MOCK_JOBS.filter(j => j.project === p.name),
    runningJobs: MOCK_JOBS.filter(j => j.project === p.name && j.status === 'RUN').length,
    pendingJobs: MOCK_JOBS.filter(j => j.project === p.name && j.status === 'PEND').length,
  }));
  res.json(enriched);
});

// Token efficiency
app.get('/api/tokens', (req, res) => {
  const overall = TOKEN_DATA.reduce((a, t) => a + t.tokensUsed, 0) /
                  TOKEN_DATA.reduce((a, t) => a + t.tokensTotal, 0);
  res.json({ tokens: TOKEN_DATA, overallEfficiency: Math.round(overall * 100) });
});

// Peak hour contention
app.get('/api/peak-contention', (req, res) => {
  res.json(getPeakContention());
});

// Export to Excel
app.get('/api/export', (req, res) => {
  const metrics = getVendorMetrics();
  const indices = computeRiskIndices(metrics);
  const wb = XLSX.utils.book_new();

  // Sheet 1: Vendor summary
  const vendorRows = VENDORS.map(v => ({
    Vendor: v, Total: metrics[v].total, Used: metrics[v].used,
    'Util%': Math.round(metrics[v].used/metrics[v].total*100),
    'CPU%': metrics[v].cpu, 'MEM%': metrics[v].mem,
    Running: metrics[v].running, Pending: metrics[v].pending,
    Risk: metrics[v].risk, Level: metrics[v].riskLevel
  }));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(vendorRows), 'Vendor Summary');

  // Sheet 2: Jobs
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(MOCK_JOBS), 'Active Jobs');

  // Sheet 3: Denials
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(DENIAL_EVENTS), 'Denial Events');

  // Sheet 4: Projects
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(PROJECTS), 'Projects');

  // Sheet 5: Risk Indices
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(indices), 'Risk Indices');

  // Sheet 6: Tokens
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(TOKEN_DATA), 'Token Efficiency');

  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  res.setHeader('Content-Disposition', 'attachment; filename=lsf_report.xlsx');
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.send(buf);
});

// ─── Claude AI Ask ────────────────────────────────────────────────────────────
app.post('/api/ai/ask', async (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ error: 'Question required' });

  const metrics = getVendorMetrics();
  const anomalies = detectAnomalies(metrics);
  const indices = computeRiskIndices(metrics);
  const context = buildDashboardContext(metrics, anomalies, indices);

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 512,
      system: `You are an expert LSF (Load Sharing Facility) EDA cluster analyst and site reliability engineer at a semiconductor company. You have access to real-time dashboard data including license utilization, job queues, denial events, project allocations, risk indices (SRI/LRI/ARI/UEI/TTM), and cluster health. Answer concisely and specifically using the live data. Focus on actionable insights. Use bullet points where helpful. Keep responses under 200 words unless deeper analysis is requested.`,
      messages: [{ role: 'user', content: `Live Dashboard Data:\n${context}\n\nQuestion: ${question}` }]
    });
    res.json({ answer: message.content[0].text, usage: message.usage });
  } catch (err) {
    console.error('Claude API error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ─── Claude AI Insights (auto-generated) ──────────────────────────────────────
app.get('/api/ai/insights', async (req, res) => {
  const metrics = getVendorMetrics();
  const anomalies = detectAnomalies(metrics);
  const indices = computeRiskIndices(metrics);
  const forecast = generateForecast(metrics);
  const context = buildDashboardContext(metrics, anomalies, indices);

  const forecastSummary = forecast.map(f =>
    `${f.vendor}: current ${f.current}%, ${f.willSaturate ? 'WILL SATURATE in ' + (f.peakDay+1) + ' days' : 'stable'}`
  ).join('; ');

  try {
    const message = await anthropic.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      system: `You are an LSF cluster analyst. Return ONLY a JSON array of insights. Each insight: { "vendor": string, "severity": "critical"|"high"|"medium"|"low", "category": "license"|"performance"|"forecast"|"project"|"denial", "title": string, "detail": string (max 30 words), "recommendation": string (max 25 words) }. Return 6-8 insights covering different vendors and categories. No markdown, no prose — pure JSON array.`,
      messages: [{ role: 'user', content: `Dashboard:\n${context}\n\nForecast: ${forecastSummary}\n\nGenerate 6-8 prioritized insights as JSON array.` }]
    });

    let raw = message.content[0].text.trim();
    if (raw.startsWith('```')) raw = raw.replace(/```json?/g, '').replace(/```/g, '').trim();
    const insights = JSON.parse(raw);
    res.json({ insights });
  } catch (err) {
    console.error('Claude insights error:', err.message);
    // Fallback rule-based insights
    const fallback = VENDORS.map(v => {
      const m = metrics[v];
      const pct = Math.round(m.used/m.total*100);
      return {
        vendor: v, severity: m.riskLevel.toLowerCase(),
        category: pct > 85 ? 'license' : 'performance',
        title: pct > 85 ? `${v} license saturation risk` : `${v} operating normally`,
        detail: `${pct}% utilization, ${m.pending} jobs pending, CPU ${m.cpu}% MEM ${m.mem}%`,
        recommendation: pct > 85 ? `Provision +${Math.round(m.total*0.15)} licenses immediately` : `No action required`
      };
    });
    res.json({ insights: fallback });
  }
});

// ─── VIP scheduling recommendation ───────────────────────────────────────────
app.post('/api/ai/vip-schedule', async (req, res) => {
  const metrics = getVendorMetrics();
  const context = buildDashboardContext(metrics, [], computeRiskIndices(metrics));

  const vipInfo = `VIP Job Request: ${VIP_USER.name} (${VIP_USER.role}) needs to run "${VIP_USER.job}" requiring ${VIP_USER.needsSlots} slots, ${VIP_USER.needsMem} memory, using ${VIP_USER.tool} (${VIP_USER.vendor}) for project ${VIP_USER.project}.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 400,
      system: `You are an LSF scheduling expert. Given cluster state and a VIP job request, determine: 1) Can the job run NOW? 2) If yes, which nodes/resources? 3) If no, what jobs should be preempted or when can it run? Be specific and decisive. Under 150 words.`,
      messages: [{ role: 'user', content: `${context}\n\n${vipInfo}\n\nProvide scheduling recommendation.` }]
    });
    res.json({ recommendation: message.content[0].text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`LSF Dashboard API running on http://localhost:${PORT}`));

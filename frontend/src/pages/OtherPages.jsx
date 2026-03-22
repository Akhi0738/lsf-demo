import React from 'react';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, XAxis, YAxis, Tooltip,
  CartesianGrid, Cell, Legend
} from 'recharts';
import { SectionTitle, MiniBar, StatusDot, VENDOR_COLORS } from '../components/ui.jsx';

const TT = { contentStyle: { background: '#141923', border: '1px solid #1e2d40', borderRadius: 4, fontSize: 11 } };
const GRID = <CartesianGrid strokeDasharray="3 3" stroke="#1e2d40" />;
const XTICK = { fontSize: 10, fill: '#3d5070' };
const YTICK = { fontSize: 10, fill: '#3d5070' };

// ─── Denial Analysis ──────────────────────────────────────────────────────────
export function DenialAnalysis({ data }) {
  const { denials } = data;
  const byVendor = {};
  const byTool = {};
  const byReason = {};
  denials.forEach(d => {
    byVendor[d.vendor] = (byVendor[d.vendor] || 0) + 1;
    byTool[d.tool] = (byTool[d.tool] || 0) + 1;
    byReason[d.reason] = (byReason[d.reason] || 0) + 1;
  });

  const vendorChart = Object.entries(byVendor).map(([k, v]) => ({ name: k, denials: v, fill: VENDOR_COLORS[k] || '#6b7280' }));
  const toolChart = Object.entries(byTool).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ name: k, denials: v }));
  const reasonChart = Object.entries(byReason).map(([k, v]) => ({ name: k.replace('No licenses available', 'No lic.'), count: v }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        <StatMini label="Total Denials Today" value={denials.length} color="#ef4444" />
        <StatMini label="Most Denied Tool" value={toolChart[0]?.name} color="#f59e0b" />
        <StatMini label="Top Reason" value="No licenses available" color="#8b5cf6" small />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
        <div className="card">
          <SectionTitle>Denials by vendor</SectionTitle>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={vendorChart} margin={{ left: -10, right: 10 }}>
              {GRID}<XAxis dataKey="name" tick={XTICK} /><YAxis tick={YTICK} />
              <Tooltip {...TT} />
              <Bar dataKey="denials" radius={[3, 3, 0, 0]}>
                {vendorChart.map(e => <Cell key={e.name} fill={e.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <SectionTitle>Denials by tool</SectionTitle>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={toolChart} layout="vertical" margin={{ left: 40, right: 10 }}>
              {GRID}<XAxis type="number" tick={XTICK} /><YAxis dataKey="name" type="category" tick={{ fontSize: 9, fill: '#3d5070' }} width={60} />
              <Tooltip {...TT} />
              <Bar dataKey="denials" fill="#3b82f6" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <SectionTitle>By reason</SectionTitle>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={reasonChart} layout="vertical" margin={{ left: 60, right: 10 }}>
              {GRID}<XAxis type="number" tick={XTICK} /><YAxis dataKey="name" type="category" tick={{ fontSize: 9, fill: '#3d5070' }} width={80} />
              <Tooltip {...TT} />
              <Bar dataKey="count" fill="#ef4444" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '10px 14px', background: 'var(--card2)', borderBottom: '1px solid var(--border)' }}>
          <SectionTitle>Denial event log</SectionTitle>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--card2)' }}>
              {['Time', 'User', 'Tool', 'Vendor', 'Project', 'Slots', 'Reason'].map(h => (
                <th key={h} style={{ padding: '7px 12px', textAlign: 'left', fontSize: 9, color: 'var(--text3)', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {denials.map((d, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--card2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '7px 12px', fontFamily: 'var(--mono)', fontSize: 11, color: '#f59e0b' }}>{d.time}</td>
                <td style={{ padding: '7px 12px', fontSize: 11 }}>{d.user}</td>
                <td style={{ padding: '7px 12px', fontSize: 11, fontWeight: 600, color: VENDOR_COLORS[d.vendor] || '#e2e8f4' }}>{d.tool}</td>
                <td style={{ padding: '7px 12px', fontSize: 11, color: 'var(--text2)' }}>{d.vendor}</td>
                <td style={{ padding: '7px 12px', fontSize: 11, fontFamily: 'var(--mono)', color: '#06b6d4' }}>{d.project}</td>
                <td style={{ padding: '7px 12px', fontSize: 11, fontFamily: 'var(--mono)' }}>{d.slots}</td>
                <td style={{ padding: '7px 12px', fontSize: 11, color: '#fca5a5' }}>{d.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Peak Contention ──────────────────────────────────────────────────────────
export function PeakContention({ data }) {
  const { peakContention: hours } = data;
  const peakHours = hours.filter(h => h.contention === 'HIGH');
  const totalDenials = hours.reduce((a, h) => a + h.denials, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        <StatMini label="Peak Hours (HIGH contention)" value={peakHours.length} color="#ef4444" />
        <StatMini label="Total Denials Today" value={totalDenials} color="#f59e0b" />
        <StatMini label="Avg Peak Utilization" value={Math.round(peakHours.reduce((a,h)=>a+h.utilization,0)/(peakHours.length||1)) + '%'} color="#3b82f6" />
      </div>

      <div className="card">
        <SectionTitle>Hourly utilization &amp; denial heatmap</SectionTitle>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={hours} margin={{ left: -10, right: 10, bottom: 0 }}>
            {GRID}
            <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#3d5070' }} interval={1} />
            <YAxis tick={YTICK} domain={[0, 100]} />
            <Tooltip {...TT} formatter={(v, n) => [n === 'utilization' ? `${v}%` : v, n === 'utilization' ? 'Utilization' : 'Denials']} />
            <Bar dataKey="utilization" radius={[2, 2, 0, 0]}>
              {hours.map(h => <Cell key={h.hour} fill={h.contention === 'HIGH' ? '#ef4444' : h.contention === 'MEDIUM' ? '#f59e0b' : '#22c55e'} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <SectionTitle>Denial events by hour</SectionTitle>
        <ResponsiveContainer width="100%" height={150}>
          <AreaChart data={hours} margin={{ left: -10, right: 10 }}>
            {GRID}
            <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#3d5070' }} interval={1} />
            <YAxis tick={YTICK} />
            <Tooltip {...TT} />
            <Area type="monotone" dataKey="denials" stroke="#ef4444" fill="#ef444420" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <SectionTitle>Contention legend</SectionTitle>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {[['HIGH', '#ef4444', '>85% util'], ['MEDIUM', '#f59e0b', '60–85%'], ['LOW', '#22c55e', '<60%']].map(([l, c, d]) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: c, display: 'inline-block' }} />
              <strong style={{ color: c }}>{l}</strong>
              <span style={{ color: 'var(--text2)' }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Project Allocation ───────────────────────────────────────────────────────
export function ProjectAlloc({ data }) {
  const { projects, jobs } = data;
  const chartData = projects.map(p => ({
    name: p.name, used: p.used, budget: p.budget, remaining: p.budget - p.used,
    pct: Math.round(p.used / p.budget * 100)
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div className="card">
          <SectionTitle>Token budget utilization by project</SectionTitle>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ left: -10, right: 10 }}>
              {GRID}<XAxis dataKey="name" tick={XTICK} /><YAxis tick={YTICK} />
              <Tooltip {...TT} />
              <Bar dataKey="used" stackId="a" fill="#3b82f6" name="Used" radius={[0,0,0,0]} />
              <Bar dataKey="remaining" stackId="a" fill="#1e3a8a" name="Remaining" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <SectionTitle>Project status overview</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {projects.map(p => {
              const pct = Math.round(p.used / p.budget * 100);
              const color = pct > 90 ? '#ef4444' : pct > 70 ? '#f59e0b' : '#22c55e';
              return (
                <div key={p.name} style={{ padding: '8px 10px', background: 'var(--card2)', borderRadius: 6, border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#06b6d4', marginRight: 8 }}>{p.name}</span>
                      <span style={{ fontSize: 10, color: 'var(--text2)' }}>{p.team}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span style={{ fontSize: 9, color, fontFamily: 'var(--mono)' }}>{pct}%</span>
                      <span style={{ fontSize: 9, padding: '1px 5px', borderRadius: 3, background: p.status === 'active' ? '#052e16' : '#1a1005', color: p.status === 'active' ? '#86efac' : '#fcd34d', border: `1px solid ${p.status === 'active' ? '#166534' : '#78350f'}` }}>{p.status}</span>
                    </div>
                  </div>
                  <MiniBar value={pct} color={color} height={4} />
                  <div style={{ display: 'flex', gap: 12, marginTop: 4, fontSize: 9, color: 'var(--text3)' }}>
                    <span>{p.used}/{p.budget} tokens</span>
                    <span>Tools: {p.tools.slice(0, 3).join(', ')}{p.tools.length > 3 ? '...' : ''}</span>
                    <span>Jobs: {jobs.filter(j => j.project === p.name).length}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Token Efficiency ─────────────────────────────────────────────────────────
export function TokenEfficiency({ data }) {
  const { tokens } = data;
  const overall = Math.round(tokens.reduce((a,t)=>a+t.tokensUsed,0)/tokens.reduce((a,t)=>a+t.tokensTotal,0)*100);
  const chartData = tokens.map(t => ({ name: t.tool, efficiency: Math.round(t.efficiency * 100), used: t.tokensUsed, total: t.tokensTotal }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        <StatMini label="Overall Token Efficiency" value={`${overall}%`} color={overall > 80 ? '#22c55e' : '#f59e0b'} />
        <StatMini label="Most Efficient Tool" value={tokens.sort((a,b)=>b.efficiency-a.efficiency)[0]?.tool} color="#22c55e" />
        <StatMini label="Least Efficient Tool" value={tokens.sort((a,b)=>a.efficiency-b.efficiency)[0]?.tool} color="#ef4444" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 12 }}>
        <div className="card">
          <SectionTitle>Token efficiency by tool (%)</SectionTitle>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ left: -10, right: 10 }}>
              {GRID}<XAxis dataKey="name" tick={XTICK} /><YAxis domain={[0,100]} tick={YTICK} />
              <Tooltip {...TT} formatter={v => [`${v}%`, 'Efficiency']} />
              <Bar dataKey="efficiency" radius={[3,3,0,0]}>
                {chartData.map(e => <Cell key={e.name} fill={e.efficiency >= 85 ? '#22c55e' : e.efficiency >= 70 ? '#f59e0b' : '#ef4444'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <SectionTitle>Token assessment</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {tokens.sort((a,b)=>b.efficiency-a.efficiency).map(t => {
              const eff = Math.round(t.efficiency * 100);
              const color = eff >= 85 ? '#22c55e' : eff >= 70 ? '#f59e0b' : '#ef4444';
              return (
                <div key={t.tool} style={{ padding: '7px 10px', background: 'var(--card2)', borderRadius: 5, border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: VENDOR_COLORS[t.vendor] || 'var(--text)' }}>{t.tool}</span>
                    <span style={{ fontSize: 11, fontFamily: 'var(--mono)', color }}>{eff}%</span>
                  </div>
                  <MiniBar value={eff} color={color} height={3} />
                  <div style={{ display: 'flex', gap: 10, marginTop: 3, fontSize: 9, color: 'var(--text3)' }}>
                    <span>{t.tokensUsed}/{t.tokensTotal}</span>
                    <span>{t.jobsRun} jobs</span>
                    <span>avg {t.avgJobTokens} tok/job</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── License Risk Forecast ────────────────────────────────────────────────────
export function LicenseForecast({ data }) {
  const { forecast } = data;
  const days = ['D+1','D+2','D+3','D+4','D+5','D+6','D+7'];
  const lineData = days.map((d, i) => {
    const obj = { day: d };
    forecast.forEach(f => { obj[f.vendor] = f.forecast[i]; });
    return obj;
  });
  const satVendors = forecast.filter(f => f.willSaturate);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {satVendors.length > 0 && (
        <div style={{ background: '#120808', border: '1px solid #7f1d1d', borderRadius: 8, padding: '10px 14px', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <span style={{ color: '#ef4444', fontSize: 14, marginTop: 1 }}>⚠</span>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fca5a5', marginBottom: 4 }}>License saturation predicted</div>
            {satVendors.map(f => (
              <div key={f.vendor} style={{ fontSize: 11, color: '#f87171', marginBottom: 2 }}>
                {f.vendor}: {f.recommendation}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <SectionTitle>7-day license utilization forecast</SectionTitle>
        <div style={{ display: 'flex', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
          {Object.entries(VENDOR_COLORS).map(([v, c]) => (
            <span key={v} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: 'var(--text2)' }}>
              <span style={{ width: 10, height: 3, background: c, display: 'inline-block', borderRadius: 2 }} />{v}
            </span>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData} margin={{ left: -10, right: 20 }}>
            {GRID}
            <XAxis dataKey="day" tick={XTICK} />
            <YAxis domain={[0, 100]} tick={YTICK} tickFormatter={v => `${v}%`} />
            <Tooltip {...TT} formatter={v => [`${v}%`]} />
            <Line stroke="#ef444444" strokeDasharray="4 4" type="monotone" dataKey="__threshold" dot={false} />
            {forecast.map(f => (
              <Line key={f.vendor} type="monotone" dataKey={f.vendor} stroke={VENDOR_COLORS[f.vendor]} dot={false} strokeWidth={f.willSaturate ? 2.5 : 1.5} strokeDasharray={f.willSaturate ? '0' : '3 3'} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
        {forecast.map(f => (
          <div key={f.vendor} className="card" style={{ borderColor: f.willSaturate ? '#7f1d1d' : 'var(--border)' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: VENDOR_COLORS[f.vendor], marginBottom: 6 }}>{f.vendor}</div>
            <div style={{ fontSize: 10, color: 'var(--text2)', marginBottom: 2 }}>Current: <span style={{ fontFamily: 'var(--mono)', color: 'var(--text)' }}>{f.current}%</span></div>
            <div style={{ fontSize: 10, color: 'var(--text2)', marginBottom: 6 }}>D+7 peak: <span style={{ fontFamily: 'var(--mono)', color: f.willSaturate ? '#ef4444' : '#22c55e' }}>{Math.max(...f.forecast)}%</span></div>
            <div style={{ fontSize: 9, color: f.willSaturate ? '#fca5a5' : 'var(--text3)', lineHeight: 1.5 }}>{f.recommendation}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Risk Indices ─────────────────────────────────────────────────────────────
export function RiskIndices({ data }) {
  const { indices } = data;
  const radarData = [
    { idx: 'Sched Risk', ...Object.fromEntries(indices.map(i => [i.vendor, i.schedulerRisk])) },
    { idx: 'License Risk', ...Object.fromEntries(indices.map(i => [i.vendor, i.licenseRisk])) },
    { idx: 'Avail Risk', ...Object.fromEntries(indices.map(i => [i.vendor, i.availabilityRisk])) },
    { idx: 'Util Efficiency', ...Object.fromEntries(indices.map(i => [i.vendor, i.utilizationEfficiency])) },
    { idx: 'TTM Sensitivity', ...Object.fromEntries(indices.map(i => [i.vendor, i.ttmSensitivity])) },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div className="card">
          <SectionTitle>Risk index radar</SectionTitle>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1e2d40" />
              <PolarAngleAxis dataKey="idx" tick={{ fontSize: 10, fill: '#3d5070' }} />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 8, fill: '#3d5070' }} />
              {indices.map(i => (
                <Radar key={i.vendor} name={i.vendor} dataKey={i.vendor} stroke={VENDOR_COLORS[i.vendor]} fill={VENDOR_COLORS[i.vendor]} fillOpacity={0.1} strokeWidth={1.5} />
              ))}
              <Tooltip {...TT} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <SectionTitle>Index breakdown per vendor</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {indices.map(idx => (
              <div key={idx.vendor} style={{ padding: '8px 10px', background: 'var(--card2)', borderRadius: 6, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: VENDOR_COLORS[idx.vendor], marginBottom: 8 }}>{idx.vendor}</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                  {[['SRI', idx.schedulerRisk, 'Scheduler Risk'], ['LRI', idx.licenseRisk, 'License Risk'], ['ARI', idx.availabilityRisk, 'Availability Risk'], ['UEI', idx.utilizationEfficiency, 'Util Efficiency'], ['TTM', idx.ttmSensitivity, 'TTM Sensitivity']].map(([k, v, label]) => {
                    const c = k === 'UEI' ? (v > 80 ? '#22c55e' : '#f59e0b') : (v > 75 ? '#ef4444' : v > 50 ? '#f59e0b' : '#22c55e');
                    return (
                      <div key={k}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--text3)', marginBottom: 2 }}>
                          <span>{label}</span><span style={{ fontFamily: 'var(--mono)', color: c }}>{v}</span>
                        </div>
                        <MiniBar value={v} color={c} height={3} />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <SectionTitle>Comparative risk index bar chart</SectionTitle>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={indices.map(i => ({ name: i.vendor, SRI: i.schedulerRisk, LRI: i.licenseRisk, ARI: i.availabilityRisk, UEI: i.utilizationEfficiency, TTM: i.ttmSensitivity }))} margin={{ left: -10, right: 10 }}>
            {GRID}<XAxis dataKey="name" tick={XTICK} /><YAxis domain={[0,100]} tick={YTICK} />
            <Tooltip {...TT} />
            <Bar dataKey="SRI" fill="#ef4444" name="Scheduler Risk" />
            <Bar dataKey="LRI" fill="#f59e0b" name="License Risk" />
            <Bar dataKey="ARI" fill="#3b82f6" name="Avail Risk" />
            <Bar dataKey="UEI" fill="#22c55e" name="Util Efficiency" />
            <Bar dataKey="TTM" fill="#8b5cf6" name="TTM Sensitivity" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── Systems ──────────────────────────────────────────────────────────────────
export function Systems({ data }) {
  const { systems } = data;
  const up = systems.filter(s => s.status !== 'DOWN').length;
  const critical = systems.filter(s => s.status === 'CRITICAL').length;
  const totalCpu = systems.reduce((a, s) => a + s.cpuUsed, 0);
  const maxCpu = systems.reduce((a, s) => a + s.cpu, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
        <StatMini label="Nodes Online" value={`${up}/${systems.length}`} color="#22c55e" />
        <StatMini label="Critical Nodes" value={critical} color="#ef4444" />
        <StatMini label="Total CPU Used" value={`${totalCpu}/${maxCpu}`} color="#3b82f6" />
        <StatMini label="Avg CPU Util" value={Math.round(totalCpu/maxCpu*100) + '%'} color="#f59e0b" />
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--card2)' }}>
              {['Node', 'Status', 'Queue', 'CPU Used/Total', 'CPU %', 'MEM Used/Total (GB)', 'MEM %', 'Jobs'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 9, color: 'var(--text3)', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {systems.map(s => {
              const cpuPct = Math.round(s.cpuUsed / s.cpu * 100);
              const memPct = Math.round(s.memUsed / s.mem * 100);
              const statusColor = { OK: '#22c55e', STRESS: '#f59e0b', DOWN: '#6b7280', CRITICAL: '#ef4444' };
              return (
                <tr key={s.name} style={{ borderBottom: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--card2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 11, color: '#93c5fd' }}>{s.name}</td>
                  <td style={{ padding: '8px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <StatusDot status={s.status} />
                      <span style={{ fontSize: 10, fontWeight: 700, color: statusColor[s.status] }}>{s.status}</span>
                    </div>
                  </td>
                  <td style={{ padding: '8px 12px', fontSize: 10, color: 'var(--text2)' }}>{s.queue}</td>
                  <td style={{ padding: '8px 12px' }}>
                    <div style={{ fontSize: 10, fontFamily: 'var(--mono)', marginBottom: 3 }}>{s.cpuUsed}/{s.cpu}</div>
                    <MiniBar value={cpuPct} color={cpuPct > 90 ? '#ef4444' : cpuPct > 70 ? '#f59e0b' : '#3b82f6'} height={3} />
                  </td>
                  <td style={{ padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 11, color: cpuPct > 90 ? '#ef4444' : cpuPct > 70 ? '#f59e0b' : '#22c55e' }}>{cpuPct}%</td>
                  <td style={{ padding: '8px 12px' }}>
                    <div style={{ fontSize: 10, fontFamily: 'var(--mono)', marginBottom: 3 }}>{s.memUsed}/{s.mem}</div>
                    <MiniBar value={memPct} color={memPct > 90 ? '#ef4444' : memPct > 70 ? '#f59e0b' : '#14b8a6'} height={3} />
                  </td>
                  <td style={{ padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 11, color: memPct > 90 ? '#ef4444' : memPct > 70 ? '#f59e0b' : '#22c55e' }}>{memPct}%</td>
                  <td style={{ padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 11 }}>{s.jobs}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── License Utilization ──────────────────────────────────────────────────────
export function LicenseUtil({ data }) {
  const { metrics } = data;
  const VENDORS = ['Synopsys', 'Cadence', 'Siemens', 'Ansys', 'Xilinx'];

  const hourlyData = Array.from({ length: 24 }, (_, h) => {
    const obj = { label: h === 0 ? '12am' : h < 12 ? `${h}am` : h === 12 ? '12pm' : `${h-12}pm` };
    VENDORS.forEach(v => { obj[v] = metrics[v].hourly[h]; });
    return obj;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="card">
        <SectionTitle>Hourly license utilization (today)</SectionTitle>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={hourlyData} margin={{ left: -10, right: 20 }}>
            {GRID}
            <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#3d5070' }} interval={1} />
            <YAxis domain={[0,100]} tick={YTICK} tickFormatter={v=>`${v}%`} />
            <Tooltip {...TT} formatter={v=>[`${v}%`]} />
            {VENDORS.map(v => <Line key={v} type="monotone" dataKey={v} stroke={VENDOR_COLORS[v]} dot={false} strokeWidth={1.5} />)}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
        {VENDORS.map(v => {
          const m = metrics[v];
          const pct = Math.round(m.used/m.total*100);
          return (
            <div key={v} className="card">
              <div style={{ fontSize: 11, fontWeight: 700, color: VENDOR_COLORS[v], marginBottom: 6 }}>{v}</div>
              <div style={{ fontSize: 20, fontFamily: 'var(--mono)', fontWeight: 700, marginBottom: 4 }}>{pct}%</div>
              <MiniBar value={pct} color={VENDOR_COLORS[v]} height={5} />
              <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 3 }}>
                {m.tools?.map(t => (
                  <div key={t} style={{ fontSize: 9, color: 'var(--text3)', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{t}</span>
                    <span style={{ fontFamily: 'var(--mono)', color: 'var(--text2)' }}>{Math.round(pct * (0.8 + Math.random() * 0.4))}%</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Shared small stat ────────────────────────────────────────────────────────
function StatMini({ label, value, color, small }) {
  return (
    <div className="card">
      <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: small ? 13 : 20, fontWeight: 700, fontFamily: 'var(--mono)', color: color || 'var(--text)' }}>{value}</div>
    </div>
  );
}

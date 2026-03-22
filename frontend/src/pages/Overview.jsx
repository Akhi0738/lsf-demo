import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { StatCard, SectionTitle, RiskBadge, MiniBar, IndexGauge, VENDOR_COLORS } from '../components/ui.jsx';
import { fetchInsights } from '../hooks/useDashboard.js';

const VENDORS = ['Synopsys', 'Cadence', 'Siemens', 'Ansys', 'Xilinx'];

export default function Overview({ data }) {
  const { summary, metrics, anomalies, indices } = data;
  const [insights, setInsights] = useState(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  const loadInsights = async () => {
    setLoadingInsights(true);
    try { const r = await fetchInsights(); setInsights(r.insights); }
    catch (e) { console.error(e); }
    finally { setLoadingInsights(false); }
  };

  useEffect(() => { loadInsights(); }, []);

  const barData = VENDORS.map(v => ({
    name: v, used: metrics[v].used, free: metrics[v].total - metrics[v].used,
    pct: Math.round(metrics[v].used / metrics[v].total * 100)
  }));

  const pieData = VENDORS.map(v => ({ name: v, value: metrics[v].total }));

  const lineData = Array.from({ length: 14 }, (_, i) => {
    const obj = { day: i - 13 === 0 ? 'Today' : `D-${13 - i}` };
    VENDORS.forEach(v => { obj[v] = metrics[v].history[i]; });
    return obj;
  });

  const sevColor = { critical: '#ef4444', high: '#f59e0b', medium: '#22c55e', low: '#3b82f6' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 10 }}>
        <StatCard label="Total Licenses" value={summary.totalLic.toLocaleString()} sub="5 vendors" />
        <StatCard label="Active Licenses" value={summary.usedLic.toLocaleString()} sub={`${summary.utilPct}% util`} accent="#3b82f6" />
        <StatCard label="Running Jobs" value={summary.totalRunning} sub="across all queues" accent="#22c55e" />
        <StatCard label="Pending Jobs" value={summary.totalPending} sub="awaiting resources" accent={summary.totalPending > 4 ? '#f59e0b' : undefined} />
        <StatCard label="Critical Vendors" value={summary.criticalVendors} sub="need attention" accent={summary.criticalVendors > 0 ? '#ef4444' : '#22c55e'} />
        <StatCard label="Systems Online" value={`${summary.systemsOnline}/${summary.totalSystems}`} sub="cluster nodes" accent="#14b8a6" />
      </div>

      {/* Vendor grid */}
      <div>
        <SectionTitle>Vendor license status</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
          {VENDORS.map(v => {
            const m = metrics[v];
            const pct = Math.round(m.used / m.total * 100);
            const idx = indices.find(i => i.vendor === v);
            return (
              <div key={v} className="card fade-in" style={{ borderColor: m.riskLevel === 'CRITICAL' ? '#7f1d1d' : m.riskLevel === 'HIGH' ? '#78350f' : 'var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{v}</span>
                  <RiskBadge level={m.riskLevel} score={m.risk} />
                </div>
                <MiniBar value={pct} color={VENDOR_COLORS[v]} height={5} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--text3)', margin: '3px 0 8px' }}>
                  <span>{m.used}/{m.total}</span><span>{pct}%</span>
                </div>
                <div style={{ fontSize: 9, color: 'var(--text2)', display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>CPU</span><span style={{ fontFamily: 'var(--mono)', color: m.cpu > 85 ? '#ef4444' : '#22c55e' }}>{m.cpu}%</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>MEM</span><span style={{ fontFamily: 'var(--mono)', color: m.mem > 85 ? '#ef4444' : '#22c55e' }}>{m.mem}%</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Running</span><span style={{ fontFamily: 'var(--mono)', color: '#22c55e' }}>{m.running}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Pending</span><span style={{ fontFamily: 'var(--mono)', color: m.pending > m.running ? '#f59e0b' : 'var(--text)' }}>{m.pending}</span></div>
                </div>
                {idx && (
                  <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                    <IndexGauge label="Sched Risk" value={idx.schedulerRisk} />
                    <IndexGauge label="License Risk" value={idx.licenseRisk} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr', gap: 12 }}>
        <div className="card">
          <SectionTitle>License utilization by vendor</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} margin={{ top: 5, right: 10, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d40" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#3d5070' }} />
              <YAxis tick={{ fontSize: 10, fill: '#3d5070' }} />
              <Tooltip contentStyle={{ background: '#141923', border: '1px solid #1e2d40', borderRadius: 4, fontSize: 11 }} />
              <Bar dataKey="used" stackId="a" radius={[0, 0, 0, 0]}>
                {barData.map(b => <Cell key={b.name} fill={VENDOR_COLORS[b.name]} />)}
              </Bar>
              <Bar dataKey="free" stackId="a" radius={[3, 3, 0, 0]}>
                {barData.map(b => <Cell key={b.name} fill={VENDOR_COLORS[b.name] + '33'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <SectionTitle>License distribution</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                {pieData.map(e => <Cell key={e.name} fill={VENDOR_COLORS[e.name]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#141923', border: '1px solid #1e2d40', borderRadius: 4, fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <SectionTitle>14-day usage trend</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData} margin={{ top: 5, right: 10, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d40" />
              <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#3d5070' }} interval={3} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#3d5070' }} />
              <Tooltip contentStyle={{ background: '#141923', border: '1px solid #1e2d40', borderRadius: 4, fontSize: 11 }} />
              {VENDORS.map(v => <Line key={v} type="monotone" dataKey={v} stroke={VENDOR_COLORS[v]} dot={false} strokeWidth={1.5} />)}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Anomalies + AI Insights */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div className="card">
          <SectionTitle>Anomaly detection</SectionTitle>
          {anomalies.length === 0 && <div style={{ color: 'var(--text3)', fontSize: 11 }}>No anomalies detected</div>}
          {anomalies.map((a, i) => (
            <div key={i} style={{
              display: 'flex', gap: 10, padding: '8px 10px', borderRadius: 5, marginBottom: 6,
              background: a.sev === 'critical' ? '#120808' : '#110d04',
              border: `1px solid ${a.sev === 'critical' ? '#7f1d1d' : '#78350f'}`
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: a.sev === 'critical' ? '#ef4444' : '#f59e0b', flexShrink: 0, marginTop: 3 }} />
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, marginBottom: 2 }}>{a.vendor} — {a.type.toUpperCase()}</div>
                <div style={{ fontSize: 10, color: 'var(--text2)' }}>{a.msg}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <SectionTitle>AI insights</SectionTitle>
            <button onClick={loadInsights} disabled={loadingInsights} style={{
              background: '#1e1040', border: '1px solid #4c1d95', color: '#a78bfa', fontSize: 9,
              padding: '3px 8px', borderRadius: 3, fontWeight: 600
            }}>{loadingInsights ? 'Loading...' : 'Refresh AI'}</button>
          </div>
          {!insights && loadingInsights && <div style={{ color: 'var(--text3)', fontSize: 11 }}>Generating AI insights...</div>}
          {insights && insights.slice(0, 5).map((ins, i) => (
            <div key={i} style={{ borderLeft: `2px solid ${sevColor[ins.severity] || '#3b82f6'}`, paddingLeft: 8, marginBottom: 10 }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 2 }}>
                <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: sevColor[ins.severity] || '#3b82f6' }}>{ins.severity}</span>
                <span style={{ fontSize: 9, color: 'var(--text3)' }}>·</span>
                <span style={{ fontSize: 9, color: 'var(--text3)', textTransform: 'uppercase' }}>{ins.category}</span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 500, marginBottom: 2 }}>{ins.title}</div>
              <div style={{ fontSize: 10, color: 'var(--text2)', marginBottom: 2 }}>{ins.detail}</div>
              <div style={{ fontSize: 9, color: 'var(--text3)', fontStyle: 'italic' }}>→ {ins.recommendation}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export const VENDOR_COLORS = {
  Synopsys: '#3b82f6', Cadence: '#8b5cf6', Siemens: '#14b8a6', Ansys: '#f59e0b', Xilinx: '#ef4444'
};

export function Spinner({ size = 16 }) {
  return (
    <svg className="spin" width={size} height={size} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="#263650" strokeWidth="2"/>
      <path d="M8 2a6 6 0 0 1 6 6" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function RiskBadge({ level, score }) {
  const cls = `badge badge-${level?.toLowerCase() || 'low'}`;
  return <span className={cls}>{level}{score !== undefined ? ` · ${score}` : ''}</span>;
}

export function MiniBar({ value, max = 100, color, height = 4 }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const bg = color || (pct > 90 ? '#ef4444' : pct > 75 ? '#f59e0b' : pct > 50 ? '#3b82f6' : '#22c55e');
  return (
    <div style={{ background: '#111620', borderRadius: 2, height, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: bg, borderRadius: 2, transition: 'width .5s ease' }} />
    </div>
  );
}

export function StatCard({ label, value, sub, accent }) {
  return (
    <div className="card" style={{ borderColor: accent ? accent + '44' : undefined }}>
      <div style={{ fontSize: 10, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--mono)', color: accent || 'var(--text)' }}>{value}</div>
      {sub && <div style={{ fontSize: 10, color: 'var(--text2)', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

export function SectionTitle({ children }) {
  return <div className="sec-label">{children}</div>;
}

export function StatusDot({ status }) {
  const color = status === 'OK' ? '#22c55e' : status === 'STRESS' ? '#f59e0b' : status === 'DOWN' ? '#6b7280' : '#ef4444';
  return <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: color, flexShrink: 0 }} />;
}

export function IndexGauge({ label, value, color }) {
  const clr = value > 80 ? '#ef4444' : value > 60 ? '#f59e0b' : '#22c55e';
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text2)', marginBottom: 3 }}>
        <span>{label}</span>
        <span style={{ fontFamily: 'var(--mono)', color: clr, fontWeight: 600 }}>{value}</span>
      </div>
      <MiniBar value={value} color={color || clr} height={5} />
    </div>
  );
}

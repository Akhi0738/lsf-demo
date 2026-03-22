import React, { useState } from 'react';
import { RiskBadge, VENDOR_COLORS } from '../components/ui.jsx';
import { fetchVipSchedule } from '../hooks/useDashboard.js';

const STATUS_COLOR = { RUN: '#22c55e', PEND: '#f59e0b', WAIT: '#6b7280' };

export default function LiveJobs({ data }) {
  const { jobs, vipUser } = data;
  const [vipRec, setVipRec] = useState(null);
  const [vipLoading, setVipLoading] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const getVipRec = async () => {
    setVipLoading(true);
    try { const r = await fetchVipSchedule(); setVipRec(r.recommendation); }
    catch (e) { setVipRec('Error fetching recommendation'); }
    finally { setVipLoading(false); }
  };

  const filtered = filter === 'ALL' ? jobs : jobs.filter(j => j.status === filter);

  const runCount = jobs.filter(j => j.status === 'RUN').length;
  const pendCount = jobs.filter(j => j.status === 'PEND').length;
  const totalSlots = jobs.filter(j => j.status === 'RUN').reduce((a, j) => a + j.slots, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* VIP Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1a0a2e 0%, #0a1628 100%)',
        border: '1px solid #6d28d9', borderRadius: 8, padding: '14px 16px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#4c1d95', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#c4b5fd', flexShrink: 0 }}>
              {vipUser.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#e9d5ff' }}>{vipUser.name}</div>
              <div style={{ fontSize: 10, color: '#a78bfa', marginBottom: 6 }}>{vipUser.role}</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <Tag color="#4c1d95" text={`Job: ${vipUser.job}`} />
                <Tag color="#1e3a8a" text={`${vipUser.tool} · ${vipUser.vendor}`} />
                <Tag color="#166534" text={`${vipUser.needsSlots} slots · ${vipUser.needsMem}`} />
                <Tag color="#7c3a00" text={`Project: ${vipUser.project}`} />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <button onClick={getVipRec} disabled={vipLoading} style={{
              background: '#4c1d95', border: '1px solid #7c3aed', color: '#ddd6fe',
              padding: '7px 14px', borderRadius: 5, fontSize: 11, fontWeight: 700
            }}>{vipLoading ? 'Analyzing...' : 'AI Schedule Recommendation'}</button>
            {vipRec && (
              <div style={{ maxWidth: 360, background: '#0d0b18', border: '1px solid #4c1d95', borderRadius: 5, padding: '8px 10px', fontSize: 11, color: '#e2e8f4', lineHeight: 1.6 }}>
                {vipRec}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
        <div className="card"><div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 4 }}>RUNNING</div><div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--mono)', color: '#22c55e' }}>{runCount}</div></div>
        <div className="card"><div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 4 }}>PENDING</div><div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--mono)', color: '#f59e0b' }}>{pendCount}</div></div>
        <div className="card"><div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 4 }}>TOTAL SLOTS USED</div><div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--mono)', color: '#3b82f6' }}>{totalSlots}</div></div>
        <div className="card"><div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 4 }}>TOTAL JOBS</div><div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--mono)' }}>{jobs.length}</div></div>
      </div>

      {/* Filter + Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 4, padding: '10px 14px', borderBottom: '1px solid var(--border)', background: 'var(--card2)' }}>
          {['ALL', 'RUN', 'PEND'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              background: filter === f ? 'var(--border2)' : 'transparent',
              border: '1px solid ' + (filter === f ? 'var(--border2)' : 'transparent'),
              color: filter === f ? 'var(--text)' : 'var(--text3)',
              padding: '4px 10px', borderRadius: 4, fontSize: 10, fontWeight: 600
            }}>{f} {f === 'ALL' ? `(${jobs.length})` : f === 'RUN' ? `(${runCount})` : `(${pendCount})`}</button>
          ))}
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--card2)' }}>
                {['Job ID', 'User', 'Queue', 'Job Name', 'Tool', 'Vendor', 'Project', 'Slots', 'Memory', 'Runtime', 'Status'].map(h => (
                  <th key={h} style={{ padding: '7px 12px', textAlign: 'left', fontSize: 9, color: 'var(--text3)', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', whiteSpace: 'nowrap', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(j => (
                <tr key={j.id} style={{ borderBottom: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--card2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '7px 12px', fontFamily: 'var(--mono)', fontSize: 11, color: '#93c5fd' }}>{j.id}</td>
                  <td style={{ padding: '7px 12px', fontSize: 11 }}>{j.user}</td>
                  <td style={{ padding: '7px 12px' }}>
                    <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 3, background: j.queue === 'high' ? '#1a1005' : j.queue === 'low' ? '#0a0f1a' : '#0a1a0a', color: j.queue === 'high' ? '#fcd34d' : j.queue === 'low' ? '#93c5fd' : '#86efac', border: `1px solid ${j.queue === 'high' ? '#78350f' : j.queue === 'low' ? '#1e40af' : '#166534'}` }}>{j.queue}</span>
                  </td>
                  <td style={{ padding: '7px 12px', fontSize: 11, color: 'var(--text2)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{j.name}</td>
                  <td style={{ padding: '7px 12px', fontSize: 11, fontWeight: 600, color: VENDOR_COLORS[j.vendor] }}>{j.tool}</td>
                  <td style={{ padding: '7px 12px', fontSize: 11, color: 'var(--text2)' }}>{j.vendor}</td>
                  <td style={{ padding: '7px 12px' }}>
                    <span style={{ fontSize: 9, fontFamily: 'var(--mono)', color: '#06b6d4' }}>{j.project}</span>
                  </td>
                  <td style={{ padding: '7px 12px', fontFamily: 'var(--mono)', fontSize: 11 }}>{j.slots}</td>
                  <td style={{ padding: '7px 12px', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text2)' }}>{j.mem}</td>
                  <td style={{ padding: '7px 12px', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text2)' }}>{j.runtime || '—'}</td>
                  <td style={{ padding: '7px 12px' }}>
                    <span style={{ fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 3, background: j.status === 'RUN' ? '#052e16' : '#1a1005', color: STATUS_COLOR[j.status] || '#6b7280', border: `1px solid ${j.status === 'RUN' ? '#166534' : '#78350f'}` }}>{j.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Tag({ color, text }) {
  return (
    <span style={{ background: color + '33', border: `1px solid ${color}`, color: '#e2e8f4', fontSize: 9, padding: '2px 7px', borderRadius: 3 }}>{text}</span>
  );
}

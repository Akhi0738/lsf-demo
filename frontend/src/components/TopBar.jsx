import React from 'react';
import { Spinner } from './ui.jsx';

const TABS = [
  { id: 'overview',    label: 'Overview'        },
  { id: 'jobs',        label: 'Live Jobs'        },
  { id: 'licenses',    label: 'License Util'     },
  { id: 'denials',     label: 'Denial Analysis'  },
  { id: 'peak',        label: 'Peak Contention'  },
  { id: 'projects',    label: 'Project Alloc'    },
  { id: 'tokens',      label: 'Token Efficiency' },
  { id: 'forecast',    label: 'Risk Forecast'    },
  { id: 'indices',     label: 'Risk Indices'     },
  { id: 'systems',     label: 'Systems'          },
  { id: 'ai',          label: 'AI Ask'           },
];

export default function TopBar({ activeTab, onTab, loading, countdown, lastUpdated, onRefresh, onExport }) {
  return (
    <div style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100 }}>
      {/* Header row */}
      <div style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} className="pulse" />
          <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: '.05em', color: 'var(--text)' }}>
            LSF<span style={{ color: 'var(--blue)' }}>.</span>MONITOR
          </span>
          <span style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>ENTERPRISE · v3.0</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>
            {loading ? 'Updating...' : `Refresh in ${countdown}s`}
          </span>
          {loading && <Spinner size={12} />}
          <Btn onClick={onRefresh} blue>Refresh</Btn>
          <Btn onClick={onExport} accent="#166534" textColor="#86efac" borderColor="#14532d">Export XLSX</Btn>
        </div>
      </div>
      {/* Tab row */}
      <div style={{ display: 'flex', overflowX: 'auto', padding: '0 20px', gap: 2 }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => onTab(t.id)} style={{
            background: activeTab === t.id ? 'var(--card2)' : 'transparent',
            border: 'none', borderBottom: activeTab === t.id ? '2px solid var(--blue)' : '2px solid transparent',
            color: activeTab === t.id ? 'var(--text)' : 'var(--text3)',
            padding: '8px 14px', fontSize: 11, fontFamily: 'var(--font)', fontWeight: activeTab === t.id ? 600 : 400,
            cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all .15s'
          }}>{t.label}</button>
        ))}
      </div>
    </div>
  );
}

function Btn({ children, onClick, blue, accent, textColor, borderColor }) {
  return (
    <button onClick={onClick} style={{
      background: blue ? 'var(--blue-dim, #0a1628)' : accent ? `${accent}22` : 'var(--card2)',
      border: `1px solid ${borderColor || (blue ? '#1d4ed8' : 'var(--border2)')}`,
      color: textColor || (blue ? '#93c5fd' : 'var(--text2)'),
      padding: '5px 12px', borderRadius: 4, fontSize: 11, fontWeight: 500
    }}>{children}</button>
  );
}

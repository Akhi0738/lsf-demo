import React, { useState } from 'react';
import TopBar from './components/TopBar.jsx';
import Overview from './pages/Overview.jsx';
import LiveJobs from './pages/LiveJobs.jsx';
import AIAsk from './pages/AIAsk.jsx';
import {
  LicenseUtil, DenialAnalysis, PeakContention,
  ProjectAlloc, TokenEfficiency, LicenseForecast,
  RiskIndices, Systems
} from './pages/OtherPages.jsx';
import { useDashboard } from './hooks/useDashboard.js';

export default function App() {
  const [tab, setTab] = useState('overview');
  const { data, loading, error, lastUpdated, countdown, refresh } = useDashboard(15000);

  const handleExport = () => { window.open('/api/export', '_blank'); };

  if (error && !data) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', gap: 12 }}>
        <div style={{ color: '#ef4444', fontSize: 14, fontWeight: 700 }}>Failed to connect to LSF API</div>
        <div style={{ color: 'var(--text2)', fontSize: 12 }}>{error}</div>
        <div style={{ color: 'var(--text3)', fontSize: 11 }}>Make sure the backend is running: <code style={{ fontFamily: 'var(--mono)', color: '#93c5fd' }}>cd backend && npm run dev</code></div>
        <button onClick={refresh} style={{ background: '#1e3a8a', border: '1px solid #1d4ed8', color: '#93c5fd', padding: '8px 16px', borderRadius: 5, fontSize: 12, marginTop: 8, cursor: 'pointer' }}>Retry</button>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: 10 }}>
        <svg className="spin" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="8" stroke="#263650" strokeWidth="2.5"/>
          <path d="M10 2a8 8 0 0 1 8 8" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        <span style={{ color: 'var(--text2)', fontSize: 13 }}>Connecting to LSF cluster...</span>
      </div>
    );
  }

  const pages = {
    overview: <Overview data={data} />,
    jobs:     <LiveJobs data={data} />,
    licenses: <LicenseUtil data={data} />,
    denials:  <DenialAnalysis data={data} />,
    peak:     <PeakContention data={data} />,
    projects: <ProjectAlloc data={data} />,
    tokens:   <TokenEfficiency data={data} />,
    forecast: <LicenseForecast data={data} />,
    indices:  <RiskIndices data={data} />,
    systems:  <Systems data={data} />,
    ai:       <AIAsk data={data} />,
  };

  return (
    <div>
      <TopBar
        activeTab={tab} onTab={setTab}
        loading={loading} countdown={countdown} lastUpdated={lastUpdated}
        onRefresh={refresh} onExport={handleExport}
      />
      <div style={{ padding: '16px 20px' }} className="fade-in" key={tab}>
        {pages[tab] || <div>Page not found</div>}
      </div>
    </div>
  );
}

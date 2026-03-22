import React, { useState } from 'react';
import { askAI } from '../hooks/useDashboard.js';

const QUICK = [
  { label: 'Which vendor is most at risk?',       q: 'Which vendor is most at risk right now and why?' },
  { label: 'Critical anomalies to act on?',       q: 'What are the critical anomalies I should act on immediately?' },
  { label: 'Highest queue pressure?',             q: 'Which vendor has the highest queue pressure and what should I do?' },
  { label: 'Cluster health summary',              q: 'Give me a comprehensive cluster health summary with key risks.' },
  { label: 'License procurement advice',          q: 'Which licenses should I procure more of based on current trends?' },
  { label: 'CPU/Memory balance check',            q: 'Are CPU and memory balanced across vendors? Any saturation risks?' },
  { label: 'Top denial patterns',                 q: 'What are the top denial patterns today and how can I reduce them?' },
  { label: 'Token efficiency improvements',       q: 'Which tools have poor token efficiency and how can I improve them?' },
  { label: 'VIP job impact analysis',             q: 'If Dr. Rajesh Sharma submits his 128-slot tapeout job now, what is the impact on other running jobs?' },
  { label: 'Risk indices explanation',            q: 'Explain the current Scheduler Risk Index and License Risk Index values and what they mean for operations.' },
  { label: 'Peak hour contention advice',         q: 'What is causing peak hour contention and how should I restructure job scheduling?' },
  { label: 'Project budget overrun risk',         q: 'Which projects are at risk of exceeding their token budget this week?' },
];

export default function AIAsk({ data }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const send = async (q) => {
    const question = q || input.trim();
    if (!question) return;
    setInput('');
    setError(null);
    setMessages(prev => [...prev, { role: 'user', text: question }]);
    setLoading(true);
    try {
      const res = await askAI(question);
      setMessages(prev => [...prev, { role: 'ai', text: res.answer, usage: res.usage }]);
    } catch (e) {
      setError(e.message);
      setMessages(prev => [...prev, { role: 'error', text: `API error: ${e.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Header panel */}
      <div style={{ background: 'linear-gradient(135deg, #1e1040 0%, #0d1630 100%)', border: '1px solid #6d28d9', borderRadius: 8, padding: '14px 16px' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 6 }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#4c1d95', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="#c4b5fd" strokeWidth="1.5"/>
              <path d="M5 7h4M7 5v4" stroke="#c4b5fd" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#e9d5ff' }}>AI Ask — Powered by Claude</div>
            <div style={{ fontSize: 10, color: '#7c3aed' }}>Real-time analysis of your LSF environment</div>
          </div>
          <span style={{ marginLeft: 'auto', background: '#2d1b69', color: '#a78bfa', fontSize: 9, padding: '3px 8px', borderRadius: 3, fontWeight: 700, letterSpacing: '.1em' }}>LIVE DATA</span>
        </div>
        <div style={{ fontSize: 11, color: '#a78bfa' }}>
          Every question is answered with your live cluster metrics — license utilization, job queues, denial events, risk indices, and more.
        </div>
      </div>

      {/* Quick question chips */}
      <div className="card">
        <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 10 }}>Quick questions</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {QUICK.map((q, i) => (
            <button key={i} onClick={() => send(q.q)} disabled={loading} style={{
              background: '#161022', border: '1px solid #4c1d95', color: '#a78bfa',
              fontSize: 10, padding: '5px 11px', borderRadius: 4, fontFamily: 'var(--font)',
              transition: 'background .15s', cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.5 : 1
            }}>{q.label}</button>
          ))}
        </div>
      </div>

      {/* Conversation */}
      {messages.length > 0 && (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <div style={{
                width: 24, height: 24, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                background: m.role === 'user' ? '#1e3a8a' : m.role === 'error' ? '#7f1d1d' : '#4c1d95',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9, fontWeight: 700, color: m.role === 'user' ? '#93c5fd' : m.role === 'error' ? '#fca5a5' : '#c4b5fd'
              }}>
                {m.role === 'user' ? 'U' : m.role === 'error' ? '!' : 'AI'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: m.role === 'user' ? '#93c5fd' : m.role === 'error' ? '#fca5a5' : '#a78bfa', marginBottom: 3, fontWeight: 600 }}>
                  {m.role === 'user' ? 'You' : m.role === 'error' ? 'Error' : 'Claude AI'}
                </div>
                <div style={{
                  background: m.role === 'user' ? '#0a1628' : m.role === 'error' ? '#120808' : '#0d0b18',
                  border: `1px solid ${m.role === 'user' ? '#1d4ed8' : m.role === 'error' ? '#7f1d1d' : '#3b1f6e'}`,
                  borderRadius: 6, padding: '10px 12px', fontSize: 12, lineHeight: 1.7,
                  color: m.role === 'error' ? '#fca5a5' : 'var(--text)',
                  whiteSpace: 'pre-wrap'
                }}>
                  {m.text}
                </div>
                {m.usage && (
                  <div style={{ fontSize: 9, color: 'var(--text3)', marginTop: 4, fontFamily: 'var(--mono)' }}>
                    {m.usage.input_tokens} in · {m.usage.output_tokens} out
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#4c1d95', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#c4b5fd', fontWeight: 700 }}>AI</div>
              <div style={{ display: 'flex', gap: 4, padding: '8px 12px', background: '#0d0b18', border: '1px solid #3b1f6e', borderRadius: 6 }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#7c3aed', display: 'inline-block', animation: `think .9s ${i*0.2}s infinite` }} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Input */}
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
          placeholder="Ask anything about your LSF cluster — e.g. which vendor will saturate first?"
          disabled={loading}
          style={{
            flex: 1, background: '#0d0b18', border: '1px solid #4c1d95', color: 'var(--text)',
            padding: '10px 14px', borderRadius: 6, fontSize: 12, outline: 'none',
            fontFamily: 'var(--font)'
          }}
        />
        <button onClick={() => send()} disabled={loading || !input.trim()} style={{
          background: loading ? '#2d1b69' : '#4c1d95', border: '1px solid #6d28d9',
          color: '#ddd6fe', padding: '10px 20px', borderRadius: 6, fontSize: 12,
          fontWeight: 700, letterSpacing: '.03em', fontFamily: 'var(--font)',
          cursor: loading || !input.trim() ? 'not-allowed' : 'pointer', opacity: !input.trim() ? 0.5 : 1
        }}>
          {loading ? 'Thinking...' : 'Ask AI'}
        </button>
        {messages.length > 0 && (
          <button onClick={() => setMessages([])} style={{
            background: 'var(--card2)', border: '1px solid var(--border2)', color: 'var(--text3)',
            padding: '10px 14px', borderRadius: 6, fontSize: 11, fontFamily: 'var(--font)'
          }}>Clear</button>
        )}
      </div>

      <style>{`@keyframes think{0%,100%{opacity:.2;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

import { useState, useEffect, useCallback, useRef } from 'react';

export function useDashboard(refreshInterval = 15000) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [countdown, setCountdown] = useState(15);
  const timerRef = useRef(null);
  const countRef = useRef(null);

  const fetch_ = useCallback(async () => {
    try {
      const res = await fetch('/api/dashboard');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
      setLastUpdated(new Date());
      setError(null);
      setCountdown(refreshInterval / 1000);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [refreshInterval]);

  useEffect(() => {
    fetch_();
    timerRef.current = setInterval(fetch_, refreshInterval);
    countRef.current = setInterval(() => setCountdown(c => c <= 1 ? refreshInterval/1000 : c - 1), 1000);
    return () => { clearInterval(timerRef.current); clearInterval(countRef.current); };
  }, [fetch_, refreshInterval]);

  return { data, loading, error, lastUpdated, countdown, refresh: fetch_ };
}

export async function askAI(question) {
  const res = await fetch('/api/ai/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchInsights() {
  const res = await fetch('/api/ai/insights');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function fetchVipSchedule() {
  const res = await fetch('/api/ai/vip-schedule', { method: 'POST', headers: { 'Content-Type': 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

import { useEffect, useState } from 'react';

// Đếm giây trôi qua từ `startedAt` (ms). Dừng khi running = false.
export default function useTimer(startedAt, running = true) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!running) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [running]);
  return Math.max(0, Math.floor((now - (startedAt ?? now)) / 1000));
}

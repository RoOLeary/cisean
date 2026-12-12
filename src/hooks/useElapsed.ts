import { useEffect, useState } from 'react';

/** Milliseconds since the component mounted, ticking every `intervalMs`. */
export function useElapsed(intervalMs = 100): number {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => setElapsed(Date.now() - start), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return elapsed;
}

'use client';
import { useEffect, useRef, useState } from 'react';

const ITEMS = [
  { value: '100%', suffix: '%', numeric: 100, label: 'Sealing coverage' },
  { value: '20kg', suffix: 'kg', numeric: 20, label: 'Max payload' },
  { value: 'SUS304', label: 'Material grade' },
  { value: 'Heater', label: 'Durability assured' },
];

function Counter({
  value,
  numeric,
  prefix,
  suffix,
}: {
  value: string;
  numeric?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLElement | null>(null);
  const triggered = useRef(false);

  useEffect(() => {
    if (numeric == null) return;
    setDisplay((prefix ?? '') + '0' + (suffix ?? ''));
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (triggered.current) return;
        if (entries[0]?.isIntersecting) {
          triggered.current = true;
          const duration = 1100;
          const start = performance.now();
          function tick(now: number) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const current = Math.floor(eased * numeric!);
            setDisplay((prefix ?? '') + current + (suffix ?? ''));
            if (t < 1) requestAnimationFrame(tick);
            else setDisplay(value);
          }
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [numeric, value, prefix, suffix]);

  return <strong ref={ref as React.RefObject<HTMLElement>}>{display}</strong>;
}

export function Trust() {
  return (
    <section className="trust-section">
      <div className="container">
        <div className="trust-intro">
          <div className="trust-eyebrow">— By the Numbers</div>
          <h2 className="trust-heading">
            현장에서 검증된 수치로<br />말합니다.
          </h2>
        </div>
        <div className="trust-grid">
          {ITEMS.map((it) => (
            <div key={it.value} className="trust-item">
              <Counter value={it.value} numeric={it.numeric} suffix={it.suffix} />
              <span>{it.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

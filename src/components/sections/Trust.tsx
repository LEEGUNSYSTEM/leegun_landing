'use client';
import { useEffect, useRef, useState } from 'react';

const ITEMS = [
  { icon: 'fa-check-double', value: '100%', suffix: '%', numeric: 100, label: ['열가소성 필름', '실링 가능'] },
  { icon: 'fa-weight-hanging', value: '최대 20kg', suffix: 'kg', numeric: 20, prefix: '최대 ', label: ['중량물 포장', '처리 가능'] },
  { icon: 'fa-star', value: 'SUS304', label: ['프리미엄 재질', '부식 방지'] },
  { icon: 'fa-tools', value: '보증', label: ['히터 내구성', '품질 보증'] },
];

function Counter({ value, numeric, prefix, suffix }: { value: string; numeric?: number; prefix?: string; suffix?: string }) {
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
          const duration = 1200;
          const start = performance.now();
          function tick(now: number) {
            const t = Math.min(1, (now - start) / duration);
            const current = Math.floor(t * numeric!);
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
    <section className="trust-section section">
      <div className="container">
        <div className="trust-grid">
          {ITEMS.map((it) => (
            <div key={it.value} className="trust-item">
              <i className={`fas ${it.icon} trust-icon-big`} />
              <Counter
                value={it.value}
                numeric={it.numeric}
                prefix={it.prefix}
                suffix={it.suffix}
              />
              <span>
                {it.label[0]}
                <br />
                {it.label[1]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

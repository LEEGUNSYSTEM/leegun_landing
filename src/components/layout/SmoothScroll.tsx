'use client';

import { ReactLenis } from 'lenis/react';
import { useEffect, useState } from 'react';
import 'lenis/dist/lenis.css';

/**
 * Global smooth scroll via Lenis.
 *
 * `root` mode renders children directly (no wrapper DOM), so layout, sticky
 * positioning, and the native CSS `animation-timeline: view()` reveals all keep
 * working — Lenis drives real scrollTop rather than faking it with transforms.
 *
 * Honors `prefers-reduced-motion`: when reduced, Lenis is not mounted and
 * children render unchanged (matching the kill-switch in `motion.css`). The
 * rendered DOM is identical either way, so toggling on mount is hydration-safe.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  // SSR can't read the user's motion preference, so render Lenis-enabled on the
  // server (output is children-only either way → no hydration mismatch). On the
  // client, decide synchronously on first render so reduced-motion users never
  // mount Lenis even for a frame — avoiding a transient scroll-hijack and remount.
  const [enabled, setEnabled] = useState(() =>
    typeof window === 'undefined'
      ? true
      : !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(!mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (!enabled) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.13, anchors: true }}>
      {children}
    </ReactLenis>
  );
}

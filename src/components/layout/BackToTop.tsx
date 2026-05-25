'use client';
import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToTop() {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <button
      className={`back-to-top${visible ? ' visible' : ''}`}
      aria-label="맨 위로 이동"
      onClick={scrollToTop}
    >
      <i className="fas fa-chevron-up" />
    </button>
  );
}

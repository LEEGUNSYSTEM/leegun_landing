'use client';
import { useEffect, useState } from 'react';
import { MobileNav } from './MobileNav';

const NAV_ITEMS = [
  { href: '#about', label: '기업 소개' },
  { href: '#products', label: '제품 안내' },
  { href: '#features', label: '핵심 기술' },
  { href: '#applications', label: '적용 분야' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll<HTMLElement>('section[id]');
      let current = '';
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 100) current = s.id;
      });
      setActiveId(current);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="header" className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#" className="logo" aria-label="이건시스템 홈">
          <span className="logo-mark">L</span>
          <span className="logo-text">
            <strong>이건시스템</strong>
            <small>Leegun System Co., Ltd.</small>
          </span>
        </a>

        <nav id="main-nav" className="main-nav" aria-label="주 메뉴">
          <ul className="nav-list">
            {NAV_ITEMS.map((it) => (
              <li key={it.href}>
                <a
                  href={it.href}
                  className={`nav-link${activeId === it.href.slice(1) ? ' active-nav' : ''}`}
                >
                  {it.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="nav-link nav-cta">
                견적 문의
              </a>
            </li>
          </ul>
        </nav>

        <MobileNav navItems={NAV_ITEMS} />
      </div>
    </header>
  );
}

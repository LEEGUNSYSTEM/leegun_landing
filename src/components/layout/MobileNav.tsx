'use client';
import { useEffect, useState } from 'react';

interface NavItem {
  href: string;
  label: string;
}

interface Props {
  navItems: NavItem[];
}

export function MobileNav({ navItems }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <button
        id="mobile-menu-btn"
        className={`mobile-menu-btn${open ? ' open' : ''}`}
        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>

      <nav
        id="mobile-nav"
        className={`mobile-nav${open ? ' open' : ''}`}
        aria-label="모바일 메뉴"
      >
        <ul className="mobile-nav-list">
          {navItems.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className="mobile-nav-link"
                onClick={() => setOpen(false)}
              >
                {it.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="mobile-nav-link mobile-cta"
              onClick={() => setOpen(false)}
            >
              견적 문의
            </a>
          </li>
        </ul>
      </nav>

      <div
        id="mobile-overlay"
        className={`mobile-overlay${open ? ' show' : ''}`}
        onClick={() => setOpen(false)}
      />
    </>
  );
}

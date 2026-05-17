'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';

export interface DropdownItem {
  href: string;
  label: string;
}

interface Props {
  label: string;
  href: string;            // 부모 클릭 시 이동할 첫 하위 경로
  items: DropdownItem[];
  activePathname: string;
}

export function NavDropdown({ label, href, items, activePathname }: Props) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  function handleEnter() {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  }

  function handleLeave() {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  }

  const isActive = items.some((i) => activePathname.startsWith(i.href));

  return (
    <li
      className="nav-dropdown"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >
      <Link
        href={href}
        className={`nav-link nav-dropdown__trigger${isActive ? ' active-nav' : ''}`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {label}
        <span className="nav-dropdown__chev" aria-hidden="true">▾</span>
      </Link>
      {open && (
        <ul className="nav-dropdown__panel" role="menu">
          {items.map((it) => (
            <li key={it.href} role="none">
              <Link
                href={it.href}
                className={`nav-dropdown__item${activePathname === it.href ? ' is-current' : ''}`}
                role="menuitem"
              >
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

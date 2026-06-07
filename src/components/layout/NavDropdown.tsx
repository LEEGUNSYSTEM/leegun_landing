'use client';
import Link from 'next/link';
import { useRef } from 'react';

export interface DropdownItem {
  href: string;
  label: string;
}

interface Props {
  id: string;
  label: string;
  href: string;            // 부모 클릭 시 이동할 첫 하위 경로
  items: DropdownItem[];
  activePathname: string;
  openId: string | null;            // 현재 열린 드롭다운 (한 번에 하나)
  setOpenId: React.Dispatch<React.SetStateAction<string | null>>;
}

export function NavDropdown({ id, label, href, items, activePathname, openId, setOpenId }: Props) {
  const open = openId === id;
  const closeTimer = useRef<number | null>(null);

  function handleEnter() {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    // 다른 드롭다운이 열려 있었다면 즉시 교체 → 두 패널이 겹치지 않음
    setOpenId(id);
  }

  function handleLeave() {
    closeTimer.current = window.setTimeout(() => {
      // 발화 시점의 최신 상태를 읽어, 그 사이 다른 탭이 열렸으면 건드리지 않음
      setOpenId((cur) => (cur === id ? null : cur));
    }, 160);
  }

  const isActive = items.some((i) => activePathname.startsWith(i.href));

  return (
    <li
      className={`nav-dropdown${open ? ' is-open' : ''}`}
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
      <div className="nav-dropdown__wrap" aria-hidden={!open}>
        <ul className="nav-dropdown__panel" role="menu">
          {items.map((it, idx) => (
            <li key={it.href} role="none" style={{ '--i': idx } as React.CSSProperties}>
              <Link
                href={it.href}
                className={`nav-dropdown__item${activePathname === it.href ? ' is-current' : ''}`}
                role="menuitem"
                tabIndex={open ? 0 : -1}
              >
                <span className="nav-dropdown__item-label">{it.label}</span>
                <span className="nav-dropdown__item-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

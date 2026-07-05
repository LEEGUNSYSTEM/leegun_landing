'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { DropdownItem } from './NavDropdown';

interface Props {
  aboutItems: DropdownItem[];
  productItems: DropdownItem[];
}

export function MobileNav({ aboutItems, productItems }: Props) {
  const [open, setOpen] = useState(false);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [productExpanded, setProductExpanded] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  // 로고 클릭·뒤로가기 등 메뉴 링크 밖에서 라우트가 바뀌어도 메뉴를 닫는다.
  // (Header는 루트 레이아웃에 상주하므로 상태가 페이지를 넘어 유지됨)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setAboutExpanded(false);
    setProductExpanded(false);
  }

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

  function closeAll() {
    setOpen(false);
    setAboutExpanded(false);
    setProductExpanded(false);
  }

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
          <li>
            <button
              type="button"
              className={`mobile-nav-link mobile-nav-group${aboutExpanded ? ' expanded' : ''}`}
              aria-expanded={aboutExpanded}
              onClick={() => setAboutExpanded((v) => !v)}
            >
              기업 소개
              <span className="mobile-nav-chev" aria-hidden="true">{aboutExpanded ? '−' : '+'}</span>
            </button>
            {aboutExpanded && (
              <ul className="mobile-nav-sublist">
                {aboutItems.map((it) => (
                  <li key={it.href}>
                    <Link href={it.href} className="mobile-nav-sublink" onClick={closeAll}>
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <button
              type="button"
              className={`mobile-nav-link mobile-nav-group${productExpanded ? ' expanded' : ''}`}
              aria-expanded={productExpanded}
              onClick={() => setProductExpanded((v) => !v)}
            >
              제품 안내
              <span className="mobile-nav-chev" aria-hidden="true">{productExpanded ? '−' : '+'}</span>
            </button>
            {productExpanded && (
              <ul className="mobile-nav-sublist">
                {productItems.map((it) => (
                  <li key={it.href}>
                    <Link href={it.href} className="mobile-nav-sublink" onClick={closeAll}>
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <Link href="/features" className="mobile-nav-link" onClick={closeAll}>
              핵심 기술
            </Link>
          </li>
          <li>
            <Link href="/applications" className="mobile-nav-link" onClick={closeAll}>
              적용 분야
            </Link>
          </li>
          <li>
            <Link href="/contact" className="mobile-nav-link mobile-cta" onClick={closeAll}>
              견적 및 A/S 문의
            </Link>
          </li>
        </ul>
      </nav>

      <div
        id="mobile-overlay"
        className={`mobile-overlay${open ? ' show' : ''}`}
        onClick={closeAll}
      />
    </>
  );
}

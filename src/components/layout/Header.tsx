'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MobileNav } from './MobileNav';
import { NavDropdown, type DropdownItem } from './NavDropdown';

const ABOUT_ITEMS: DropdownItem[] = [
  { href: '/about/company', label: '회사 소개' },
  { href: '/about/projects', label: '주요 실적' },
  { href: '/about/location', label: '오시는 길' },
];

const PRODUCT_ITEMS: DropdownItem[] = [
  { href: '/products/horizontal', label: '밴드실러 (수평형)' },
  { href: '/products/vertical', label: '밴드실러 (수직형)' },
  { href: '/products/heavy', label: '밴드실러 (중포장형)' },
  { href: '/products/vacuum', label: '진공 포장' },
  { href: '/products/etc', label: '기타' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null); // 한 번에 하나의 드롭다운만
  const pathname = usePathname() || '/';
  const isHome = pathname === '/';

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="header"
      className={`site-header${isHome ? ' over-hero' : ''}${scrolled ? ' scrolled' : ''}`}
    >
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="이건시스템 홈">
          <Image
            src="/leegunLogo2-trim.webp"
            alt="LEEGUN SYSTEM"
            width={979}
            height={542}
            priority
            className="logo-image"
          />
        </Link>

        <nav id="main-nav" className="main-nav" aria-label="주 메뉴">
          <ul className="nav-list">
            <NavDropdown
              id="about"
              label="기업 소개"
              href="/about/company"
              items={ABOUT_ITEMS}
              activePathname={pathname}
              openId={openId}
              setOpenId={setOpenId}
            />
            <NavDropdown
              id="products"
              label="제품 안내"
              href="/products/horizontal"
              items={PRODUCT_ITEMS}
              activePathname={pathname}
              openId={openId}
              setOpenId={setOpenId}
            />
            <li>
              <Link
                href="/features"
                className={`nav-link${pathname === '/features' ? ' active-nav' : ''}`}
              >
                핵심 기술
              </Link>
            </li>
            <li>
              <Link
                href="/applications"
                className={`nav-link${pathname === '/applications' ? ' active-nav' : ''}`}
              >
                적용 분야
              </Link>
            </li>
            <li>
              <Link href="/contact" className="nav-link nav-cta">
                견적 및 A/S 문의
              </Link>
            </li>
          </ul>
        </nav>

        <MobileNav
          aboutItems={ABOUT_ITEMS}
          productItems={PRODUCT_ITEMS}
        />
      </div>
    </header>
  );
}

'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { SmoothScroll } from './SmoothScroll';

/**
 * 공개 페이지에는 사이트 크롬(헤더/푸터/스무스 스크롤 등)을 씌우고,
 * /admin 이하 백오피스에는 아무것도 씌우지 않는다.
 *
 * header/footer/extras 는 서버 컴포넌트를 prop(element)로 받아
 * 클라이언트 게이트에서 조건부로 렌더한다(허용된 패턴).
 */
export function ConditionalChrome({
  header,
  footer,
  extras,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  extras: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return <>{children}</>;
  }

  return (
    <SmoothScroll>
      {header}
      <main>{children}</main>
      {footer}
      {extras}
    </SmoothScroll>
  );
}

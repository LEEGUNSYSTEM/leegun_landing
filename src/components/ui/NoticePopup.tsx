'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import noticeImage from '../../../public/summer_vacation.png';

/* ============================================================
   공지 팝업 설정 — 다음 공지 때는 이 블록만 수정하면 된다.
   1. public/ 에 새 이미지를 올리고 위 import 경로를 바꾼다.
   2. id 를 새 값으로 바꾼다 ("오늘 하루 보지 않기" 기록이 초기화됨).
   3. 노출 기간(start~end, KST 기준, 양 끝 날짜 포함)을 잡는다.
   ============================================================ */
const NOTICE = {
  id: 'summer-vacation-2026',
  start: '2026-07-20',
  end: '2026-07-31',
  alt: '여름휴가 안내 — 7월 29일(수)부터 7월 31일(금)까지 회사 전체 여름휴가로 상담 문의가 어렵습니다. 문의사항을 남겨주시면 휴가 이후 순차적으로 확인하여 응대해 드리겠습니다.',
};

const STORAGE_KEY = `notice-popup-hide-until:${NOTICE.id}`;

function todayKST() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());
}

export function NoticePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const today = todayKST();
    if (today < NOTICE.start || today > NOTICE.end) return;
    try {
      if (localStorage.getItem(STORAGE_KEY) === today) return;
    } catch {
      /* localStorage 차단 환경(시크릿 모드 등)에서는 그냥 띄운다 */
    }
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function hideForToday() {
    try {
      localStorage.setItem(STORAGE_KEY, todayKST());
    } catch {
      /* 저장 실패해도 닫기는 동작해야 한다 */
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className="notice-popup-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="공지 안내"
      onClick={() => setOpen(false)}
    >
      <div className="notice-popup" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="notice-popup__close"
          aria-label="팝업 닫기"
          onClick={() => setOpen(false)}
        >
          ×
        </button>
        <Image
          src={noticeImage}
          alt={NOTICE.alt}
          priority
          className="notice-popup__image"
        />
        <div className="notice-popup__actions">
          <button type="button" className="notice-popup__btn" onClick={hideForToday}>
            오늘 하루 보지 않기
          </button>
          <button
            type="button"
            className="notice-popup__btn notice-popup__btn--primary"
            onClick={() => setOpen(false)}
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

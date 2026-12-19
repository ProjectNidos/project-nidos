'use client';

import { HIDE_NOTICE_CSS, NOTICE_CLOSED_KEY } from '@/lib/cookie-notice';

function closeNotice() {
  try {
    localStorage.setItem(NOTICE_CLOSED_KEY, '1');
  } catch {}
  const style = document.createElement('style');
  style.textContent = HIDE_NOTICE_CSS;
  document.head.appendChild(style);
}

export default function CookieNoticeOk({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={closeNotice}
      className="min-h-11 shrink-0 rounded-[4px] bg-ink px-6 text-[13px] font-bold uppercase tracking-[0.15em] text-paper"
    >
      {label}
    </button>
  );
}

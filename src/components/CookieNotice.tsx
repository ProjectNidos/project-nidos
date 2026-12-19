import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { HIDE_NOTICE_CSS, NOTICE_CLOSED_KEY } from '@/lib/cookie-notice';
import CookieNoticeOk from './CookieNoticeOk';

const hideIfClosedScript = `try{if(window.parent!==window||localStorage.getItem(${JSON.stringify(NOTICE_CLOSED_KEY)})){var s=document.createElement("style");s.textContent=${JSON.stringify(HIDE_NOTICE_CSS)};document.head.appendChild(s)}}catch(e){}`;

const keepFocusVisibleScript = `document.addEventListener("focusin",function(e){var n=document.querySelector(".nidos-notice"),t=e.target;if(!n||!n.getClientRects().length||!(t instanceof Element)||n.contains(t))return;var a=t.getBoundingClientRect(),b=n.getBoundingClientRect();if(a.bottom>b.top&&a.top<b.bottom&&a.right>b.left&&a.left<b.right)window.scrollBy({top:a.bottom-b.top+16,behavior:"instant"})})`;

export default async function CookieNotice({ nonce }: { nonce?: string }) {
  const t = await getTranslations('cookieNotice');
  return (
    <>
      {/* The browser hides a nonce from the DOM after parsing, so hydration sees it as empty. */}
      <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: hideIfClosedScript + ';' + keepFocusVisibleScript }} />
      <section
        aria-label={t('label')}
        className="nidos-notice fixed inset-x-4 bottom-4 z-30 flex flex-col gap-4 rounded-[4px] border border-ink/10 bg-paper p-5 text-[16px] leading-[1.6] shadow-lg shadow-ink/10 sm:flex-row sm:items-center md:left-6 md:right-auto md:bottom-6 md:max-w-xl md:text-[18px]"
      >
        <p>
          {t('text')}{' '}
          <Link href="/privacy" className="underline underline-offset-4">{t('privacy')}</Link>
        </p>
        <CookieNoticeOk label={t('ok')} />
      </section>
    </>
  );
}

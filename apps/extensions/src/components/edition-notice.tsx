import { useLocation } from '@tanstack/react-router';
import { ExternalLink } from '#/components/external-link';
import { ExternalIcon } from '#/components/icons';
import { cloudPage } from '#/lib/cloud';
import { EDITION } from '#/lib/edition';
import { useI18n } from '#/lib/i18n';

/**
 * Says on top of every site page that this is the Community Edition, and links to the same page
 * in the cloud version. It has no close button on purpose: whoever comes in from a search or a
 * shared link has to see which edition they're on. Overlays and the tools that run in an OBS dock
 * never show it.
 */
export function EditionNotice() {
  const { t } = useI18n();
  const pathname = useLocation({ select: (location) => location.pathname });
  const { href, samePage } = cloudPage(pathname);
  return (
    <aside
      aria-label={EDITION}
      className="bg-green-100 text-green-950 dark:bg-green-950/70 dark:text-green-100"
    >
      {/* One 2rem line from 1024px up: setup pages count on it to fit one screen (setup-shell). */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 px-4 py-1.5 text-center text-xs leading-5">
        <p>{t('cloud.notice')}</p>
        <ExternalLink
          href={href}
          className="inline-flex items-center gap-1 rounded font-semibold text-green-800 underline decoration-green-700/40 underline-offset-2 transition-colors hover:decoration-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 dark:text-green-300 dark:decoration-green-300/40 dark:hover:decoration-green-300"
        >
          {t(samePage ? 'cloud.openPage' : 'cloud.openHome')}
          <ExternalIcon className="size-3 opacity-70" />
        </ExternalLink>
      </div>
    </aside>
  );
}

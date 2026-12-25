import { useLocation } from '@tanstack/react-router';
import { useEffect, useId, useRef, useState } from 'react';
import { EditionNotice } from '#/components/edition-notice';
import { ExternalLink } from '#/components/external-link';
import { CloseIcon, ExternalIcon, GithubIcon, MenuIcon } from '#/components/icons';
import { LocaleLink } from '#/components/locale-link';
import { ICON_BUTTON_CLASS, SiteControls } from '#/components/site-controls';
import { DROPDOWN_ITEM_CLASS, DropdownMenu } from '#/components/ui/dropdown-menu';
import { ScrollHint } from '#/components/ui/scroll-hint';
import { WidgetFilter } from '#/components/widget-filter';
import { WidgetLink, WidgetName } from '#/components/widget-link';
import { LISTED_OVERLAYS, LISTED_TOOLS, LISTED_WIDGETS, type ListedWidget } from '#/lib/cloud';
import { EDITION } from '#/lib/edition';
import { useI18n } from '#/lib/i18n';
import { type SitePath, stripLocale } from '#/lib/i18n/paths';
import { CONTENT_PATHS, LINKS } from '#/lib/links';
import {
  type CategoryFilter,
  getWidget,
  inCategory,
  type WidgetEntry,
  type WidgetId,
} from '#/lib/widgets';

export type SiteHeaderProps =
  | {
      /** Sticky 56px bar with the full navigation, for the landing and content pages. */
      variant?: 'full';
    }
  | {
      /**
       * One 48px row for setup and tool pages; it holds the page's H1. Not sticky, so it can
       * grow on a phone where the title needs more than one line.
       */
      variant: 'compact';
      /** The page H1. */
      title: string;
      /** Marks the current entry in the widget switcher and shows its icon; omit to hide both. */
      widgetId?: WidgetId;
    }
  | {
      /**
       * Live tools that run in an OBS dock: no links at all (logo included), so a stray click
       * can't navigate away and drop the tool's connections. Language and theme stay.
       */
      variant: 'tool';
      title: string;
      widgetId: WidgetId;
    };

const NAV_LINK_CLASS =
  'inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 aria-[current=page]:text-zinc-900 aria-expanded:bg-zinc-200/60 aria-expanded:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white dark:aria-[current=page]:text-white dark:aria-expanded:bg-zinc-800 dark:aria-expanded:text-white';
const GROUP_LABEL_CLASS =
  'px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400';

/** The header, under the notice that names this edition; a tool in an OBS dock gets no notice. */
export function SiteHeader(props: SiteHeaderProps) {
  if (props.variant === 'tool') return <ToolHeader {...props} />;
  return (
    <>
      <SkipLink />
      <EditionNotice />
      {props.variant === 'compact' ? <CompactHeader {...props} /> : <FullHeader />}
    </>
  );
}

function ToolHeader({ title, widgetId }: Extract<SiteHeaderProps, { variant: 'tool' }>) {
  const widget = getWidget(widgetId);
  return (
    <header className="mx-auto flex h-12 w-full max-w-6xl items-center gap-2 px-4">
      <img src="/senchabot-logo.svg" alt="" width={28} height={28} className="size-7 shrink-0" />
      <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
        /
      </span>
      <div className="flex min-w-0 items-center gap-1.5">
        <widget.Icon className="size-[18px] shrink-0 text-green-600 dark:text-green-400" />
        <h1 className="truncate text-base font-semibold text-zinc-900 dark:text-white">{title}</h1>
      </div>
      <div className="ml-auto">
        <SiteControls showGithub={false} />
      </div>
    </header>
  );
}

function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#main"
      className="sr-only rounded-md bg-green-600 px-3 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-[70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
    >
      {t('common.skipToContent')}
    </a>
  );
}

function HomeLink({ showName }: { showName: boolean }) {
  const { t } = useI18n();
  const [base, ...rest] = t('common.siteName').split(' ');
  return (
    <LocaleLink
      to="/"
      aria-label={showName ? undefined : t('common.homeLink')}
      className="flex shrink-0 items-center gap-2 rounded-md text-sm font-semibold text-zinc-900 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 dark:text-white"
    >
      <img src="/senchabot-logo.svg" alt="" width={28} height={28} className="size-7" />
      {showName && (
        <span className="whitespace-nowrap leading-tight">
          {base} <span className="text-green-600 dark:text-green-400">{rest.join(' ')}</span>{' '}
          <span className="block text-[11px] leading-tight font-medium text-zinc-500 dark:text-zinc-400">
            {EDITION}
          </span>
        </span>
      )}
    </LocaleLink>
  );
}

function WidgetIconTile({ widget, size = 'md' }: { widget: ListedWidget; size?: 'sm' | 'md' }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-green-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-green-400 ${
        size === 'md' ? 'size-9' : 'size-7'
      }`}
    >
      <widget.Icon className={size === 'md' ? 'size-5' : 'size-4'} />
    </span>
  );
}

/** No platform chips here: eleven repeats of the same pair ran the menu off the screen. */
function WidgetMenuLink({ widget }: { widget: ListedWidget }) {
  const { t } = useI18n();
  return (
    <WidgetLink
      widget={widget}
      className="flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 dark:hover:bg-zinc-800/70"
    >
      <WidgetIconTile widget={widget} />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-zinc-900 dark:text-white">
          <WidgetName widget={widget} />
        </span>
        <span className="mt-0.5 block text-xs leading-snug text-zinc-500 dark:text-zinc-400">
          {t(widget.taglineKey)}
        </span>
      </span>
    </WidgetLink>
  );
}

/** Overlays and Tools lists, shared by the desktop menu (side by side) and the mobile sheet. */
/** Overlays and tools, narrowed to one category; a group with nothing left is dropped. */
function useWidgetGroups() {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const groups = (
    [
      ['overlays', LISTED_OVERLAYS],
      ['tools', LISTED_TOOLS],
    ] as const
  )
    .map(([group, widgets]) => [group, inCategory(widgets, category)] as const)
    .filter(([, widgets]) => widgets.length > 0);
  const filter = (
    <WidgetFilter widgets={LISTED_WIDGETS} value={category} onChange={setCategory} compact />
  );
  return { groups, filter };
}

function WidgetGroups({ sideBySide }: { sideBySide: boolean }) {
  const { t } = useI18n();
  const id = useId();
  const { groups, filter } = useWidgetGroups();
  return (
    <div className="flex flex-col gap-3">
      <div className="px-1">{filter}</div>
      <div className={`grid gap-3 ${sideBySide && groups.length > 1 ? 'grid-cols-2' : ''}`}>
        {groups.map(([group, widgets]) => (
          <div key={group}>
            <p id={`${id}-${group}`} className={GROUP_LABEL_CLASS}>
              {t(`widgets.${group}`)}
            </p>
            <ul aria-labelledby={`${id}-${group}`}>
              {widgets.map((widget) => (
                <li key={widget.id}>
                  <WidgetMenuLink widget={widget} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function WidgetsMenu() {
  const { t } = useI18n();
  return (
    // Anchored to the header row, not the button, so the wide panel never runs off a tablet.
    <DropdownMenu
      label={t('common.nav.widgets')}
      triggerClassName={NAV_LINK_CLASS}
      anchor="container"
      positionClassName="left-4"
      panelClassName="flex max-h-[calc(100dvh-5rem)] w-[min(44rem,calc(100%-2rem))] flex-col overscroll-contain p-3"
    >
      <ScrollHint className="flex min-h-0 flex-col" scrollClassName="min-h-0 overflow-y-auto">
        <WidgetGroups sideBySide />
      </ScrollHint>
    </DropdownMenu>
  );
}

function useCurrent(path: SitePath) {
  const pathname = useLocation({ select: (location) => stripLocale(location.pathname) });
  return pathname === path || pathname.startsWith(`${path}/`) ? ('page' as const) : undefined;
}

/** `presetsClassName` lets the full header drop Presets where its links would overflow. */
function ContentLinks({
  className,
  presetsClassName = className,
}: {
  className: string;
  presetsClassName?: string;
}) {
  const { t } = useI18n();
  const presetsCurrent = useCurrent(CONTENT_PATHS.presets);
  const guidesCurrent = useCurrent(CONTENT_PATHS.guides);
  const faqCurrent = useCurrent(CONTENT_PATHS.faq);
  return (
    <>
      <LocaleLink
        to={CONTENT_PATHS.presets}
        aria-current={presetsCurrent}
        className={presetsClassName}
      >
        {t('common.nav.presets')}
      </LocaleLink>
      <LocaleLink to={CONTENT_PATHS.guides} aria-current={guidesCurrent} className={className}>
        {t('common.nav.guides')}
      </LocaleLink>
      <LocaleLink to={CONTENT_PATHS.faq} aria-current={faqCurrent} className={className}>
        {t('common.nav.faq')}
      </LocaleLink>
      <ExternalLink href={LINKS.senchabot} className={className}>
        {t('common.nav.senchabot')}
        <ExternalIcon className="size-3.5 opacity-60" />
      </ExternalLink>
    </>
  );
}

function MobileMenu() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-label={t('common.nav.openMenu')}
        onClick={() => setOpen(true)}
        className={`${ICON_BUTTON_CLASS} md:hidden`}
      >
        <MenuIcon />
      </button>
      {/* Native modal dialog: focus trap, Escape and the inert page come from the browser. */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled natively by <dialog>; the click only catches backdrop and link clicks. */}
      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label={t('common.nav.menu')}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target === e.currentTarget || target.closest('a')) setOpen(false);
        }}
        className="m-0 ml-auto h-dvh max-h-none w-80 max-w-full border-l border-zinc-200 bg-white p-0 text-zinc-900 backdrop:bg-zinc-950/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-zinc-200 px-4 dark:border-zinc-800">
            <HomeLink showName />
            <button
              type="button"
              aria-label={t('common.nav.closeMenu')}
              onClick={() => setOpen(false)}
              className={ICON_BUTTON_CLASS}
            >
              <CloseIcon />
            </button>
          </div>
          <nav
            aria-label={t('common.nav.label')}
            className="flex min-h-0 flex-1 flex-col px-3 pt-3"
          >
            <ScrollHint
              className="flex min-h-0 flex-1 flex-col"
              scrollClassName="min-h-0 flex-1 overflow-y-auto pb-3"
            >
              <p className={`${GROUP_LABEL_CLASS} pt-1`}>{t('common.nav.widgets')}</p>
              <WidgetGroups sideBySide={false} />
              <div className="mt-3 flex flex-col border-t border-zinc-200 pt-3 dark:border-zinc-800">
                <ContentLinks className={NAV_LINK_CLASS} />
                <ExternalLink href={LINKS.source} className={NAV_LINK_CLASS}>
                  <GithubIcon className="size-4" />
                  {t('common.nav.github')}
                </ExternalLink>
              </div>
            </ScrollHint>
          </nav>
        </div>
      </dialog>
    </>
  );
}

function FullHeader() {
  const { t } = useI18n();
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-zinc-50/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/75">
      <div className="relative mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
        <HomeLink showName />
        <nav
          aria-label={t('common.nav.label')}
          className="ml-4 flex items-center gap-0.5 max-md:hidden"
        >
          <WidgetsMenu />
          {/* Below 1024px a fifth link pushes the language and theme buttons off the header. */}
          <ContentLinks
            className={NAV_LINK_CLASS}
            presetsClassName={`${NAV_LINK_CLASS} max-lg:hidden`}
          />
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <SiteControls />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

/**
 * The page title itself opens the switcher, so the whole heading is the target, not a chevron.
 * Below a tablet a long name (French ones run past 40 characters) has no room on one line next
 * to the controls, so it wraps instead of losing its end, and a phone drops the icon for room.
 */
function WidgetSwitcher({ current, title }: { current: WidgetEntry; title: string }) {
  const { t } = useI18n();
  const { groups, filter } = useWidgetGroups();
  return (
    <DropdownMenu
      label={
        <>
          <current.Icon className="size-[18px] shrink-0 text-green-600 max-sm:hidden dark:text-green-400" />
          <span className="md:truncate">{title}</span>
        </>
      }
      triggerTitle={t('common.nav.switchWidget')}
      // The bleed sits on the heading, not the button: a button with both it and max-w-full is
      // capped at the heading's width, which the bleed made 12px narrower than the button.
      wrapTrigger={(trigger) => <h1 className="-mx-1.5 min-w-0">{trigger}</h1>}
      triggerClassName="flex min-w-0 max-w-full items-center gap-1.5 rounded-md px-1.5 py-1 text-left text-base font-semibold max-sm:text-sm max-sm:leading-tight text-zinc-900 transition-colors hover:bg-zinc-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 aria-expanded:bg-zinc-200/70 dark:text-white dark:hover:bg-zinc-800 dark:aria-expanded:bg-zinc-800"
      anchor="container"
    >
      <div className="px-1 pt-1 pb-2">{filter}</div>
      {groups.map(([group, widgets]) => (
        <div key={group} className="py-1">
          <p className={`${GROUP_LABEL_CLASS} pt-1`}>{t(`widgets.${group}`)}</p>
          <ul>
            {widgets.map((widget) => {
              const isCurrent = widget.id === current.id;
              return (
                <li key={widget.id}>
                  <WidgetLink
                    widget={widget}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={DROPDOWN_ITEM_CLASS}
                  >
                    <WidgetIconTile widget={widget} size="sm" />
                    <span className="flex-1">
                      <WidgetName widget={widget} />
                    </span>
                    {isCurrent && (
                      <svg
                        className="size-4 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 5 5L20 7" />
                      </svg>
                    )}
                  </WidgetLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </DropdownMenu>
  );
}

function CompactHeader({ title, widgetId }: Extract<SiteHeaderProps, { variant: 'compact' }>) {
  const { t } = useI18n();
  const widget = widgetId ? getWidget(widgetId) : null;

  return (
    <header className="mx-auto flex min-h-12 w-full max-w-6xl items-center gap-2 px-4">
      <HomeLink showName={false} />
      <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
        /
      </span>
      <div className="relative flex min-w-0 items-center">
        {widget ? (
          <WidgetSwitcher current={widget} title={title} />
        ) : (
          <h1 className="truncate text-base font-semibold text-zinc-900 dark:text-white">
            {title}
          </h1>
        )}
      </div>
      <span className="shrink-0 whitespace-nowrap rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-700 max-lg:hidden dark:text-green-400">
        {widgetId === 'follower-goal' ? t('common.freeOnlyBadge') : t('common.freeBadge')}
      </span>
      <div className="ml-auto">
        <SiteControls />
      </div>
    </header>
  );
}

import { ArrowRightIcon } from '#/components/landing/landing-icons';
import { PlatformChips } from '#/components/platform-chips';
import { WidgetLink, WidgetName } from '#/components/widget-link';
import type { CloudWidget } from '#/lib/cloud';
import { useI18n } from '#/lib/i18n';

/**
 * Gallery cards for widgets that open in the cloud version: WidgetCard without the live demo,
 * which needs the widget's code.
 */
export function CloudCards({
  widgets,
  className = '',
}: {
  widgets: readonly CloudWidget[];
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {widgets.map((widget) => (
        <li key={widget.id} className="flex">
          <article className="group relative flex w-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-[border-color,box-shadow] hover:border-zinc-300 hover:shadow-md has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-green-500 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-green-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-green-400">
                <widget.Icon className="size-5" />
              </span>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-white">
                <WidgetLink
                  widget={widget}
                  className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                >
                  <WidgetName widget={widget} />
                </WidgetLink>
              </h4>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t(widget.taglineKey)}
            </p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
              <PlatformChips platforms={widget.platforms} />
              <span
                aria-hidden="true"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-green-700 dark:text-green-400"
              >
                {t('home.setUp')}
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

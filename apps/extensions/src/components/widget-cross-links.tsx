import { useState } from 'react';
import { WidgetFilter } from '#/components/widget-filter';
import { WidgetLink, WidgetName } from '#/components/widget-link';
import { LISTED_WIDGETS, type ListedWidget } from '#/lib/cloud';
import { useI18n } from '#/lib/i18n';
import { type CategoryFilter, inCategory, type WidgetId } from '#/lib/widgets';

/**
 * Grid span for card `index` of `count`: three per row on wide screens, two on tablets, and the
 * cards of a short last row widen to fill it (five cards read 3 + 2, not 3 + 2 and a hole).
 */
export function crossLinkSpan(index: number, count: number): string {
  const classes = ['lg:col-span-2'];
  if (count % 2 === 1 && index === count - 1) classes.push('sm:col-span-2');
  const lastRow = count % 3;
  if (lastRow === 2 && index >= count - 2) classes[0] = 'lg:col-span-3';
  if (lastRow === 1 && index === count - 1) classes[0] = 'lg:col-span-6';
  return classes.join(' ');
}

/**
 * Cards linking to the setup page of every widget except `exclude`, under category pills that
 * narrow them down.
 */
export function WidgetCrossLinks({ exclude }: { exclude?: WidgetId }) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const others = LISTED_WIDGETS.filter((widget) => widget.id !== exclude);
  const widgets = inCategory(others, category);
  return (
    <>
      <WidgetFilter widgets={others} value={category} onChange={setCategory} className="mb-4" />
      <CrossLinkGrid widgets={widgets} />
    </>
  );
}

function CrossLinkGrid({ widgets }: { widgets: readonly ListedWidget[] }) {
  const { t } = useI18n();
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {widgets.map((widget, index) => (
        <li key={widget.id} className={crossLinkSpan(index, widgets.length)}>
          <WidgetLink
            widget={widget}
            className="group flex h-full gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-green-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-green-400">
              <widget.Icon className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-zinc-900 transition-colors group-hover:text-green-700 dark:text-white dark:group-hover:text-green-400">
                <WidgetName widget={widget} />
              </span>
              <span className="mt-0.5 block text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                {t(widget.taglineKey)}
              </span>
            </span>
          </WidgetLink>
        </li>
      ))}
    </ul>
  );
}

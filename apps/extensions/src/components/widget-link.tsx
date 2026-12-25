import type { ReactNode } from 'react';
import { ExternalLink } from '#/components/external-link';
import { ExternalIcon } from '#/components/icons';
import { LocaleLink } from '#/components/locale-link';
import { isCloudWidget, type ListedWidget } from '#/lib/cloud';
import { useI18n } from '#/lib/i18n';
import { siteUrl } from '#/lib/i18n/seo';

interface WidgetLinkProps {
  widget: ListedWidget;
  className?: string;
  'aria-current'?: 'page';
  children: ReactNode;
}

/**
 * A link to a widget's setup page in the language of the current one: on this site, or in the
 * cloud version, in a new tab.
 */
export function WidgetLink({ widget, ...props }: WidgetLinkProps) {
  const { locale } = useI18n();
  return isCloudWidget(widget) ? (
    <ExternalLink {...props} href={siteUrl(widget.setupPath, locale)} />
  ) : (
    <LocaleLink {...props} to={widget.setupPath} />
  );
}

/** A widget's name, with an arrow behind it when its page opens in the cloud version. */
export function WidgetName({ widget }: { widget: ListedWidget }) {
  const { t } = useI18n();
  return (
    <>
      {t(widget.nameKey)}
      {isCloudWidget(widget) && <ExternalIcon className="ml-1 inline size-3 opacity-50" />}
    </>
  );
}

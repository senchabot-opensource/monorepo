import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CLOUD_GUIDES, LISTED_GUIDES, LISTED_WIDGETS } from '#/lib/cloud';
import { GUIDES } from '#/lib/guides';
import { LOCALES, type Locale } from '#/lib/i18n';
import { en, inLocale, tr } from '#/test/queries';
import { renderRoute } from '#/test/render';

vi.mock('obs-websocket-js', () => import('#/test/fake-obs-websocket'));

const CLOUD = 'https://extensions.senchabot.com';
const notice = () => screen.queryByRole('complementary', { name: 'Community Edition' });
const metaTag = (property: string) =>
  document.head.querySelector(`meta[property="${property}"]`)?.getAttribute('content');

describe('edition notice', () => {
  it.each([
    ['/', 'en', '', true],
    ['/tr', 'tr', '/tr', true],
    ['/faq', 'en', '/faq', true],
    ['/de/guides/chat-poll', 'de', '/de/guides/chat-poll', true],
    ['/setup/raffle?channel=foo', 'en', '/setup/raffle', true],
    ['/ja/setup/raffle', 'ja', '/ja/setup/raffle', true],
    // Not in this edition, so a 404 here: the notice leads to the page in the cloud version.
    ['/setup/parachute-jump', 'en', '/setup/parachute-jump', true],
    ['/tr/guides/tiktok-live-overlays', 'tr', '/tr/guides/tiktok-live-overlays', true],
    ['/tr/no-such-page', 'tr', '/tr', false],
  ] as [
    string,
    Locale,
    string,
    boolean,
  ][])('%s names the edition and links to %s%s in the cloud version', async (url, locale, path, samePage) => {
    await renderRoute(url);
    const t = inLocale(locale);
    const bar = notice() as HTMLElement;
    expect(bar.textContent).toContain(t('cloud.notice'));
    const link = within(bar).getByRole('link');
    expect(link.getAttribute('href')).toBe(`${CLOUD}${path}`);
    const home = path === '' || path === '/tr';
    expect(link.textContent).toContain(t(samePage && !home ? 'cloud.openPage' : 'cloud.openHome'));
  });

  it.each([
    '/widgets/chat-widget?mock=true',
    '/tools/obs-bridge?twitch=test',
    '/tools/chat-reader?channel=test',
  ])('%s, which runs in OBS, has none', async (url) => {
    await renderRoute(url);
    expect(notice()).toBeNull();
    expect(document.body.textContent).not.toContain('Community Edition');
  });

  it.each(LOCALES)('says "Community Edition" in %s, next to the site name too', async (locale) => {
    await renderRoute(locale === 'en' ? '/faq' : `/${locale}/faq`);
    expect(inLocale(locale)('cloud.notice')).toContain('Community Edition');
    const names = screen
      .getAllByRole('link', { name: 'Senchabot Extensions Community Edition' })
      .map((link) => link.getAttribute('href'));
    // The header and the footer; the mobile sheet's copy is closed.
    expect(names).toEqual(Array(2).fill(locale === 'en' ? '/' : `/${locale}`));
  });
});

describe('links to the cloud version', () => {
  it('has one in the footer, in the page language', async () => {
    await renderRoute('/tr/faq');
    const footer = document.querySelector('footer') as HTMLElement;
    expect(within(footer).getByText(tr('cloud.name'), { selector: 'a' }).getAttribute('href')).toBe(
      `${CLOUD}/tr`,
    );
  });

  it('lists its guides with the others', async () => {
    await renderRoute('/tr/guides');
    const cards = within(screen.getByRole('list', { name: tr('guides.index.listLabel') }))
      .getAllByRole('link')
      .map((link) => [link.querySelector('h2')?.textContent, link.getAttribute('href')]);
    expect(cards).toEqual([
      ...GUIDES.map((guide) => [tr(guide.titleKey), `/tr${guide.path}`]),
      ...CLOUD_GUIDES.map((guide) => [tr(guide.titleKey), `${CLOUD}/tr${guide.path}`]),
    ]);
  });

  it.each([
    ['/', LISTED_WIDGETS.map((widget) => [en(widget.nameKey), `${CLOUD}${widget.setupPath}`])],
    ['/guides', LISTED_GUIDES.map((guide) => [en(guide.titleKey), `${CLOUD}${guide.path}`])],
  ])('%s gives search engines the whole list', async (url, items) => {
    await renderRoute(url);
    const graph = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap(
      (script) => JSON.parse(script.textContent ?? '{}')['@graph'] ?? [],
    );
    const list = graph.find((node) => node['@type'] === 'ItemList');
    expect(
      list.itemListElement.map((item: { name: string; url: string }) => [item.name, item.url]),
    ).toEqual(items);
  });
});

describe('page head', () => {
  it('names the edition in the title, and keeps the cloud version as the canonical page', async () => {
    await renderRoute('/setup/raffle');
    expect(document.title).toMatch(/ \| Senchabot Community Edition$/);
    expect(metaTag('og:title')).toBe(document.title);
    expect(metaTag('og:site_name')).toBe('Senchabot Extensions Community Edition');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${CLOUD}/setup/raffle`,
    );
  });
});

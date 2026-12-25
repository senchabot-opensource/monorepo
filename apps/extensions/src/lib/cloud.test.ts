import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GUIDES } from '#/lib/guides';
import { translate } from '#/lib/i18n';
import { WIDGETS } from '#/lib/widgets';
import {
  CLOUD_GUIDES,
  CLOUD_WIDGETS,
  cloudPage,
  isCloudWidget,
  LISTED_GUIDES,
  LISTED_OVERLAYS,
  LISTED_TOOLS,
  LISTED_WIDGETS,
} from './cloud';

const CLOUD_URL = 'https://extensions.senchabot.com';
const repoDir = resolve(__dirname, '../../../..');

/** The widget lists outside the site, for people and for AI assistants. */
const DOCUMENTS = [
  'README.md',
  'llms.txt',
  'apps/extensions/README.md',
  'apps/extensions/llms.txt',
  'apps/extensions/public/llms.txt',
  'apps/extensions/public/llms-full.txt',
];
const read = (file: string) => readFileSync(`${repoDir}/${file}`, 'utf8');

describe('widgets and guides that open in the cloud version', () => {
  it('have no page here', () => {
    const paths = new Set<string>([
      ...WIDGETS.map((w) => w.setupPath),
      ...GUIDES.map((g) => g.path),
    ]);
    for (const { setupPath } of CLOUD_WIDGETS) expect(paths, setupPath).not.toContain(setupPath);
    for (const { path } of CLOUD_GUIDES) expect(paths, path).not.toContain(path);
  });

  it('are listed once, at their own setup page', () => {
    expect(new Set(CLOUD_WIDGETS.map((widget) => widget.id)).size).toBe(CLOUD_WIDGETS.length);
    for (const { id, setupPath } of CLOUD_WIDGETS) expect(setupPath).toBe(`/setup/${id}`);
  });

  it('sit among the others, each behind the widget it names', () => {
    expect(LISTED_WIDGETS.filter((widget) => !isCloudWidget(widget))).toEqual(WIDGETS);
    expect(LISTED_WIDGETS).toHaveLength(WIDGETS.length + CLOUD_WIDGETS.length);
    for (const widget of CLOUD_WIDGETS) {
      // In the menu and the footer too, where overlays and tools have a list each.
      const list = widget.kind === 'tool' ? LISTED_TOOLS : LISTED_OVERLAYS;
      expect(list[list.indexOf(widget) - 1]?.id, widget.id).toBe(widget.after);
    }
  });
});

describe('cloudPage', () => {
  it('opens the same page in the same language', () => {
    expect(cloudPage('/setup/chat-poll')).toEqual({
      href: `${CLOUD_URL}/setup/chat-poll`,
      samePage: true,
    });
    expect(cloudPage('/tr/setup/chat-poll/')).toEqual({
      href: `${CLOUD_URL}/tr/setup/chat-poll`,
      samePage: true,
    });
    expect(cloudPage('/guides').href).toBe(`${CLOUD_URL}/guides`);
    expect(cloudPage('/setup/snowfall').href).toBe(`${CLOUD_URL}/setup/snowfall`);
  });

  it('opens the home page for the home page and for an address the cloud version lacks', () => {
    expect(cloudPage('/')).toEqual({ href: CLOUD_URL, samePage: false });
    expect(cloudPage('/de')).toEqual({ href: `${CLOUD_URL}/de`, samePage: false });
    expect(cloudPage('/de/setup/no-such-widget')).toEqual({
      href: `${CLOUD_URL}/de`,
      samePage: false,
    });
  });
});

describe.each(DOCUMENTS)('%s', (file) => {
  const text = read(file);
  // The page addresses in it, without the punctuation after them.
  const links = new Set(
    [...text.matchAll(/https:\/\/extensions\.senchabot\.com(\/[a-z0-9/-]*)?/g)].map(
      ([, path = '/']) => path.replace(/(.)\/$/, '$1'),
    ),
  );

  it('opens by naming the Community Edition, and links to the cloud version', () => {
    expect(text.split('\n')[0]).toMatch(/^# .*Community Edition/);
    expect(text).toContain('cloud version');
    expect(text).toContain('https://senchabot.com');
    expect(links).toContain('/');
  });

  it('links every widget, and the guides of the cloud version', () => {
    const missing = LISTED_WIDGETS.filter(({ setupPath }) => !links.has(setupPath));
    expect(missing.map((widget) => widget.id)).toEqual([]);
    for (const { nameKey } of CLOUD_WIDGETS) expect(text).toContain(translate('en', nameKey));
    for (const { path } of CLOUD_GUIDES) expect(links).toContain(path);
  });

  it('keeps them in one list, with no part for what is not here', () => {
    expect(text).not.toMatch(/only in the cloud version|cloud[ -]only/i);
    expect(text).not.toMatch(/not (part of|in) the (\*\*)?community edition/i);
  });

  it('links no setup page or guide that neither version has', () => {
    const known = new Set<string>([
      ...LISTED_WIDGETS.map((widget) => widget.setupPath),
      ...LISTED_GUIDES.map((guide) => guide.path),
    ]);
    const pages = [...links].filter((path) => /^\/(setup|guides)\/./.test(path));
    expect(pages.filter((path) => !known.has(path))).toEqual([]);
  });
});

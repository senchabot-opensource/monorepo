import { describe, expect, it } from 'vitest';
import { LOCALES } from '#/lib/i18n/locales';
import { EDITION, editionTitle } from './edition';
import { PAGE_META } from './seo/pages';

describe('editionTitle', () => {
  it('puts the edition in place of the brand at the end of a title', () => {
    expect(editionTitle('Chat Poll | Senchabot')).toBe('Chat Poll | Senchabot Community Edition');
    expect(editionTitle('Chat Poll | Senchabot Extensions')).toBe(
      'Chat Poll | Senchabot Community Edition',
    );
  });

  it('adds it to a title without the brand, and leaves one inside a title alone', () => {
    expect(editionTitle('A title')).toBe('A title | Senchabot Community Edition');
    expect(editionTitle('Senchabot FAQ')).toBe('Senchabot FAQ | Senchabot Community Edition');
  });

  it('names the edition once on every page, in every language', () => {
    for (const [page, meta] of Object.entries(PAGE_META)) {
      for (const locale of LOCALES) {
        const parts = editionTitle(meta[locale].title).split(` | Senchabot ${EDITION}`);
        expect(parts, `${page} ${locale}`).toHaveLength(2);
        expect(parts[1], `${page} ${locale}`).toBe('');
        expect(parts[0], `${page} ${locale}`).not.toMatch(/\| Senchabot/);
      }
    }
  });
});

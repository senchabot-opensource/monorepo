import { describe, expect, it } from 'vitest';
import { isExternalHref, parseRichText, toPlainText } from './rich-text';

describe('parseRichText', () => {
  it('returns plain copy as a single text token', () => {
    expect(parseRichText('Just text.')).toEqual([{ type: 'text', text: 'Just text.' }]);
  });

  it('splits code spans and links out of the text', () => {
    expect(parseRichText('Type `!join` on the [Raffle page](/setup/raffle) now.')).toEqual([
      { type: 'text', text: 'Type ' },
      { type: 'code', text: '!join' },
      { type: 'text', text: ' on the ' },
      { type: 'link', text: 'Raffle page', href: '/setup/raffle' },
      { type: 'text', text: ' now.' },
    ]);
  });

  it('handles markup at the edges and back to back', () => {
    expect(parseRichText('`brb``back`')).toEqual([
      { type: 'code', text: 'brb' },
      { type: 'code', text: 'back' },
    ]);
  });

  it('leaves unmatched brackets and a lone backtick as text', () => {
    expect(parseRichText('a [b] (c) ` d')).toEqual([{ type: 'text', text: 'a [b] (c) ` d' }]);
  });

  it('returns nothing for an empty string', () => {
    expect(parseRichText('')).toEqual([]);
  });
});

describe('isExternalHref', () => {
  it('tells external URLs from site paths', () => {
    expect(isExternalHref('https://github.com')).toBe(true);
    expect(isExternalHref('/setup/raffle')).toBe(false);
  });
});

describe('toPlainText', () => {
  it('keeps code text and site link labels, and adds the URL of an outside link', () => {
    expect(
      toPlainText(
        'Type `!join`, read the [guides](/guides) or use the [contact page](https://senchabot.com/dashboard/contact).',
      ),
    ).toBe(
      'Type !join, read the guides or use the contact page (https://senchabot.com/dashboard/contact).',
    );
  });

  it('returns copy without markup as it is', () => {
    expect(toPlainText('Just text.')).toBe('Just text.');
  });
});

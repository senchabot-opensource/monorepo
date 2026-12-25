export type RichToken =
  | { type: 'text'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; href: string };

// `code` or [label](href). Translated copy stays one string per sentence, so links and code can
// sit anywhere in it and move freely between languages.
const TOKEN = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseRichText(input: string): RichToken[] {
  const tokens: RichToken[] = [];
  let last = 0;
  for (const match of input.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) tokens.push({ type: 'text', text: input.slice(last, index) });
    if (match[1] !== undefined) tokens.push({ type: 'code', text: match[1] });
    else tokens.push({ type: 'link', text: match[2], href: match[3] });
    last = index + match[0].length;
  }
  if (last < input.length) tokens.push({ type: 'text', text: input.slice(last) });
  return tokens;
}

export const isExternalHref = (href: string) => /^https?:\/\//.test(href);

/**
 * The same copy without markup, for structured data: a code span keeps its text, a site link its
 * label, and an outside link its label followed by the URL, so search engines still get the URL.
 */
export function toPlainText(input: string): string {
  return parseRichText(input)
    .map((token) =>
      token.type === 'link' && isExternalHref(token.href)
        ? `${token.text} (${token.href})`
        : token.text,
    )
    .join('');
}

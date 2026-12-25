/**
 * This app is the Community Edition of Senchabot Extensions. An edition's name is the same in
 * every language, so it lives here and not in the dictionaries.
 */
export const EDITION = 'Community Edition';

// The brand most page titles end in: "… | Senchabot" or "… | Senchabot Extensions".
const BRAND_SUFFIX = / \| Senchabot(?: Extensions)?$/;

/**
 * A page title as this edition shows it, e.g. "Chat Poll | Senchabot Community Edition". Every
 * canonical URL points at the cloud version, so a copy of this app that turns up in a search
 * result, a browser tab or an AI answer has to say in its title which of the two it is. The name
 * can take a title past TITLE_MAX; a search result then cuts the end of it, never the page's own.
 */
export const editionTitle = (title: string) =>
  `${title.replace(BRAND_SUFFIX, '')} | Senchabot ${EDITION}`;

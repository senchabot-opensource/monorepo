import { EDITION } from '#/lib/edition';
import { type Locale, translate } from '#/lib/i18n';
import { type FaqEntry, SITE_URL } from '#/lib/i18n/seo';
import { LINKS } from '#/lib/links';
import { toPlainText } from '#/lib/rich-text';
import { OG_IMAGE_SIZE, type OgImage, ogImageUrl, type PageMeta, pageUrl, SITE_NAME } from './head';

type JsonLdNode = Record<string, unknown>;

export const ORGANIZATION_ID = 'https://senchabot.com/#organization';
export const WEBSITE_ID = `${SITE_URL}/#website`;
/** This edition: the public repository these pages are built from. */
export const SOURCE_ID = `${LINKS.repository}#community-edition`;

/** Each language's home page is its own WebSite; the English one keeps the original @id. */
export const getWebsiteId = (locale: Locale) =>
  locale === 'en' ? WEBSITE_ID : `${pageUrl('/', locale)}#website`;

// The Organization, WebSite, WebPage and app nodes use the cloud version's @ids, so what they say
// is about the cloud version; what is about this edition goes in `source`.
const COPY = {
  organization: {
    en: 'Senchabot is a multi-platform community bot for Twitch, Kick, YouTube, TikTok and Discord.',
    de: 'Senchabot ist ein Community-Bot für mehrere Plattformen: Twitch, Kick, YouTube, TikTok und Discord.',
    tr: 'Senchabot, Twitch, Kick, YouTube, TikTok ve Discord için çok platformlu bir topluluk botu.',
    es: 'Senchabot es un bot comunitario multiplataforma para Twitch, Kick, YouTube, TikTok y Discord.',
    fr: 'Senchabot est un bot communautaire multiplateforme pour Twitch, Kick, YouTube, TikTok et Discord.',
    ja: 'Senchabotは、Twitch、Kick、YouTube、TikTok、Discord向けのマルチプラットフォームのコミュニティボットです。',
    pt: 'Senchabot é um bot de comunidade multiplataforma para Twitch, Kick, YouTube, TikTok e Discord.',
  },
  website: {
    en: 'Free overlays and stream tools for Twitch and Kick, made by Senchabot. No login.',
    de: 'Kostenlose Overlays und Stream-Tools für Twitch und Kick, gemacht von Senchabot. Ohne Login.',
    tr: "Senchabot'tan Twitch ve Kick için ücretsiz overlay'ler ve yayın araçları. Giriş yok.",
    es: 'Overlays y herramientas de stream gratis para Twitch y Kick, hechos por Senchabot. Sin iniciar sesión.',
    fr: 'Des overlays et outils de stream gratuits pour Twitch et Kick, faits par Senchabot. Sans connexion.',
    ja: 'Senchabotが作る、TwitchとKick向けの無料のオーバーレイと配信ツール。ログイン不要。',
    pt: 'Overlays e ferramentas de live grátis para Twitch e Kick, feitos pelo Senchabot. Sem login.',
  },
  source: {
    en: 'The open source Community Edition of Senchabot: the Twitch and Discord bots, the web dashboard and Senchabot Extensions. The Senchabot team hosts the cloud version, which has more platforms and widgets, at {bot} and {extensions}.',
    de: 'Die quelloffene Community Edition von Senchabot: die Bots für Twitch und Discord, das Web-Dashboard und Senchabot Extensions. Die Cloud-Version mit mehr Plattformen und Widgets betreibt das Senchabot-Team auf {bot} und {extensions}.',
    tr: "Senchabot'un açık kaynak Community Edition sürümü: Twitch ve Discord botları, Dashboard ve Senchabot Extensions. Daha fazla platform ve widget içeren bulut sürümünü Senchabot ekibi {bot} ve {extensions} adreslerinde sunuyor.",
    es: 'La Community Edition de código abierto de Senchabot: los bots de Twitch y Discord, el panel web y Senchabot Extensions. El equipo de Senchabot aloja la versión en la nube, con más plataformas y widgets, en {bot} y {extensions}.',
    fr: "La Community Edition open source de Senchabot : les bots Twitch et Discord, le tableau de bord web et Senchabot Extensions. L'équipe Senchabot héberge la version cloud, avec plus de plateformes et de widgets, sur {bot} et {extensions}.",
    ja: 'Senchabotのオープンソース版、Community Editionです。TwitchとDiscordのボット、Webダッシュボード、Senchabot Extensionsが入っています。より多くのプラットフォームとウィジェットに対応するクラウド版は、Senchabotチームが{bot}と{extensions}で運営しています。',
    pt: 'A Community Edition de código aberto do Senchabot: os bots da Twitch e do Discord, o painel web e o Senchabot Extensions. O time do Senchabot hospeda a versão na nuvem, com mais plataformas e widgets, em {bot} e {extensions}.',
  },
} as const satisfies Record<string, Record<Locale, string>>;

const getOrganization = (locale: Locale): JsonLdNode => ({
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Senchabot',
  url: LINKS.senchabot,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/senchabot-logo.svg` },
  description: COPY.organization[locale],
  sameAs: [
    'https://github.com/senchabot-opensource',
    LINKS.x,
    LINKS.instagram,
    LINKS.youtube,
    LINKS.reddit,
  ],
});

const getWebsite = (locale: Locale): JsonLdNode => ({
  '@type': 'WebSite',
  '@id': getWebsiteId(locale),
  url: pageUrl('/', locale),
  name: SITE_NAME,
  description: COPY.website[locale],
  inLanguage: locale,
  publisher: { '@id': ORGANIZATION_ID },
});

const getSource = (locale: Locale): JsonLdNode => ({
  '@type': 'SoftwareSourceCode',
  '@id': SOURCE_ID,
  name: `Senchabot ${EDITION}`,
  description: COPY.source[locale]
    .replace('{bot}', LINKS.senchabot)
    .replace('{extensions}', SITE_URL),
  url: LINKS.repository,
  codeRepository: LINKS.repository,
  programmingLanguage: ['TypeScript', 'Go'],
  license: LINKS.license,
  isAccessibleForFree: true,
  publisher: { '@id': ORGANIZATION_ID },
});

const ref = (id: string) => ({ '@id': id });

export interface GraphPage {
  /** English site path; nodes use the URL of `locale`. */
  path: string;
  locale: Locale;
  meta: PageMeta;
  image: OgImage;
}

export interface Crumb {
  name: string;
  /** Omit on the last crumb: it is the page itself. */
  path?: string;
}

export interface PageGraphOptions {
  /** The trail after Home. Omit on the home page. */
  breadcrumbs?: readonly Crumb[];
  /** The FAQ the page shows, in its visible order; never pass one the page doesn't render. */
  faq?: readonly FaqEntry[];
  /** What the page is about: its app, article or list, with an `@id`. */
  mainEntity?: JsonLdNode;
}

const imageObject = (image: OgImage) => ({
  '@type': 'ImageObject',
  url: ogImageUrl(image),
  width: OG_IMAGE_SIZE.width,
  height: OG_IMAGE_SIZE.height,
});

/** FAQPage built from the same keys the page renders, in the language it renders them. */
export function getFaqNode(path: string, entries: readonly FaqEntry[], locale: Locale): JsonLdNode {
  const url = pageUrl(path, locale);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    isPartOf: ref(`${url}#webpage`),
    mainEntity: entries.map(([question, answer]) => ({
      '@type': 'Question',
      name: translate(locale, question),
      acceptedAnswer: { '@type': 'Answer', text: toPlainText(translate(locale, answer)) },
    })),
  };
}

/**
 * One JSON-LD `@graph` per page: Senchabot as the Organization every node's publisher points to,
 * the WebSite, the Community Edition's source code, the WebPage, and the page's breadcrumb, main
 * entity and FAQ when it has them.
 */
export function getPageGraph(page: GraphPage, options: PageGraphOptions = {}) {
  const { breadcrumbs, faq, mainEntity } = options;
  const { locale } = page;
  const url = pageUrl(page.path, locale);
  const webPage: JsonLdNode = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.meta.title,
    // The home page's meta description names this edition; this node is the cloud version's page.
    description: page.path === '/' ? COPY.website[locale] : page.meta.description,
    inLanguage: locale,
    isPartOf: ref(getWebsiteId(locale)),
    publisher: ref(ORGANIZATION_ID),
    primaryImageOfPage: imageObject(page.image),
    mentions: ref(SOURCE_ID),
  };
  const nodes: JsonLdNode[] = [
    getOrganization(locale),
    getWebsite(locale),
    getSource(locale),
    webPage,
  ];

  if (breadcrumbs?.length) {
    const trail: Crumb[] = [{ name: translate(locale, 'common.home'), path: '/' }, ...breadcrumbs];
    webPage.breadcrumb = ref(`${url}#breadcrumb`);
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: trail.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: pageUrl(crumb.path ?? page.path, locale),
      })),
    });
  }
  if (mainEntity) {
    webPage.mainEntity = ref(String(mainEntity['@id']));
    nodes.push(mainEntity);
  }
  if (faq?.length) {
    const faqNode = getFaqNode(page.path, faq, locale);
    webPage.mainEntity ??= ref(String(faqNode['@id']));
    nodes.push(faqNode);
  }

  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** A setup page's widget or tool: free, runs in a browser, so any desktop OS. */
export function getAppNode({
  path,
  locale,
  name,
  description,
  image,
  features,
}: {
  path: string;
  locale: Locale;
  name: string;
  description: string;
  image: OgImage;
  /** Facts the page shows, one per entry. */
  features: readonly string[];
}): JsonLdNode {
  const url = pageUrl(path, locale);
  return {
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name,
    url,
    description,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Windows, macOS, Linux',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: features,
    image: ogImageUrl(image),
    screenshot: ogImageUrl(image),
    publisher: ref(ORGANIZATION_ID),
  };
}

export function getArticleNode({
  path,
  locale,
  headline,
  description,
  datePublished,
}: {
  path: string;
  locale: Locale;
  headline: string;
  description: string;
  datePublished: string;
}): JsonLdNode {
  const url = pageUrl(path, locale);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    description,
    url,
    mainEntityOfPage: ref(`${url}#webpage`),
    image: ogImageUrl('guides'),
    inLanguage: locale,
    datePublished,
    dateModified: datePublished,
    author: ref(ORGANIZATION_ID),
    publisher: ref(ORGANIZATION_ID),
  };
}

export function getItemListNode({
  id,
  locale,
  name,
  items,
}: {
  /** Fragment id, e.g. `${url}#widgets`. */
  id: string;
  locale: Locale;
  name: string;
  items: readonly { name: string; path: string; description?: string }[];
}): JsonLdNode {
  return {
    '@type': 'ItemList',
    '@id': id,
    name,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: pageUrl(item.path, locale),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

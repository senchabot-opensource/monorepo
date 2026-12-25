import type { ComponentType } from 'react';
import {
  BanHammerIcon,
  ClipReplayIcon,
  CommandRotatorIcon,
  FirstChatterIcon,
  GiftMenuIcon,
  GoalListIcon,
  HypeMeterIcon,
  type IconProps,
  ParachuteJumpIcon,
  PomodoroIcon,
  SnowfallIcon,
  SupportGoalIcon,
  TugOfWarIcon,
} from '#/components/icons';
import { GUIDES, type GuideEntry } from '#/lib/guides';
import type { TranslationKey } from '#/lib/i18n';
import { getPathLocale, stripLocale } from '#/lib/i18n/paths';
import { siteUrl } from '#/lib/i18n/seo';
import { CONTENT_PATHS } from '#/lib/links';
import {
  WIDGETS,
  type WidgetCategory,
  type WidgetEntry,
  type WidgetId,
  type WidgetKind,
  type WidgetPlatform,
} from '#/lib/widgets';

/**
 * A widget that opens in the cloud version, the Senchabot Extensions that the Senchabot team hosts
 * at SITE_URL. The menus, the gallery and the footer list it among this edition's own, and so do
 * the READMEs and llms files. When its code comes to this repository, move it to WIDGETS.
 */
export interface CloudWidget {
  /** Its id in the cloud version. */
  id: string;
  kind: WidgetKind;
  /** English path of its setup page in the cloud version. */
  setupPath: string;
  nameKey: TranslationKey;
  taglineKey: TranslationKey;
  Icon: ComponentType<IconProps>;
  platforms: readonly WidgetPlatform[];
  categories: readonly WidgetCategory[];
  /** The id of the widget it comes after in the lists. */
  after: string;
}

export const CLOUD_WIDGETS: readonly CloudWidget[] = [
  {
    id: 'ban-hammer',
    kind: 'overlay',
    setupPath: '/setup/ban-hammer',
    nameKey: 'cloud.widgets.banHammer.name',
    taglineKey: 'cloud.widgets.banHammer.tagline',
    Icon: BanHammerIcon,
    platforms: ['twitch', 'kick'],
    categories: ['chat', 'alerts'],
    after: 'emote-combo',
  },
  {
    id: 'first-chatter',
    kind: 'overlay',
    setupPath: '/setup/first-chatter',
    nameKey: 'cloud.widgets.firstChatter.name',
    taglineKey: 'cloud.widgets.firstChatter.tagline',
    Icon: FirstChatterIcon,
    platforms: ['twitch', 'kick'],
    categories: ['chat'],
    after: 'ban-hammer',
  },
  {
    id: 'gift-menu',
    kind: 'overlay',
    setupPath: '/setup/gift-menu',
    nameKey: 'cloud.widgets.giftMenu.name',
    taglineKey: 'cloud.widgets.giftMenu.tagline',
    Icon: GiftMenuIcon,
    platforms: ['twitch', 'kick'],
    categories: ['alerts', 'goals'],
    after: 'first-chatter',
  },
  {
    id: 'hype-meter',
    kind: 'overlay',
    setupPath: '/setup/hype-meter',
    nameKey: 'cloud.widgets.hypeMeter.name',
    taglineKey: 'cloud.widgets.hypeMeter.tagline',
    Icon: HypeMeterIcon,
    platforms: ['twitch', 'kick'],
    categories: ['alerts', 'goals'],
    after: 'gift-menu',
  },
  {
    id: 'tug-of-war',
    kind: 'overlay',
    setupPath: '/setup/tug-of-war',
    nameKey: 'cloud.widgets.tugOfWar.name',
    taglineKey: 'cloud.widgets.tugOfWar.tagline',
    Icon: TugOfWarIcon,
    platforms: ['twitch', 'kick'],
    categories: ['interactive', 'chat'],
    after: 'hype-meter',
  },
  {
    id: 'parachute-jump',
    kind: 'overlay',
    setupPath: '/setup/parachute-jump',
    nameKey: 'cloud.widgets.parachuteJump.name',
    taglineKey: 'cloud.widgets.parachuteJump.tagline',
    Icon: ParachuteJumpIcon,
    platforms: ['twitch', 'kick'],
    categories: ['interactive', 'chat'],
    after: 'tug-of-war',
  },
  {
    id: 'support-goal',
    kind: 'overlay',
    setupPath: '/setup/support-goal',
    nameKey: 'cloud.widgets.supportGoal.name',
    taglineKey: 'cloud.widgets.supportGoal.tagline',
    Icon: SupportGoalIcon,
    platforms: ['twitch', 'kick'],
    categories: ['goals'],
    after: 'bits-goal',
  },
  {
    id: 'command-rotator',
    kind: 'overlay',
    setupPath: '/setup/command-rotator',
    nameKey: 'cloud.widgets.commandRotator.name',
    taglineKey: 'cloud.widgets.commandRotator.tagline',
    Icon: CommandRotatorIcon,
    platforms: ['twitch', 'kick'],
    categories: ['scene', 'chat'],
    after: 'socials',
  },
  {
    id: 'snowfall',
    kind: 'overlay',
    setupPath: '/setup/snowfall',
    nameKey: 'cloud.widgets.snowfall.name',
    taglineKey: 'cloud.widgets.snowfall.tagline',
    Icon: SnowfallIcon,
    platforms: ['twitch', 'kick'],
    categories: ['scene'],
    after: 'weather',
  },
  {
    id: 'pomodoro',
    kind: 'tool',
    setupPath: '/setup/pomodoro',
    nameKey: 'cloud.widgets.pomodoro.name',
    taglineKey: 'cloud.widgets.pomodoro.tagline',
    Icon: PomodoroIcon,
    platforms: ['twitch', 'kick'],
    categories: ['goals', 'scene'],
    after: 'subathon',
  },
  {
    id: 'goal-list',
    kind: 'tool',
    setupPath: '/setup/goal-list',
    nameKey: 'cloud.widgets.goalList.name',
    taglineKey: 'cloud.widgets.goalList.tagline',
    Icon: GoalListIcon,
    platforms: ['twitch', 'kick'],
    categories: ['goals'],
    after: 'pomodoro',
  },
  {
    id: 'clip-replay',
    kind: 'tool',
    setupPath: '/setup/clip-replay',
    nameKey: 'cloud.widgets.clipReplay.name',
    taglineKey: 'cloud.widgets.clipReplay.tagline',
    Icon: ClipReplayIcon,
    platforms: ['twitch', 'kick'],
    categories: ['interactive', 'scene', 'irl'],
    after: 'obs-bridge',
  },
];

/** A widget in the site's lists: one of this edition, or one that opens in the cloud version. */
export type ListedWidget = WidgetEntry | CloudWidget;

/** Whether the widget's setup page is in the cloud version, and not on this site. */
export const isCloudWidget = (widget: ListedWidget): widget is CloudWidget => 'after' in widget;

/** Every widget the site lists: the registry's, with the cloud version's in their places. */
export const LISTED_WIDGETS: readonly ListedWidget[] = CLOUD_WIDGETS.reduce<ListedWidget[]>(
  (list, widget) => {
    list.splice(list.findIndex(({ id }) => id === widget.after) + 1, 0, widget);
    return list;
  },
  [...WIDGETS],
);
export const LISTED_OVERLAYS = LISTED_WIDGETS.filter((widget) => widget.kind === 'overlay');
export const LISTED_TOOLS = LISTED_WIDGETS.filter((widget) => widget.kind === 'tool');

/** A guide that opens in the cloud version, listed with this edition's own. */
export interface CloudGuide {
  /** Its English path in the cloud version. */
  path: string;
  titleKey: TranslationKey;
  summaryKey: TranslationKey;
  /** The widgets it covers, as icons on its card. */
  widgets: readonly WidgetId[];
}

export const CLOUD_GUIDES: readonly CloudGuide[] = [
  {
    path: '/guides/multistream-tools',
    titleKey: 'cloud.guides.multistream.title',
    summaryKey: 'cloud.guides.multistream.summary',
    widgets: ['chat-box', 'stream-alerts', 'event-list', 'poll'],
  },
  {
    path: '/guides/tiktok-live-overlays',
    titleKey: 'cloud.guides.tiktok.title',
    summaryKey: 'cloud.guides.tiktok.summary',
    widgets: ['chat-box', 'stream-alerts', 'event-list', 'queue'],
  },
];

/** A guide in the site's lists: one of this edition, or one that opens in the cloud version. */
export type ListedGuide = GuideEntry | CloudGuide;

export const LISTED_GUIDES: readonly ListedGuide[] = [...GUIDES, ...CLOUD_GUIDES];

/** Whether the guide's page is on this site, and not in the cloud version. */
export const isOwnGuide = (guide: ListedGuide): guide is GuideEntry => 'id' in guide;

/** English paths of the pages the cloud version has: every page here, and its own. */
const CLOUD_PATHS: ReadonlySet<string> = new Set([
  ...LISTED_WIDGETS.map((widget) => widget.setupPath),
  ...LISTED_GUIDES.map((guide) => guide.path),
  ...Object.values(CONTENT_PATHS),
]);

/**
 * Where the page at `pathname` is in the cloud version, in the same language. `samePage` is false
 * for the home page and for an address the cloud version doesn't have, which both lead to its home.
 */
export function cloudPage(pathname: string): { href: string; samePage: boolean } {
  const path = stripLocale(pathname).replace(/\/$/, '');
  const samePage = CLOUD_PATHS.has(path);
  return { href: siteUrl(samePage ? path : '/', getPathLocale(pathname)), samePage };
}

import type { JSX } from 'react';
import { EDITION, editionTitle } from '#/lib/edition';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '#/lib/i18n/locales';
import { getLocaleLinks, SITE_URL, siteUrl } from '#/lib/i18n/seo';

type MetaTag = JSX.IntrinsicElements['meta'];

export const SITE_NAME = 'Senchabot Extensions';
/** This app's own name: og:site_name, and the title of pages that don't set one (overlays). */
export const APP_NAME = `${SITE_NAME} ${EDITION}`;
/** The X account the site footer links to. */
export const X_HANDLE = '@senchabot';

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;
// Google cuts Japanese snippets near 120 characters, so Japanese descriptions run shorter.
export const JA_DESCRIPTION_MAX = 120;

/** `<title>` and meta description, in the page's language. */
export interface PageMeta {
  title: string;
  description: string;
}

/** A page's meta in every language, side by side so a change to one is easy to mirror. */
export type LocalizedMeta = Record<Locale, PageMeta>;

export const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
  es: 'es_ES',
  fr: 'fr_FR',
  ja: 'ja_JP',
  pt: 'pt_BR',
  tr: 'tr_TR',
};

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

// The images are in English on both versions of a page; only their alt text is translated.
export const OG_IMAGES = {
  'now-playing': {
    path: '/og/now-playing.png',
    alt: {
      en: 'Now Playing, a song overlay with the cover art, title and artist of the music you’re playing',
      de: 'Aktueller Song, ein Song-Overlay mit Cover, Titel und Künstler der Musik, die du gerade hörst',
      tr: "Şimdi Çalıyor, dinlediğin müziğin kapak görselini, adını ve sanatçısını gösteren şarkı overlay'i",
      es: 'Sonando Ahora, un overlay con la portada, el título y el artista de la música que estás escuchando',
      fr: "En écoute, un overlay avec la pochette, le titre et l'artiste de la musique que tu écoutes",
      ja: '再生中の曲: 今聴いている音楽のジャケット画像、曲名、アーティストを表示するオーバーレイ',
      pt: 'Tocando Agora, um overlay com a capa, o título e o artista da música que você está ouvindo',
    },
  },
  'emote-combo': {
    path: '/og/emote-combo.png',
    alt: {
      en: 'Emote Combo, a combo counter overlay for emotes in Twitch and Kick chat',
      de: 'Emote-Combo, ein Combo-Zähler-Overlay für Emotes im Twitch- und Kick-Chat',
      tr: "Emote Kombosu, Twitch ve Kick sohbetindeki emote'lar için kombo sayacı overlay'i",
      es: 'Combo de Emotes, un overlay contador de combos de emotes del chat de Twitch y Kick',
      fr: "Combo d'emotes, un overlay qui compte les combos d'emotes du chat Twitch et Kick",
      ja: 'エモートコンボ: TwitchとKickのチャットのエモートを数えるコンボカウンターオーバーレイ',
      pt: 'Combo de Emotes, um overlay que conta combos de emotes no chat da Twitch e da Kick',
    },
  },
  featured: {
    path: '/og/featured.png',
    alt: {
      en: 'Featured Message, a chat highlight and Q&A overlay for Twitch and Kick',
      de: 'Hervorgehobene Nachricht, ein Overlay für Chat-Highlights und Fragerunden auf Twitch und Kick',
      tr: "Öne Çıkan Mesaj, Twitch ve Kick sohbeti için mesaj ve soru-cevap overlay'i",
      es: 'Mensaje Destacado, un overlay de mensajes del chat y preguntas para Twitch y Kick',
      fr: 'Message mis en avant, un overlay de messages du chat et de questions pour Twitch et Kick',
      ja: '注目メッセージ: TwitchとKickのチャットのメッセージと質問を表示するオーバーレイ',
      pt: 'Mensagem em Destaque, um overlay de mensagens do chat e perguntas para Twitch e Kick',
    },
  },
  'bits-goal': {
    path: '/og/bits-goal.png',
    alt: {
      en: 'Bits & Kicks Goal, a goal bar overlay that Twitch Bits and Kick Kicks fill',
      de: 'Bits- und Kicks-Ziel, ein Zielbalken-Overlay, das Twitch-Bits und Kick-Kicks füllen',
      tr: "Bits & Kicks Hedefi, Twitch Bits'leri ve Kick Kicks'leriyle dolan hedef barı overlay'i",
      es: 'Meta de Bits y Kicks, un overlay de barra de meta que llenan los Bits de Twitch y los Kicks de Kick',
      fr: "Objectif de Bits et Kicks, une barre d'objectif que remplissent les Bits de Twitch et les Kicks de Kick",
      ja: 'Bits・Kicks目標: TwitchのBitsとKickのKicksで埋まる目標バーのオーバーレイ',
      pt: 'Meta de Bits e Kicks, um overlay de barra de meta que os Bits da Twitch e os Kicks da Kick enchem',
    },
  },
  home: {
    path: '/og/home.png',
    alt: {
      en: 'Senchabot Extensions, free Twitch and Kick overlays for OBS',
      de: 'Senchabot Extensions, kostenlose Twitch- und Kick-Overlays für OBS',
      tr: "Senchabot Extensions, OBS için ücretsiz Twitch ve Kick overlay'leri",
      es: 'Senchabot Extensions, overlays gratis de Twitch y Kick para OBS',
      fr: 'Senchabot Extensions, des overlays Twitch et Kick gratuits pour OBS',
      ja: 'Senchabot Extensions: OBS用の無料Twitch・Kickオーバーレイ',
      pt: 'Senchabot Extensions, overlays grátis da Twitch e da Kick para o OBS',
    },
  },
  'chat-box': {
    path: '/og/chat-box.png',
    alt: {
      en: 'Chat Box, a Twitch and Kick chat overlay',
      de: 'Chat-Box, ein Chat-Overlay für Twitch und Kick',
      tr: "Sohbet Kutusu, Twitch ve Kick sohbet overlay'i",
      es: 'Caja de Chat, un overlay de chat para Twitch y Kick',
      fr: 'Boîte de chat, un overlay de chat Twitch et Kick',
      ja: 'チャットボックス: TwitchとKickのチャットオーバーレイ',
      pt: 'Caixa de Chat, um overlay de chat da Twitch e da Kick',
    },
  },
  'emote-wall': {
    path: '/og/emote-wall.png',
    alt: {
      en: 'Emote Wall, an emote overlay for Twitch and Kick',
      de: 'Emote-Wand, ein Emote-Overlay für Twitch und Kick',
      tr: "Emote Duvarı, Twitch ve Kick için emote overlay'i",
      es: 'Muro de Emotes, un overlay de emotes para Twitch y Kick',
      fr: "Mur d'emotes, un overlay d'emotes pour Twitch et Kick",
      ja: 'エモートウォール: TwitchとKick向けのエモートオーバーレイ',
      pt: 'Mural de Emotes, um overlay de emotes para Twitch e Kick',
    },
  },
  'sub-sprout': {
    path: '/og/sub-sprout.png',
    alt: {
      en: 'Sub Sprout, a plant overlay that grows with subs',
      de: 'Sub Sprout, ein Pflanzen-Overlay, das mit Subs wächst',
      tr: "Sub Sprout, aboneliklerle büyüyen bitki overlay'i",
      es: 'Sub Sprout, un overlay de planta que crece con las subs',
      fr: 'Sub Sprout, un overlay de plante qui pousse avec les subs',
      ja: 'Sub Sprout: サブスクで育つ植物のオーバーレイ',
      pt: 'Sub Sprout, um overlay de planta que cresce com os subs',
    },
  },
  subathon: {
    path: '/og/subathon.png',
    alt: {
      en: 'Subathon Timer, a countdown overlay that subs add time to',
      de: 'Subathon Timer, ein Countdown-Overlay, dem Subs Zeit hinzufügen',
      tr: "Subathon Timer, aboneliklerle süresi uzayan geri sayım overlay'i",
      es: 'Subathon Timer, un overlay de cuenta regresiva al que las subs le suman tiempo',
      fr: 'Subathon Timer, un overlay de compte à rebours auquel les subs ajoutent du temps',
      ja: 'Subathon Timer: サブスクで時間が増えるカウントダウンオーバーレイ',
      pt: 'Subathon Timer, um overlay de contagem regressiva que ganha tempo com os subs',
    },
  },
  goal: {
    path: '/og/goal.png',
    alt: {
      en: 'Sub Goal, a goal bar overlay that subs and gifted subs fill',
      de: 'Sub-Ziel, ein Zielbalken-Overlay, das Subs und Gift-Subs füllen',
      tr: "Abone Hedefi, abonelik ve hediye aboneliklerle dolan hedef barı overlay'i",
      es: 'Meta de Subs, un overlay de barra de meta que llenan las subs y las subs regaladas',
      fr: "Objectif de subs, une barre d'objectif que remplissent les subs et subs offerts",
      ja: 'サブスク目標: サブスクとギフトサブで埋まる目標バーのオーバーレイ',
      pt: 'Meta de Subs, um overlay de barra de meta que subs e subs de presente enchem',
    },
  },
  'follower-goal': {
    path: '/og/follower-goal.png',
    alt: {
      en: 'Follower Goal, a goal bar overlay that new follows fill in real time',
      de: 'Follower-Ziel, ein Zielbalken-Overlay, das neue Follower in Echtzeit füllen',
      tr: "Takipçi Hedefi, yeni takipçilerle gerçek zamanlı dolan hedef barı overlay'i",
      es: 'Meta de Seguidores, un overlay de barra de meta que llenan nuevos seguidores en tiempo real',
      fr: "Objectif de followers, une barre d'objectif que remplissent les nouveaux followers en temps réel",
      ja: 'フォロワー目標: 新しいフォローでリアルタイムに埋まる目標バーのオーバーレイ',
      pt: 'Meta de Seguidores, um overlay de barra de meta que novos seguidores enchem em tempo real',
    },
  },
  frames: {
    path: '/og/frames.png',
    alt: {
      en: 'Stream Frames, frame overlays with presets for your camera, chat and screen',
      de: 'Stream-Rahmen, Rahmen-Overlays mit Presets für Kamera, Chat und Bildschirm',
      tr: "Yayın Çerçeveleri, kamera, sohbet ve ekran için preset'li çerçeve overlay'leri",
      es: 'Marcos de Stream, overlays de marco con presets para tu cámara, tu chat y tu pantalla',
      fr: 'Cadres de stream, des cadres avec presets pour ta caméra, ton chat et ton écran',
      ja: '配信フレーム: カメラ、チャット、画面用のプリセット付きフレームオーバーレイ',
      pt: 'Molduras de Live, overlays de moldura com presets para sua câmera, chat e tela',
    },
  },
  'irl-hud': {
    path: '/og/irl-hud.png',
    alt: {
      en: 'IRL HUD Overlay, a cash counter and mini-map that subs, cheers and raids fill',
      de: 'IRL-HUD-Overlay mit Geldzähler und Minikarte, das Subs, Cheers und Raids füllen',
      tr: "IRL HUD Overlay, abonelik, cheer ve raid'lerle dolan para sayacı ve mini harita",
      es: 'Overlay HUD IRL, un contador de dinero y minimapa que llenan subs, cheers y raids',
      fr: "Overlay HUD IRL, un compteur d'argent et une mini-carte que remplissent subs, cheers et raids",
      ja: 'IRL HUDオーバーレイ: サブスク、Cheer、レイドで増える所持金カウンターとミニマップ',
      pt: 'Overlay HUD IRL, um contador de dinheiro e minimapa que subs, cheers e raids enchem',
    },
  },
  counter: {
    path: '/og/counter.png',
    alt: {
      en: 'Counter, a win and loss counter overlay that mods change from chat',
      de: 'Zähler, ein Overlay für Siege und Niederlagen, das Mods im Chat ändern',
      tr: "Sayaç, modların sohbetten değiştirdiği galibiyet sayacı overlay'i",
      es: 'Contador, un overlay de victorias y derrotas que los mods cambian desde el chat',
      fr: 'Compteur, un overlay de victoires et défaites que les modos changent en chat',
      ja: 'カウンター: モデレーターがチャットから変える勝敗カウンターのオーバーレイ',
      pt: 'Contador, um overlay de vitórias e derrotas que os mods mudam pelo chat',
    },
  },
  tasks: {
    path: '/og/tasks.png',
    alt: {
      en: 'Task List, a co-working task list overlay that chat fills with !task',
      de: 'Aufgabenliste, ein Co-Working-Overlay mit Aufgaben, die der Chat per !task einträgt',
      tr: "Görev Listesi, sohbetin !task ile doldurduğu co-working görev listesi overlay'i",
      es: 'Lista de Tareas, un overlay de tareas de coworking que el chat llena con !task',
      fr: 'Liste de tâches, un overlay de tâches de coworking que le chat remplit avec !task',
      ja: 'タスクリスト: チャットの !task でタスクを追加できる作業配信用オーバーレイ',
      pt: 'Lista de Tarefas, um overlay de tarefas de coworking que o chat preenche com !task',
    },
  },
  'lower-third': {
    path: '/og/lower-third.png',
    alt: {
      en: 'Lower Thirds, an animated name and topic bar overlay for streams',
      de: 'Bauchbinde, ein Overlay mit animierter Namens- und Themenleiste für Streams',
      tr: "Alt Bant, yayınlar için ad ve konu gösteren animasyonlu bant overlay'i",
      es: 'Rótulos, un overlay de barra animada con nombre y tema para streams',
      fr: 'Bandeau, un overlay de barre animée avec nom et sujet pour les streams',
      ja: 'テロップ: 配信用の、名前と話題を表示するアニメーション付きバーのオーバーレイ',
      pt: 'Tarjas, um overlay de barra animada com nome e assunto para lives',
    },
  },
  leaderboard: {
    path: '/og/leaderboard.png',
    alt: {
      en: 'Top Supporters, a leaderboard of top gifters and cheerers for Twitch and Kick',
      de: 'Top-Supporter, eine Rangliste der Top-Gifter und Top-Cheerer für Twitch und Kick',
      tr: "Destekçi Sıralaması, Twitch ve Kick'te en çok hediye ve cheer gönderenleri gösteren sıralama overlay'i",
      es: 'Ranking de Apoyos, un ranking de quienes más subs regalan y más cheers envían en Twitch y Kick',
      fr: 'Top soutiens, un classement de ceux qui offrent le plus de subs et de cheers sur Twitch et Kick',
      ja: 'トップサポーター: TwitchとKickでギフトやCheerを多く贈った人のランキング',
      pt: 'Top Apoiadores, um ranking de quem mais dá subs de presente e manda cheers na Twitch e na Kick',
    },
  },
  queue: {
    path: '/og/queue.png',
    alt: {
      en: 'Viewer Queue, a play-with-viewers queue for Twitch and Kick chat',
      de: 'Zuschauer-Warteschlange, eine Warteschlange zum Mitspielen für den Twitch- und Kick-Chat',
      tr: 'İzleyici Sırası, Twitch ve Kick sohbetindeki izleyicilerle oyun oynamak için sıra aracı',
      es: 'Fila de Espectadores, una fila para jugar con el chat de Twitch y Kick',
      fr: "File d'attente des viewers, une file pour jouer avec le chat Twitch et Kick",
      ja: '参加待ちリスト: TwitchとKickのチャットで視聴者と一緒に遊ぶための順番待ちツール',
      pt: 'Fila de Espectadores, uma fila para jogar com o chat da Twitch e da Kick',
    },
  },
  credits: {
    path: '/og/credits.png',
    alt: {
      en: 'End Credits, a movie-style credits overlay for Twitch and Kick streams',
      de: 'Abspann, ein Abspann-Overlay im Kino-Stil für Twitch- und Kick-Streams',
      tr: "Kapanış Jeneriği, Twitch ve Kick yayınları için film tarzı jenerik overlay'i",
      es: 'Créditos Finales, un overlay de créditos de película para streams de Twitch y Kick',
      fr: 'Générique de fin, un générique façon film pour les streams Twitch et Kick',
      ja: 'エンドロール: TwitchとKickの配信向けの、映画のようなエンドロールのオーバーレイ',
      pt: 'Créditos Finais, um overlay de créditos estilo filme para lives na Twitch e na Kick',
    },
  },
  'event-list': {
    path: '/og/event-list.png',
    alt: {
      en: 'Event List, a recent events overlay for Twitch and Kick subs, gifts, cheers and raids',
      de: 'Event-Liste, ein Overlay mit den letzten Subs, Gifts, Cheers und Raids von Twitch und Kick',
      tr: "Etkinlik Listesi, Twitch ve Kick'teki abonelik, hediye, cheer ve raid'ler için son etkinlikler overlay'i",
      es: 'Lista de Eventos, un overlay de eventos recientes con subs, regalos, cheers y raids de Twitch y Kick',
      fr: "Liste d'événements, un overlay des derniers subs, cadeaux, cheers et raids de Twitch et Kick",
      ja: 'イベントリスト: TwitchとKickのサブスク、ギフト、Cheer、レイドを並べる最近のイベントのオーバーレイ',
      pt: 'Lista de Eventos, um overlay de eventos recentes com subs, presentes, cheers e raids da Twitch e da Kick',
    },
  },
  weather: {
    path: '/og/weather.png',
    alt: {
      en: 'Weather, a live weather overlay with the temperature, an icon and a forecast',
      de: 'Wetter, ein Live-Wetter-Overlay mit Temperatur, Symbol und Vorhersage',
      tr: "Hava Durumu, sıcaklık, simge ve tahmin gösteren canlı hava durumu overlay'i",
      es: 'Clima, un overlay de clima en vivo con la temperatura, un ícono y el pronóstico',
      fr: 'Météo, un overlay météo en direct avec la température, une icône et les prévisions',
      ja: '天気: 気温、アイコン、予報を表示するリアルタイムの天気オーバーレイ',
      pt: 'Clima, um overlay de clima ao vivo com a temperatura, um ícone e a previsão',
    },
  },
  countdown: {
    path: '/og/countdown.png',
    alt: {
      en: 'Stream Countdown, a starting soon, break and ending countdown overlay',
      de: 'Stream-Countdown, ein Countdown-Overlay für Start, Pause und Stream-Ende',
      tr: "Yayın Geri Sayımı, başlangıç, mola ve bitiş için geri sayım overlay'i",
      es: 'Cuenta Regresiva, un overlay de cuenta regresiva para el inicio, la pausa y el cierre',
      fr: 'Compte à rebours de stream, pour tes scènes de début, de pause et de fin',
      ja: '配信カウントダウン: 開始前、休憩、終了用のカウントダウンオーバーレイ',
      pt: 'Contagem Regressiva, um overlay de contagem para início, pausa e encerramento',
    },
  },
  poll: {
    path: '/og/poll.png',
    alt: {
      en: 'Chat Poll, a poll overlay that Twitch and Kick chat vote in',
      de: 'Chat-Umfrage, ein Umfrage-Overlay, in dem der Twitch- und Kick-Chat abstimmt',
      tr: "Sohbet Anketi, Twitch ve Kick sohbetinin oy verdiği anket overlay'i",
      es: 'Encuesta de Chat, un overlay de encuesta en el que vota el chat de Twitch y Kick',
      fr: 'Sondage du chat, un overlay de sondage où votent les chats Twitch et Kick',
      ja: 'チャット投票: TwitchとKickのチャットで投票できるオーバーレイ',
      pt: 'Enquete do Chat, um overlay de enquete em que o chat da Twitch e da Kick vota',
    },
  },
  'stream-alerts': {
    path: '/og/stream-alerts.png',
    alt: {
      en: 'Stream Alerts, animated sub, gift, cheer and raid alerts for Twitch and Kick',
      de: 'Stream-Alerts, animierte Sub-, Gift-, Cheer- und Raid-Alerts für Twitch und Kick',
      tr: "Yayın Uyarıları, Twitch ve Kick'te abonelik, hediye, cheer ve raid için animasyonlu uyarı overlay'i",
      es: 'Alertas de Stream, alertas animadas de subs, regalos, cheers y raids para Twitch y Kick',
      fr: 'Alertes de stream, des alertes animées de sub, cadeau, cheer et raid pour Twitch et Kick',
      ja: '配信アラート: TwitchとKickのサブスク、ギフト、Cheer、レイドのアニメーションアラート',
      pt: 'Alertas de Live, alertas animados de sub, presente, Bits e raid para Twitch e Kick',
    },
  },
  raffle: {
    path: '/og/raffle.png',
    alt: {
      en: 'Raffle, a chat giveaway picker for Twitch and Kick',
      de: 'Verlosung, ein Tool für Chat-Giveaways auf Twitch und Kick',
      tr: 'Çekiliş, Twitch ve Kick için sohbet çekilişi aracı',
      es: 'Sorteo, una herramienta para sortear entre el chat de Twitch y Kick',
      fr: 'Tirage au sort, un outil de giveaway dans le chat pour Twitch et Kick',
      ja: '抽選: TwitchとKick向けのチャット抽選ツール',
      pt: 'Sorteio, uma ferramenta de sorteio no chat para Twitch e Kick',
    },
  },
  'obs-bridge': {
    path: '/og/obs-bridge.png',
    alt: {
      en: 'OBS Bridge, switch OBS scenes from chat',
      de: 'OBS Bridge, OBS-Szenen aus dem Chat wechseln',
      tr: 'OBS Bridge, sohbetten OBS sahnesi değiştirme aracı',
      es: 'OBS Bridge, cambia escenas de OBS desde el chat',
      fr: 'OBS Bridge, change de scène OBS depuis le chat',
      ja: 'OBS Bridge: チャットからOBSのシーンを切り替え',
      pt: 'OBS Bridge, troque as cenas do OBS pelo chat',
    },
  },
  guides: {
    path: '/og/guides.png',
    alt: {
      en: 'Senchabot Extensions guides for OBS overlays',
      de: 'Anleitungen von Senchabot Extensions für OBS-Overlays',
      tr: "OBS overlay'leri için Senchabot Extensions rehberleri",
      es: 'Guías de Senchabot Extensions para overlays de OBS',
      fr: 'Guides Senchabot Extensions pour les overlays OBS',
      ja: 'OBSオーバーレイのためのSenchabot Extensionsガイド',
      pt: 'Guias do Senchabot Extensions para overlays no OBS',
    },
  },
  socials: {
    path: '/og/socials.png',
    alt: {
      en: 'Socials, a social media rotation widget for Twitch and Kick',
      de: 'Socials, ein Widget für Twitch und Kick, das deine Social-Media-Profile durchwechselt',
      tr: 'Sosyal Medya, Twitch ve Kick için sosyal medya hesaplarını sırayla gösteren widget',
      es: 'Redes Sociales, un widget que rota tus redes sociales para Twitch y Kick',
      fr: 'Réseaux sociaux, un widget qui fait défiler tes réseaux pour Twitch et Kick',
      ja: 'SNSリンク: TwitchとKick向けのSNSローテーションウィジェット',
      pt: 'Redes Sociais, um widget de rodízio de redes sociais para Twitch e Kick',
    },
  },
  'spin-wheel': {
    path: '/og/spin-wheel.png',
    alt: {
      en: 'Spin Wheel, a decision wheel tool that spins your typed options',
      de: 'Glücksrad, ein Entscheidungs-Tool, das deine getippten Optionen dreht',
      tr: 'Çark, yazdığın seçenekleri çeviren karar aracı',
      es: 'Ruleta, una herramienta que gira las opciones que escribes',
      fr: 'Roue, un outil qui fait tourner les options que tu tapes',
      ja: 'ルーレット：入力した選択肢を回す抽選ツール',
      pt: 'Roleta, uma ferramenta que gira as opções que você digita',
    },
  },
} as const satisfies Record<string, { path: string; alt: Record<Locale, string> }>;

export type OgImage = keyof typeof OG_IMAGES;

export const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1';
export const ROBOTS_NOINDEX = 'noindex, follow';

/** Absolute URL of a site path, in English unless a locale is given. */
export const pageUrl = siteUrl;
export const ogImageUrl = (image: OgImage) => `${SITE_URL}${OG_IMAGES[image].path}`;

/** Tags every page shares; the root route sets them once. Pages replace og:locale with theirs. */
export const SITE_META: MetaTag[] = [
  { property: 'og:site_name', content: APP_NAME },
  { property: 'og:locale', content: OG_LOCALES[DEFAULT_LOCALE] },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:site', content: X_HANDLE },
];

export interface PageHeadOptions {
  /** English site path; omit it for a page without a URL of its own, like the 404. */
  path?: string;
  /** The page's language: picks the localized URL, og:locale and image alt. */
  locale: Locale;
  meta: PageMeta;
  image: OgImage;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: readonly Record<string, unknown>[];
}

/**
 * Title, description, robots, Open Graph, Twitter and JSON-LD tags plus canonical and hreflang
 * links for one page. TanStack keeps the deepest route's tag per name/property, so these replace
 * the root route's fallbacks instead of adding a second copy. That also means one
 * og:locale:alternate per page, which is all two languages need.
 *
 * The canonical and hreflang links are the cloud version's: a copy of this app hosted somewhere
 * else shouldn't compete with it in search. The title names the edition instead of just the brand.
 */
export function getPageHead({
  path,
  locale,
  meta,
  image,
  ogType = 'website',
  noindex = false,
  jsonLd = [],
}: PageHeadOptions) {
  const imageUrl = ogImageUrl(image);
  const alt = OG_IMAGES[image].alt[locale];
  const title = editionTitle(meta.title);
  const tags: MetaTag[] = [
    { title },
    { name: 'description', content: meta.description },
    { name: 'robots', content: noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX },
    { property: 'og:type', content: ogType },
    { property: 'og:title', content: title },
    { property: 'og:description', content: meta.description },
    ...(path === undefined ? [] : [{ property: 'og:url', content: pageUrl(path, locale) }]),
    { property: 'og:locale', content: OG_LOCALES[locale] },
    ...LOCALES.filter((other) => other !== locale).map((other) => ({
      property: 'og:locale:alternate',
      content: OG_LOCALES[other],
    })),
    { property: 'og:image', content: imageUrl },
    { property: 'og:image:width', content: String(OG_IMAGE_SIZE.width) },
    { property: 'og:image:height', content: String(OG_IMAGE_SIZE.height) },
    { property: 'og:image:alt', content: alt },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: meta.description },
    { name: 'twitter:image', content: imageUrl },
    { name: 'twitter:image:alt', content: alt },
    // TanStack renders `script:ld+json` entries as JSON-LD scripts; React's meta type doesn't know
    // the key, so it goes in through a cast.
    ...jsonLd.map((data) => ({ 'script:ld+json': data }) as unknown as MetaTag),
  ];
  return { meta: tags, links: path === undefined || noindex ? [] : getLocaleLinks(path, locale) };
}

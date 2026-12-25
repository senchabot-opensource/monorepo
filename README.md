# Senchabot Community Edition

**Senchabot Community Edition is the open-source community version of
[Senchabot](https://senchabot.com/).** This repository holds a **Twitch** chat bot, a **Discord**
bot, a web dashboard for both, and a set of OBS browser source overlays for **Twitch** and
**Kick**, under the GPL-3.0 license. You read, change and host it yourself.

> [!IMPORTANT]
> **This is the Community Edition, not the cloud version of Senchabot.** The Senchabot team hosts
> the cloud version. There is nothing to install, and it has more bots, widgets and tools.
>
> - Want Senchabot in your channel or server? Use the cloud version:
>   **[senchabot.com](https://senchabot.com/)**. It has a free plan.
> - Want an overlay or a tool in OBS? Use the cloud version:
>   **[extensions.senchabot.com](https://extensions.senchabot.com/)**. It's free.

## Community Edition or cloud version?

| | Community Edition (this repository) | Cloud version |
| --- | --- | --- |
| **What it is** | Open-source code you host yourself | Senchabot, hosted by the Senchabot team |
| **Where** | [github.com/senchabot-opensource/monorepo](https://github.com/senchabot-opensource/monorepo) | [senchabot.com](https://senchabot.com/) and [extensions.senchabot.com](https://extensions.senchabot.com/) |
| **Who it's for** | Developers who want to read, change or run the code | Streamers and communities who just want to use it |
| **Price** | Free, GPL-3.0 | The bot has a free plan, the overlays are free |
| **Bots** | [Twitch](#twitch-bot) and [Discord](#discord-bot) | [Twitch](https://senchabot.com/twitch-bot), [Kick](https://senchabot.com/kick-bot), [Discord](https://senchabot.com/discord-bot), YouTube and [Telegram](https://senchabot.com/telegram-bot), with TikTok LIVE in beta |
| **Live announcements in Discord** | For Twitch | For Twitch, Kick, YouTube and TikTok |
| **All your chats in one window** | No | [Stream Manager](https://senchabot.com/stream-manager) |
| **A scene you and your mods change live** | No | [Dynamic Overlay](https://senchabot.com/dynamic-overlay) |
| **Overlays and tools** | The code, in [`apps/extensions`](./apps/extensions) | [All of them](#free-stream-overlays-and-tools), ready to use |
| **Overlays read chat from** | Twitch and Kick, and YouTube in Chat Box | The same, and TikTok LIVE |

## What's in this repository

| App | What it is | Built with |
| --- | --- | --- |
| [`apps/extensions`](./apps/extensions) | Senchabot Extensions Community Edition: stream overlays and tools as browser sources, for Twitch and Kick | TanStack Start, Vite, React, Tailwind |
| [`apps/web`](./apps/web) | Dashboard for the bots, commands and streamer tools | Next.js, Prisma, PostgreSQL |
| [`apps/twitch-bot`](./apps/twitch-bot) | Twitch chat bot | Go |
| [`apps/discord-bot`](./apps/discord-bot) | Discord bot | Go |
| [`apps/command-server`](./apps/command-server) | gRPC server the bots ask for command data | Go |

## Free stream overlays and tools

Every widget is a browser source URL you paste into OBS Studio, Streamlabs Desktop, XSplit, vMix,
PRISM Live Studio, Twitch Studio or anything else that supports browser sources. You configure it
in the browser, copy its URL, and it runs on **Twitch and Kick** alike.

The links open each one in the cloud version,
[extensions.senchabot.com](https://extensions.senchabot.com/), where there is nothing to host. The
Community Edition's code is in [`apps/extensions`](./apps/extensions).

### Overlays

| Overlay | What it does |
| --- | --- |
| [Sub Sprout](https://extensions.senchabot.com/setup/sub-growing-plant) | A plant that grows with every sub, resub and gift sub, and starts over at full growth |
| [Chat Box](https://extensions.senchabot.com/setup/chat-widget) | Twitch and Kick chat merged into one on-screen feed, with 7TV, BTTV and FFZ emotes and platform badges |
| [Emote Wall](https://extensions.senchabot.com/setup/emote-wall) | Emote-only messages float across the screen, in Calm, Chaos or Bounce motion |
| [Stream Alerts](https://extensions.senchabot.com/setup/stream-alerts) | Animated alerts with sound for subs, gift subs, Bits, Kicks and raids |
| [Ban Hammer](https://extensions.senchabot.com/setup/ban-hammer) | When a mod or a bot bans or times someone out, a hammer comes down on their name on stream |
| [First-Chatter Welcome](https://extensions.senchabot.com/setup/first-chatter) | A welcome with the name and first message of each viewer who chats for the first time in a stream |
| [Sub Goal](https://extensions.senchabot.com/setup/sub-goal) | A goal bar every sub and gift sub fills, with a trophy when the target lands |
| [Follower Goal](https://extensions.senchabot.com/setup/follower-goal) | A goal bar every new follow fills, with a trophy when the target lands. Follows come through a channel connected in Senchabot |
| [Support Goal](https://extensions.senchabot.com/setup/support-goal) | One goal bar that subs, gift subs, Bits and Kicks fill together; you set what counts and how much |
| [Gift Menu](https://extensions.senchabot.com/setup/gift-menu) | Your menu of what gift subs get, lit up with the gifter's name as gifts come in, with an owed list mods tick off with `!menu` |
| [Hype Meter](https://extensions.senchabot.com/setup/hype-meter) | Subs, gift subs, cheers and raids fill a bar that levels up while the hype lasts |
| [Stream Frames](https://extensions.senchabot.com/setup/stream-frames) | Webcam, chat and screen frames drawn in the chosen preset's look, transparent in the middle |
| [Stream Countdown](https://extensions.senchabot.com/setup/stream-countdown) | A countdown for the starting soon, break and ending scenes, set by length or by clock time |
| [IRL HUD](https://extensions.senchabot.com/setup/irl-hud) | A game-style HUD for IRL streams: subs, gift subs, Bits, Kicks and raids add cash, beside a clock and a mini-map |
| [Weather](https://extensions.senchabot.com/setup/weather) | Live weather for any place you pick: an icon, the temperature, wind, humidity and a forecast, as a card or a one-line pill, from MET Norway with no API key |
| [Snowfall](https://extensions.senchabot.com/setup/snowfall) | Snow that piles up, melts and turns to ice, with a Christmas tree; it needs no channel, and with one, stream events bring wind, snow and presents |
| [Socials](https://extensions.senchabot.com/setup/socials) | Your social media handles, shown one at a time with a slide animation |
| [Command Rotator](https://extensions.senchabot.com/setup/command-rotator) | Your chat commands, like `!discord`, shown one at a time with a few words on what each does |
| [Counter](https://extensions.senchabot.com/setup/counter) | Up to four counts on screen, like wins, losses or jump scares, that mods change from chat |
| [Event List](https://extensions.senchabot.com/setup/event-list) | The latest subs, gift subs, Bits, Kicks and raids from both chats in one list |
| [End Credits](https://extensions.senchabot.com/setup/end-credits) | Movie-style credits for everyone who subbed, cheered, raided and chatted, rolling as soon as their scene goes live |
| [Top Supporters](https://extensions.senchabot.com/setup/top-supporters) | A leaderboard of the top gifters or cheerers, or a label with the latest sub, gift, cheer or raid |
| [Lower Thirds](https://extensions.senchabot.com/setup/lower-thirds) | An animated name and topic bar in a corner, with lines that take turns; mods change it with `!lt` |
| [Task List](https://extensions.senchabot.com/setup/task-list) | A co-working task list viewers fill with `!task` and tick off with `!done` |
| [Featured Message](https://extensions.senchabot.com/setup/featured-message) | Mods put a viewer's last message on screen with `!feature @name`; viewers ask with `!q` and mods bring the questions up one at a time |
| [Emote Combo](https://extensions.senchabot.com/setup/emote-combo) | A big combo counter when Twitch and Kick chatters post the same emote, with the stream's best combo |
| [Tug-of-War](https://extensions.senchabot.com/setup/tug-of-war) | Two chats, the subs and everyone else, or two teams of viewers pull a rope against each other |
| [Parachute Jump](https://extensions.senchabot.com/setup/parachute-jump) | A chat game: viewers type `!jump` (or `!atla`) to drop in on a parachute and try to land on a moving platform |
| [Bits & Kicks Goal](https://extensions.senchabot.com/setup/bits-goal) | A goal bar that every Bits cheer and Kicks gift fills, with its own `!bitsgoal` command and count |
| [Now Playing](https://extensions.senchabot.com/setup/now-playing) | The song you're listening to, with its cover art, from Last.fm (Spotify and most music players connect to it) |

### Tools

| Tool | What it does |
| --- | --- |
| [Chat Poll](https://extensions.senchabot.com/setup/chat-poll) | Chat votes by typing a number; live bars, a timer and the winner at the end |
| [Viewer Queue](https://extensions.senchabot.com/setup/viewer-queue) | Viewers line up with `!join` in either chat, and you and your mods call the next ones up with `!next` |
| [Raffle Picker](https://extensions.senchabot.com/setup/raffle) | Viewers enter with a keyword; the drawn winner lands on a confetti overlay |
| [Spin Wheel](https://extensions.senchabot.com/setup/spin-wheel) | Chat spins the wheel with `!spin`, behind one shared cooldown shown on screen |
| [Subathon Timer](https://extensions.senchabot.com/setup/subathon-timer) | Subs, gift subs, Bits and Kicks add time, shown as a health bar, a clock or a ring |
| [Pomodoro Timer](https://extensions.senchabot.com/setup/pomodoro) | Focus rounds and breaks that take turns by themselves for study and co-working streams; mods pause and skip with `!pomo` |
| [Goal List](https://extensions.senchabot.com/setup/goal-list) | A checklist of sub, Bits, Kicks and follower goals, like 1,000 followers to go outside, that mods tick off with `!goals done` |
| [OBS Bridge](https://extensions.senchabot.com/setup/obs-bridge) | Chat commands switch scenes and control recording over local OBS WebSocket |
| [Clip Replay](https://extensions.senchabot.com/setup/clip-replay) | Your Twitch and Kick clips on a loop: chat votes for the next one out of three, or one plays at random |

[Game presets](https://extensions.senchabot.com/presets) restyle the widgets together,
[guides](https://extensions.senchabot.com/guides) cover the setup in OBS, a
[multistream setup](https://extensions.senchabot.com/guides/multistream-tools) and
[TikTok LIVE on your overlays](https://extensions.senchabot.com/guides/tiktok-live-overlays), and the
[changelog](https://extensions.senchabot.com/changelog) lists what changed.

## Twitch bot

- **Custom chat commands** with placeholders like `{user}`, `{channel}` and `{date}`
- **Aliases** that map a shortcut onto an existing command
- **Timers** that repeat a command on an interval, up to three per channel
- **Shoutouts and clips** on demand, with a custom shoutout format
- **Cooldowns** per user, and broadcaster-only or moderator-allowed command management

In the cloud version: the [Twitch bot](https://senchabot.com/twitch-bot), the
[Kick bot](https://senchabot.com/kick-bot), commands that stay in sync across platforms, a coin
economy, and replies in seven languages.

## Discord bot

- **Twitch livestream announcements** with custom templates, per-streamer overrides and category filters
- **Discord Scheduled Events** created automatically when a tracked streamer goes live
- **Custom slash commands** per guild, deployed as real Discord Application Commands
- **Moderation** — bulk delete recent messages by content or author pattern
- **Privacy controls** — viewers opt in or out of message content tracking

In the cloud version: the [Discord bot](https://senchabot.com/discord-bot) also announces Kick,
YouTube and TikTok streams.

## Web dashboard

Manage Discord servers and Twitch channels from one account: create and edit commands and command
variables, configure livestream tracking and announcement channels, share a public command list at
`/commands/<channel>`, and open the streamer tools (chat raffle, sub badge generator, Sub Sprout).

It reads bot data from a backend API that you point it to; see [its README](./apps/web/README.md).
The cloud version's dashboard is at [senchabot.com/dashboard](https://senchabot.com/dashboard).

## Running it locally

**Prerequisites:** Git · Go 1.25+ (see [`go.mod`](./go.mod)) · Node.js 20.19+ · Docker and Docker
Compose · a PostgreSQL database (Compose brings one)

Everything at once, from the repository root:

```sh
docker-compose up -d   # PostgreSQL, pgAdmin, the web app and both bots
```

Copy each app's `env.example` to `.env` and fill it in first. To run one app on its own:

```sh
# Twitch or Discord bot, from apps/twitch-bot or apps/discord-bot
go run ./cmd/main

# Dashboard, from apps/web
npm install && npm run dev            # http://localhost:3000

# Overlays and tools, from apps/extensions
npm install && npm run build && npm run preview
```

Each app's README covers its own environment variables and commands.

## Repository layout

```
apps/
  extensions/     overlays and tools (browser sources)
  web/            dashboard
  twitch-bot/     Twitch chat bot
  discord-bot/    Discord bot
  command-server/ gRPC command server
command/          bot command handlers
config/           environment configuration
db/               PostgreSQL data access
grpc/             gRPC service for bot commands
helper/           shared helpers
model/            data models
platform/         the platform names the apps share
twitchapi/        Twitch API client
```

## Documentation

- [Extensions](./apps/extensions/README.md) — every widget's options, browser source sizes, chat commands
- [Web dashboard](./apps/web/README.md) — pages, API routes and streamer tools
- [Twitch bot](./apps/twitch-bot/README.md) — chat command reference
- [Discord bot](./apps/discord-bot/README.md) — slash command reference

## Questions

**What is Senchabot Community Edition?**
The open-source community version of Senchabot: the code of a Twitch bot, a Discord bot, a web
dashboard, and stream overlays and tools, under the GPL-3.0 license, for you to host yourself.

**Is this the same as senchabot.com?**
No. [senchabot.com](https://senchabot.com/) and
[extensions.senchabot.com](https://extensions.senchabot.com/) are the cloud version, which the
Senchabot team hosts and which has more platforms, widgets and tools than this repository.

**Do I have to host anything to use Senchabot?**
No. Add the bot at [senchabot.com/invite](https://senchabot.com/invite), or copy an overlay's URL at
[extensions.senchabot.com](https://extensions.senchabot.com/). Host the Community Edition only if you
want to run or change the code yourself.

**Does Senchabot work on Kick, YouTube and TikTok?**
Yes, in the cloud version, at [senchabot.com](https://senchabot.com/). The bots in this repository are
for Twitch and Discord, and its overlays read Twitch and Kick chat.

**Where do I report a problem?**
For the code here, [open an issue](https://github.com/senchabot-opensource/monorepo/issues/new/choose).
For the cloud version, use the [contact page](https://senchabot.com/dashboard/contact) (sign-in
required) or the [Discord server](https://discord.com/invite/qUxwcjRzND).

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) for the branch and
commit conventions, and the [Code of Conduct](./CODE_OF_CONDUCT.md).

## License

[GNU General Public License v3.0](./LICENSE)

Senchabot Community Edition is made by the Senchabot team and its contributors. Not affiliated with
Twitch, Kick or Discord.

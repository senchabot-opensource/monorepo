import type { ReactNode } from 'react';

export interface IconProps {
  className?: string;
}

function StrokeIcon({ className = 'size-5', children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function FillIcon({ className = 'size-5', children }: IconProps & { children: ReactNode }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  );
}

export function ChatBoxIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 4.5h14A1.5 1.5 0 0 1 20.5 6v9.5A1.5 1.5 0 0 1 19 17h-9l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 5 4.5Z" />
      <path d="M7.5 9h9M7.5 12.5h5.5" />
    </StrokeIcon>
  );
}

export function EmoteWallIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 14a4 4 0 0 0 7 0" />
      <path d="M9 9.75h.01M15 9.75h.01" strokeWidth={2.6} />
    </StrokeIcon>
  );
}

export function SubSproutIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 20.5V11" />
      <path d="M12 12c0-4 2.8-6.5 7-6.5 0 4.2-2.8 6.5-7 6.5Z" />
      <path d="M12 14.5c0-3.2-2.3-5.5-6-5.5 0 3.3 2.3 5.5 6 5.5Z" />
      <path d="M8 20.5h8" />
    </StrokeIcon>
  );
}

export function SubathonIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="13.5" r="7" />
      <path d="M10 3h4M12 3v3.5M18 7l1.5-1.5" />
      <path d="M12 13.5V10M12 13.5l2.5 1.5" />
    </StrokeIcon>
  );
}

export function IrlHudIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5 15.5 16 12 14l-3.5 2Z" />
    </StrokeIcon>
  );
}

export function WeatherIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M9 2.8v1.4M2.8 9h1.4M4.6 4.6l1 1M13.4 4.6l-1 1" />
      <path d="M6.2 10.6A3.2 3.2 0 1 1 12 7.9" />
      <path d="M8 19h9.5a3.5 3.5 0 0 0 .2-7 5 5 0 0 0-9.6 1.4A2.8 2.8 0 0 0 8 19Z" />
    </StrokeIcon>
  );
}

export function CountdownIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M7 3.5h10M7 20.5h10" />
      <path d="M8 3.5v3.2c0 1.7 4 3.6 4 5.3 0 1.7-4 3.6-4 5.3v3.2" />
      <path d="M16 3.5v3.2c0 1.7-4 3.6-4 5.3 0 1.7 4 3.6 4 5.3v3.2" />
    </StrokeIcon>
  );
}

/** A screen with lines of names rolling up it. */
export function CreditsIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3.5" y="4" width="17" height="16" rx="1.5" />
      <path d="M9 8.5h6M7.5 12h9M9.5 15.5h5" />
    </StrokeIcon>
  );
}

/** Three people in a line. */
export function QueueIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="5.5" cy="9" r="2" />
      <circle cx="12" cy="9" r="2" />
      <circle cx="18.5" cy="9" r="2" />
      <path d="M2.5 17c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5M9 17c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5M15.5 17c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5" />
    </StrokeIcon>
  );
}

/** A podium: the winner's step in the middle, highest. */
export function LeaderboardIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M3.5 20.5v-6h5.5v6M9 20.5V9.5h6v11M15 20.5v-8h5.5v8M2.5 20.5h19" />
      <path d="m12 3.5.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3Z" />
    </StrokeIcon>
  );
}

/** A bar low on a screen, a name and a line on it. */
export function LowerThirdIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="2.5" y="4" width="19" height="16" rx="1.5" />
      <path d="M2.5 13.5h12v4.5h-12" />
      <path d="M5 15.2h7" />
    </StrokeIcon>
  );
}

/** A checklist: two ticked boxes and an open one. */
export function TasksIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m3.5 6.5 1.5 1.5 3-3M3.5 12.5l1.5 1.5 3-3" />
      <rect x="3.5" y="16.5" width="4" height="4" rx="1" />
      <path d="M11 7h9.5M11 13h9.5M11 18.5h9.5" />
    </StrokeIcon>
  );
}

/** A short list, each line led by a dot. */
export function EventListIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M9 6.5h11M9 12h11M9 17.5h11" />
      <circle cx="4.5" cy="6.5" r="1.2" />
      <circle cx="4.5" cy="12" r="1.2" />
      <circle cx="4.5" cy="17.5" r="1.2" />
    </StrokeIcon>
  );
}

/** A pair of eighth notes. */
export function NowPlayingIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M9 18V5.5l11-2V16" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </StrokeIcon>
  );
}

/** A grinning face with a spark beside it: the same emote, again and again. */
export function EmoteComboIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="10.5" cy="13" r="7" />
      <path d="M7.5 15a4 4 0 0 0 6 0M8.5 11h.01M12.5 11h.01" />
      <path d="M19 2.5v4M17 4.5h4" />
    </StrokeIcon>
  );
}

/** A chat bubble with a star in it: one message picked out. */
export function FeaturedIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 4.5h14A1.5 1.5 0 0 1 20.5 6v9a1.5 1.5 0 0 1-1.5 1.5h-8.5L6 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5Z" />
      <path d="m12 7.3.95 1.95 2.15.3-1.55 1.5.37 2.15L12 12.2l-1.92 1 .37-2.15-1.55-1.5 2.15-.3Z" />
    </StrokeIcon>
  );
}

/** A cut gem, like a Bits cheer. */
export function BitsGoalIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M7 4h10l4 5-9 11L3 9Z" />
      <path d="M3 9h18M9 4l3 5 3-5M12 9v11" />
    </StrokeIcon>
  );
}

/** Tally marks: four strokes and the one across them. */
export function CounterIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M6 5v14M10 5v14M14 5v14M18 5v14" />
      <path d="M3.5 16.5 20.5 7.5" />
    </StrokeIcon>
  );
}

export function GoalIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 21V3.5" />
      <path d="M5 4h12.5l-2.5 4 2.5 4H5" />
    </StrokeIcon>
  );
}

export function FramesIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3.5" y="5" width="17" height="14" rx="1.5" />
      <rect x="7" y="8.5" width="10" height="7" rx="0.5" />
      <path d="M3.5 8.5 7 8.5M17 15.5l3.5 0" />
    </StrokeIcon>
  );
}

export function PollIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3.5" y="4.5" width="17" height="4" rx="1.2" />
      <rect x="3.5" y="10" width="11" height="4" rx="1.2" />
      <rect x="3.5" y="15.5" width="14" height="4" rx="1.2" />
    </StrokeIcon>
  );
}

export function StreamAlertsIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z" />
      <path d="M10 21h4M12 3v2M3 6.5 4.8 8M21 6.5 19.2 8" />
    </StrokeIcon>
  );
}

export function RaffleIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3.5" y="8" width="17" height="4" rx="1" />
      <path d="M5.5 12v7.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V12M12 8v12.5" />
      <path d="M12 8C10.5 5 7 4.5 7 6.5 7 8 10 8 12 8Zm0 0c1.5-3 5-3.5 5-1.5C17 8 14 8 12 8Z" />
    </StrokeIcon>
  );
}

export function ObsBridgeIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M9 3.5v4M15 3.5v4" />
      <path d="M6.5 7.5h11v3.5a5.5 5.5 0 0 1-11 0V7.5Z" />
      <path d="M12 16.5v4" />
    </StrokeIcon>
  );
}

export function SocialsIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3zm0 2c-2.206 0-6.5 1.104-6.5 3.313V19h13v-2.687C18.5 14.104 14.206 13 12 13z" />
    </StrokeIcon>
  );
}

export function SpinWheelIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="13" r="8" />
      <circle cx="12" cy="13" r="1.6" />
      <path d="M12 5v6.4M4.5 9l5.6 3.2M4.5 17l5.6-3.2M19.5 9l-5.6 3.2M19.5 17l-5.6-3.2M12 1.5 10.2 4h3.6Z" />
    </StrokeIcon>
  );
}

export function BanHammerIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m13 6 4-4 5 5-4 4Z" />
      <path d="m15.5 8.5-10 10a1.5 1.5 0 0 0 2.1 2.1l10-10" />
    </StrokeIcon>
  );
}

export function FirstChatterIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M4 5.5h11A1.5 1.5 0 0 1 16.5 7v7a1.5 1.5 0 0 1-1.5 1.5H9l-4 3.5v-3.5H4A1.5 1.5 0 0 1 2.5 14V7A1.5 1.5 0 0 1 4 5.5Z" />
      <path d="m19.5 2 .9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z" />
    </StrokeIcon>
  );
}

export function GiftMenuIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3.5" y="8" width="11" height="3" rx="0.8" />
      <path d="M4.8 11v7.5h8.4V11M9 8v10.5" />
      <path d="M9 8C8 6 5.8 5.7 5.8 7 5.8 8 7.8 8 9 8Zm0 0c1-2 3.2-2.3 3.2-1 0 1-2 1-3.2 1Z" />
      <path d="M17.5 9.5h3.5M17.5 13h3.5M17.5 16.5h3.5" />
    </StrokeIcon>
  );
}

export function HypeMeterIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="2.5" y="14" width="19" height="6" rx="2" />
      <path d="M5.5 17h7" />
      <path d="m13.5 2.5-4 6h3.5l-1.5 4 4.5-6H12.5Z" />
    </StrokeIcon>
  );
}

export function TugOfWarIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="4" cy="15.5" r="2" />
      <circle cx="20" cy="15.5" r="2" />
      <path d="M6 15.5h12" />
      <path d="M12 15.5V5l4.5 2.2L12 9.4" />
    </StrokeIcon>
  );
}

export function ParachuteJumpIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M3.5 11a8.5 8.5 0 0 1 17 0Z" />
      <path d="M3.5 11 10.5 16.5M20.5 11l-7 5.5M12 11v5" />
      <rect x="10" y="16.5" width="4" height="4.5" rx="1.2" />
    </StrokeIcon>
  );
}

export function SupportGoalIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 14S5.5 10.4 5.5 6.8A3.3 3.3 0 0 1 12 5.7a3.3 3.3 0 0 1 6.5 1.1C18.5 10.4 12 14 12 14Z" />
      <rect x="3.5" y="17" width="17" height="4" rx="2" />
      <path d="M7 19h6" />
    </StrokeIcon>
  );
}

export function CommandRotatorIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="2.5" y="7" width="19" height="10" rx="5" />
      <path d="M7.5 10v2.4M7.5 14.4v.01M11 12h6" />
      <path d="m10 4 2-1.5L14 4M10 20l2 1.5 2-1.5" />
    </StrokeIcon>
  );
}

export function SnowfallIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 2.8 8 8.6h2.2L6.6 14h10.8l-3.6-5.4H16Z" />
      <path d="M12 14v3" />
      <path d="M2.5 20.5c3-2.7 6-2.9 9.5-3.5 3.5.6 6.5.8 9.5 3.5" />
      <path d="M4 4.5v.01M20 4.5v.01M3.5 11v.01M20.5 11v.01" strokeWidth={2.4} />
    </StrokeIcon>
  );
}

export function GoalListIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m3.5 6 1.5 1.5 3-3" />
      <path d="M11 6h9.5" />
      <rect x="3.5" y="10.5" width="4" height="4" rx="1" />
      <path d="M11 12.5h5.5" />
      <path d="M15 21v-6.5" />
      <path d="M15 15h5.5l-1.25 1.75 1.25 1.75H15" />
    </StrokeIcon>
  );
}

export function PomodoroIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 6V3.5M9 6.5l3 1.8 3-1.8M12 10.5v3l2 1.5" />
    </StrokeIcon>
  );
}

export function ClipReplayIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" />
      <path d="M10.5 9.8v4.4l3.6-2.2z" />
    </StrokeIcon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m6 9 6 6 6-6" />
    </StrokeIcon>
  );
}

export function DiceIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <g fill="currentColor" stroke="none">
        <circle cx="8.5" cy="8.5" r="1.5" />
        <circle cx="15.5" cy="8.5" r="1.5" />
        <circle cx="12" cy="12" r="1.5" />
        <circle cx="8.5" cy="15.5" r="1.5" />
        <circle cx="15.5" cy="15.5" r="1.5" />
      </g>
    </StrokeIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </StrokeIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </StrokeIcon>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </StrokeIcon>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </StrokeIcon>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" />
    </StrokeIcon>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M20.4 15.4A8.5 8.5 0 0 1 8.6 3.6a8.5 8.5 0 1 0 11.8 11.8Z" />
    </StrokeIcon>
  );
}

export function GithubIcon(props: IconProps) {
  return (
    <FillIcon {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </FillIcon>
  );
}

export function XIcon(props: IconProps) {
  return (
    <FillIcon {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </FillIcon>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <FillIcon {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </FillIcon>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <FillIcon {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </FillIcon>
  );
}

export function DiscordIcon(props: IconProps) {
  return (
    <FillIcon {...props}>
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </FillIcon>
  );
}

export function RedditIcon(props: IconProps) {
  return (
    <FillIcon {...props}>
      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0m5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701M9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249m5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249m-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484 1.106 3.447 1.106.963 0 2.605-.264 3.447-1.106a.331.331 0 0 0 0-.463.33.33 0 0 0-.464 0c-.547.547-1.877.79-2.983.79s-2.436-.243-2.983-.79a.326.326 0 0 0-.233-.095" />
    </FillIcon>
  );
}

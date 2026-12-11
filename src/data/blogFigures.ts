/**
 * Words for the blog's interactive figures: timelines, terminal replays,
 * tables, glossaries, quoted tweets and the Omarchy theme picker. Split out
 * of content.ts so this data is only downloaded with a blog post, not with
 * the home page. Post bodies live in ./posts/<slug>.md.
 */

/* ----------------------------------------------------------------- *
 * 06b — Blog figures: the words inside the interactive `::name key`
 * embeds (see src/components/blog/Embed.tsx). Kept here so every line a
 * reader sees still lives in this file.
 *
 * ✏️  A post picks one by key, e.g. `::timeline omarchy`.
 * ----------------------------------------------------------------- */
export interface TimelineStop {
  /** As shown, e.g. '11:22 pm'. */
  time: string
  text: string
  /** fail = a failed attempt (hollow ring), win = the moment (ember). */
  kind?: 'fail' | 'win'
  /** Small mark under a fail ring, e.g. the attempt numbers '1–4'. */
  tag?: string
  /** Optional link; the readout's text becomes it (opens in a new tab). */
  href?: string
}

export interface TerminalRun {
  cmd: string
  out: string[]
}

export interface Comparison {
  /** Column headings, and the short forms used on phones. */
  columns: [string, string]
  short: [string, string]
  rows: { label: string; then: string; now: string; same?: boolean }[]
}

export interface GlossaryTerm {
  term: string
  meaning: string
}

/** One of Omarchy's themes, as the `::themes` picker applies it to code. */
export interface OmarchyTheme {
  key: string
  /** As Omarchy's manual names it. */
  name: string
  /** Background, a raised surface, hairlines, text, keywords, strings. */
  ink: string
  surface: string
  line: string
  fg: string
  accent: string
  soft: string
}

/**
 * ✏️ Themes the post's `::themes` picker offers: seven of the 23 that ship
 * with Omarchy (names from omarchy.org/manual/themes, checked 9 Dec 2026),
 * picked because each has a public upstream palette, which these colours
 * come from (Tokyo Night, Catppuccin Mocha, Everforest dark, Gruvbox dark,
 * Kanagawa Wave, Nord, Rosé Pine main).
 */
export const omarchyThemes: OmarchyTheme[] = [
  { key: 'tokyo-night', name: 'Tokyo Night', ink: '#1a1b26', surface: '#1f2335', line: '#292e42', fg: '#c0caf5', accent: '#bb9af7', soft: '#9ece6a' },
  { key: 'catppuccin', name: 'Catppuccin', ink: '#1e1e2e', surface: '#181825', line: '#313244', fg: '#cdd6f4', accent: '#cba6f7', soft: '#a6e3a1' },
  { key: 'everforest', name: 'Everforest', ink: '#2d353b', surface: '#343f44', line: '#475258', fg: '#d3c6aa', accent: '#e67e80', soft: '#a7c080' },
  { key: 'gruvbox', name: 'Gruvbox', ink: '#282828', surface: '#32302f', line: '#3c3836', fg: '#ebdbb2', accent: '#fb4934', soft: '#b8bb26' },
  { key: 'kanagawa', name: 'Kanagawa', ink: '#1f1f28', surface: '#2a2a37', line: '#363646', fg: '#dcd7ba', accent: '#957fb8', soft: '#98bb6c' },
  { key: 'nord', name: 'Nord', ink: '#2e3440', surface: '#3b4252', line: '#434c5e', fg: '#d8dee9', accent: '#81a1c1', soft: '#a3be8c' },
  { key: 'rose-pine', name: 'Rose Pine', ink: '#191724', surface: '#1f1d2e', line: '#26233a', fg: '#e0def4', accent: '#c4a7e7', soft: '#f6c177' },
]

export interface Tweet {
  name: string
  handle: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  /** Verbatim post text. */
  text: string
  url: string
  /** If the post's point is an image or video, a short description of it. */
  media?: string
  /** Small label above the card, e.g. 'a counterpoint'. */
  kicker?: string
  /** True when `text` is a verbatim extract of a longer post ("…" marks a cut). */
  excerpt?: boolean
  /** The post it quotes, shown inset, also verbatim. */
  quote?: { name: string; handle: string; text: string; media?: string }
}

export const blogFigures: {
  timelines: Record<string, TimelineStop[]>
  terminals: Record<string, TerminalRun[]>
  comparisons: Record<string, Comparison>
  glossaries: Record<string, GlossaryTerm[]>
} = {
  timelines: {
    omarchy: [
      { time: '9:30 pm', text: 'Decided to install Omarchy next to Windows.' },
      { time: '10:25 pm', text: 'Started downloading the ISO straight onto the pen drive. Mistake.' },
      { time: '10:55 pm', text: 'Rufus, DD mode.' },
      { time: '11:22 pm', text: '“The selected boot device failed.”', kind: 'fail', tag: '1–4' },
      { time: '11:55 pm', text: 'Rufus again, ISO mode. Failed.', kind: 'fail', tag: '5' },
      { time: '12:12 am', text: 'BIOS update, F.20 to F.52. Failed.', kind: 'fail', tag: '6' },
      { time: '12:35 am', text: 'Seventh failed attempt.', kind: 'fail', tag: '7' },
      { time: '12:50 am', text: 'Installer copied onto my own SSD.' },
      { time: '12:53 am', text: 'The Omarchy logo.' },
      { time: '1:02 am', text: '“No disk to install Omarchy on was found.”' },
      { time: '1:15 am', text: 'Patch one.' },
      { time: '1:18 am', text: 'RuntimeError. The second guard.' },
      { time: '1:24 am', text: 'Patch two.' },
      { time: '1:26 am', text: 'Installed in 21.65 seconds.', kind: 'win' },
      { time: '1:53 am', text: 'Boot menu fixed.' },
      { time: '2:18 am', text: 'Tweeted about it.', href: 'https://x.com/sakshammjn/status/2130404089351852215' },
      { time: '2:30 am', text: 'Sleep.' },
    ],
  },
  terminals: {
    'omarchy-grep': [
      {
        cmd: 'grep -rn "No disk to install" /usr /root /opt /etc 2>/dev/null',
        out: ['/usr/share/omarchy-iso/i18n/en.json:55:  "disk.none": "No disk to install Omarchy on was found.",'],
      },
      {
        cmd: 'grep -rn "disk.none" /usr /root /opt /etc 2>/dev/null | grep -v i18n',
        out: ['/root/configurator:1259:  [[ -n $available_disks ]] || abort "$(t disk.none)"'],
      },
    ],
  },
  comparisons: {
    'omarchy-2016': {
      columns: ['2016', 'My night in 2026'],
      short: ['2016', '2026'],
      rows: [
        { label: 'Getting the installer', then: "Burn a DVD, or borrow a friend's pen drive", now: "A pen drive my laptop wouldn't boot" },
        {
          label: 'No pen drive?',
          then: 'Wubi (Ubuntu installed from inside Windows, 2008 to 2013), or Grub4DOS to start an ISO from the hard disk',
          now: 'An 8 GB partition on my own SSD',
        },
        { label: 'Finding the problem', then: 'Read the error, grep the source', now: 'Read the error, grep the source', same: true },
        { label: 'Getting help', then: 'Arch Wiki, forums, IRC, and hours or days of waiting', now: 'Claude, in seconds, from phone photos' },
        {
          label: 'Installer safety checks',
          then: 'Hardly any. Arch was a manual install, and nothing stopped you.',
          now: 'Two checks I had to bypass',
        },
        { label: 'Biggest risk', then: 'Typing the wrong disk name', now: 'Pressing Enter on “Full disk install”' },
      ],
    },
  },
  glossaries: {
    omarchy: [
      { term: 'ISO', meaning: "a whole bootable disk in one file. You don't copy it. You write it." },
      { term: 'Rufus', meaning: 'a free Windows tool that writes an ISO to a pen drive, but formats the disk as well.' },
      { term: 'GPT', meaning: "the modern partition table, a disk's table of contents." },
      { term: 'UEFI', meaning: 'the modern firmware that starts the laptop from a FAT32 boot partition.' },
      {
        term: 'DD vs ISO mode',
        meaning: 'a byte-for-byte clone, or a normal FAT32 drive with the files copied on. Some firmware only likes one.',
      },
      { term: 'FAT32', meaning: 'no file over 4 GB, no name over 11 characters. Both bit me.' },
      { term: 'Secure Boot', meaning: 'only runs signed boot files. The installer needs it off.' },
      { term: 'Live system', meaning: 'runs from memory, so changes vanish on reboot.' },
      { term: 'Boot order', meaning: 'what the firmware starts first. Windows likes to be on top.' },
    ],
  },
}

/**
 * Posts quoted in blog posts, shown as quiet cards (no X embed script, no
 * tracking, nothing loaded from X). ✏️ Text is verbatim; each was checked
 * against the live post (api.fxtwitter.com, 9 Dec 2026) before it went in.
 * Picked by key: `::tweet <key>`.
 */
export const tweets: Record<string, Tweet> = {
  'dhh-parabolic': {
    name: 'DHH',
    handle: 'dhh',
    date: '2026-08-12',
    text: 'Linux adoption among programmers is about to go parabolic. Any missing app can be recreated easily. The open-source advantage with agents is unstoppable. Nobody is going to be waiting for Apple to sign their shit. Just keep a Mac Mini as a remote builder for iOS work. Done.',
    url: 'https://x.com/dhh/status/2087586011224084808',
    kicker: 'where dhh thinks this is going',
  },
  'omarchy-perfect-machine': {
    name: 'Omarchy',
    handle: 'omarchy',
    date: '2026-10-09',
    text: 'We can fix everything.\n\nWe can build the perfect machine.',
    url: 'https://x.com/omarchy/status/2108607963204403530',
    kicker: "omarchy's own pitch",
  },
  'alexfinn-codex': {
    name: 'Alex Finn',
    handle: 'AlexFinn',
    date: '2026-08-24',
    text: "Over the weekend I installed Omarchy on my old gaming computer …\n\nAsk your agent how to flash a thumb drive so you can install it.\n\nCodex basically did the entire setup and installation for me\n\nThe learning curve is really small. As long as you have an agent up and ask it questions any time you're confused, it should be able to help you out.",
    url: 'https://x.com/AlexFinn/status/2091938648610816478',
    kicker: 'the other way to do it',
    excerpt: true,
  },
  'dhh-tiling': {
    name: 'DHH',
    handle: 'dhh',
    date: '2025-12-13',
    text: 'It took me a minute getting used to a tiling window manager, but going back even just for a quick spell is absolutely murder. Manually move windows around with a mouse now seem so savage. Losing windows underneath others a comedy.',
    url: 'https://x.com/dhh/status/1999785171999236109',
  },
  'ironclad-v4': {
    name: 'IroncladDev',
    handle: 'IroncladDev',
    date: '2026-08-12',
    text: "It's been really cool to see the development of Omarchy, but unfortunately, I will not be updating to v4\n\nOmarchy allowed me to take the leap of faith from MacOS to Linux and point me in the right direction\n\nBut now I've come to the point where I just need a terminal, a browser, and working USB accessories/ports. I don't need all the AI/Agentic additions to it.\n\nI've also taken a liking to declarative dependency managers like Nix\n\nIf I find time, I'll switch to NixOS\n\nFor now, I'll be stripping down my fixed version of Omarchy to the bare minimum without bitching about what distro I use\n\nI'm on x86_64-Linux and I'm happy",
    url: 'https://x.com/IroncladDev/status/2087610691087724962',
    kicker: 'a counterpoint',
    quote: {
      name: 'DHH',
      handle: 'dhh',
      text: 'New high score for a full Quattro install with encryption. The next frontier is breaking the 30s mark. EVERYTHING IS POSSIBLE!',
      media: 'with a photo',
    },
  },
  'dhh-bash': {
    name: 'DHH',
    handle: 'dhh',
    date: '2026-09-07',
    text: "I love this compilation so much. Because both sides hold true! If you let AI write all your bash, you won't learn bash, if you didn't already know it. And if you haven't updated your priors about AI since mid 2025, you're ngmi. Let new facts lead to new opinions!",
    url: 'https://x.com/dhh/status/2096894250243735589',
    kicker: 'both sides, as dhh puts it',
    quote: {
      name: 'Andrew Hart',
      handle: 'AndrewHart',
      text: 'a good reminder that just because someone states their opinion with intense conviction, does not make it fact. they can come back a year later and state the absolute opposite view with the same conviction.',
      media: 'with a video',
    },
  },
}


/**
 * Single source of truth for all portfolio content.
 *
 * ✏️  Everything a visitor reads lives here — edit this file to update the site.
 *     Placeholders in [brackets] are meant to be replaced with your real details.
 */

export interface TimelineCard {
  id: string
  title: string
  subtitle?: string
  period?: string
  description: string
  tags?: string[]
  /** Optional outbound link (e.g. a demo video), shown beneath the tags. */
  link?: { label: string; href: string }
  /** ISO start instant — when set, renders a live "time on the job" ticker. */
  since?: string
}

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  stack: string[]
  /** Optional secondary link (live demo, problem statement…) with its own label. */
  link?: { label: string; href: string }
  repo?: string
  featured?: boolean
}

export interface Achievement {
  id: string
  title: string
  detail: string
  year?: string
  /** Set true to span the full grid width — reserve for the headline win. */
  featured?: boolean
}

export interface BlogPost {
  id: string
  /** URL slug — the post reads at /blogs/<slug>. */
  slug: string
  title: string
  blurb: string
  /** Short topic label, shown small + uppercase on the right. */
  category: string
  /** Human date, e.g. 'Feb 2026'. */
  date: string
  /** Rough reading-time estimate in minutes. */
  readMins: number
  /** The post body as Markdown — the native reader renders it (headings,
   *  bold/italic, `code`, [links](url), lists, > quotes, ``` fences, ---). */
  body: string
  /** Where the row links. Internal posts point at /blogs/<slug>. */
  href: string
  /** Set true for posts hosted elsewhere — renders an ↗ on hover. */
  external?: boolean
  /** Optional share card for this post: a 1200×630 PNG in public/, as a
   *  root path (e.g. '/og/<slug>.png'). The build puts it in the post's
   *  og:image / twitter:image; without it, shares use /og-image.png. */
  ogImage?: string
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

/* ----------------------------------------------------------------- *
 * Personal / hero
 * ----------------------------------------------------------------- */
export const profile = {
  // The wordmark rendered in the hero ({ saksham }) and the footer.
  name: 'saksham',
  // Drives the live "your time · my time" line in the contact band.
  timeZone: 'Asia/Kolkata',
  location: 'India',
  utcLabel: 'UTC+5:30',
}

/**
 * Hellos in the languages Saksham speaks. The loading splash cycles these,
 * and the "Hello, नमस्ते, Bonjour, Привет" post replays them. `lang` is a
 * BCP 47 code so screen readers pronounce each word in its own language.
 */
export const greetings = [
  { word: 'Hello', lang: 'en', language: 'English' },
  { word: 'नमस्ते', lang: 'hi', language: 'Hindi' },
  { word: 'Bonjour', lang: 'fr', language: 'French' },
  { word: 'Привет', lang: 'ru', language: 'Russian' },
]

/* ----------------------------------------------------------------- *
 * About — the short human intro that opens the page.
 * ----------------------------------------------------------------- */
export const about = {
  // Left meta column — the hats I wear (job-title roles only). Edit freely.
  roles: ['Software Engineer', 'Web Developer'],
  body: "I'm Saksham, a software engineer who likes building things and learning by building them. I pick up new tools and frameworks quickly, and I enjoy working through unfamiliar problems until they make sense. Most of all, I care about writing clean, dependable code — simple where it can be, careful where it matters — and seeing it through to something that actually ships.",
}

/**
 * Skills for the two hero marquee strips that flank the name — the top band
 * scrolls one way, the bottom band the other.
 */
export const marqueeTop: string[] = [
  '.NET',
  'C#',
  'Azure',
  'Python',
  'MySQL',
  'C++',
  'REST APIs',
]
export const marqueeBottom: string[] = [
  'Security',
  'AI / ML',
  'React',
  'Node.js',
  'TypeScript',
  'MongoDB',
  'IoT',
]

/* ----------------------------------------------------------------- *
 * 01 — Education
 * ----------------------------------------------------------------- */
export const education: TimelineCard[] = [
  {
    id: 'btech',
    title: 'B.Tech — Computer Science & Engineering',
    subtitle: 'G H Patel College of Engineering & Technology',
    period: '2022 – 2026',
    description:
      'Four years of convincing machines to talk to each other — from tiny embedded chips all the way up to the cloud. Specialised in IoT, and never skipped the fun: internships, side projects, and the occasional all-nighter.',
    tags: ['IoT Specialisation', 'Data Structures', 'Networks', 'Cloud Computing'],
  },
]

export const educationHighlight = {
  metric: '9.49',
  metricLabel: 'CGPA / 10',
  caption: 'Four years. No dips.',
}

/* ----------------------------------------------------------------- *
 * 02 — Global exposure
 * ----------------------------------------------------------------- */
export const global: TimelineCard[] = [
  {
    id: 'russia',
    title: 'International Exchange Programme — Russia',
    subtitle: 'Ural Federal University',
    period: 'July - August 2025',
    description:
      'A summer living and working in Yekaterinburg, on a team of students from five countries — most of us without a shared first language. I learned conversational Russian from scratch in two months because I had to, and discovered that communication is mostly listening. What stuck wasn’t technical: more perspectives, fewer assumptions, and real comfort working with people who see problems differently.',
    tags: ['Cross-cultural Teamwork', 'Russian Language', 'Communication', 'Adaptability'],
  },
]

/* ----------------------------------------------------------------- *
 * 03 — Professional experience
 * ----------------------------------------------------------------- */
export const experience: TimelineCard[] = [
  {
    id: 'rkit',
    title: 'Software Developer',
    subtitle: 'RKIT Software · India',
    period: 'Jan 2026 – Present',
    // Live counter starts at midnight IST, 1 Jan 2026.
    since: '2026-01-01T00:00:00+05:30',
    description:
      'Building and maintaining backend services and REST APIs in C# and .NET Core on a product serving 100,000+ users. Most days revolve around JSON parsing, data validation and dependable data access — clean architecture over clever shortcuts.',
    tags: ['C#', '.NET Core', 'MySQL', 'Entity Framework', 'Redis', 'Azure', 'Git'],
  },
  {
    id: 'urfu',
    title: 'Summer Intern',
    subtitle: 'Ural Federal University · Russia',
    period: 'July – August 2025',
    description:
      'Fully funded and on-site in Yekaterinburg, Russia, built an interactive platform analysing the economics of nuclear-isotope applications, tuning data pipelines and queries to cut retrieval time ~30% and turning raw datasets into dashboards an international team could actually decide from. Along the way, placed top 5 of 20+ international teams at HackAtom, Rosatom’s hackathon.',
    tags: ['Python', 'React', 'Flask', 'REST APIs', 'Pandas', 'Data Viz'],
    link: {
      label: 'Watch demo',
      href: 'https://drive.google.com/file/d/1ND8HhoHLw6vnPH_TCnXP4tx2AJ3UHaBa/view?usp=sharing',
    },
  }
]

/* ----------------------------------------------------------------- *
 * Open source — GSoC 2026 + JSON Schema contributions
 * ----------------------------------------------------------------- */
export const gsoc = {
  program: 'Google Summer of Code 2026',
  org: 'JSON Schema',
  // The live JSON Schema Studio tool — linked from the org label.
  studioUrl: 'https://studio.ioflux.org/',
  project: 'Enhanced Interaction & Navigation in JSON Schema Studio',
  mentors: '@AgniveshChaubey · @jagpreetrahi',
  proposalUrl: 'https://drive.google.com/file/d/1V6Hbb4hsRdU7dzHvGe85jQxfVsWCbqcm/view?usp=sharing',
  blurb:
    'I was looking for a space where I could take true ownership, tackle self-driven challenges, and genuinely look forward to opening my laptop. Open source gave me that.',
}

export interface OssContribution {
  id: string
  /** What the fix did, in a few words. */
  title: string
  /** Which repo the work landed in; keys map to `ossRepos` below. */
  repo: 'studio' | 'website'
  /** Issue number that reported it (optional). */
  issue?: number
  /** PR number that fixed it (optional). */
  pr?: number
  /** Set true once the PR is merged — shows a small "merged" mark. */
  merged?: boolean
}

// Base repo URLs used to build the issue/PR links below.
export const ossRepos: Record<OssContribution['repo'], string> = {
  studio: 'https://github.com/ioflux-org/studio-json-schema',
  website: 'https://github.com/json-schema-org/website',
}

// ✏️  Flip `merged` to true as each PR lands. (Only #195 is merged so far.)
export const ossContributions: OssContribution[] = [
  {
    id: 'search-symbols',
    title: 'Stopped symbol-only search queries from matching every node',
    repo: 'studio',
    issue: 194,
    pr: 195,
    merged: true,
  },
  {
    id: 'yaml-highlight',
    title: 'Enabled node-click highlighting in the YAML editor',
    repo: 'studio',
    issue: 167,
    pr: 175,
    merged: false,
  },
  {
    id: 'empty-editor',
    title: 'Cleared the stale graph when the editor is emptied',
    repo: 'studio',
    issue: 180,
    pr: 188,
    merged: false,
  },
  {
    id: 'search-stale',
    title: 'Kept search results in sync as the schema changes',
    repo: 'studio',
    issue: 244,
    pr: 249,
    merged: false,
  },
  {
    id: 'ui-theming',
    title: 'Fixed popup scrolling, fullscreen theming and edge colours',
    repo: 'studio',
    issue: 124,
    pr: 129,
    merged: false,
  },
  {
    id: 'feedback-error',
    title: 'Cleared a stuck error message when the feedback form closes',
    repo: 'website',
    issue: 2342,
    pr: 2348,
    merged: false,
  },
]

/* ----------------------------------------------------------------- *
 * 04 — Projects
 * ----------------------------------------------------------------- */
export const projects: Project[] = [
  {
    id: 'aspire',
    name: 'Aspire',
    tagline: 'An ML tool that turns raw datasets into live predictions',
    description:
      'Built in 36 hours at HackAtom — the international hackathon run by Rosatom, Russia’s nuclear energy body — where our team placed top 5 out of 20+ teams. The brief: make the economics of non-energy nuclear applications, isotopes in medicine, agriculture and industry, understandable to anyone through an interactive app. Aspire answered with a trained ML model behind a responsive interface, turning verified datasets into live, explorable predictions.',
    stack: ['TypeScript', 'React', 'Python', 'scikit-learn', 'PostgreSQL', 'Data Viz'],
    repo: 'https://github.com/sakshammjn/hackatom',
    link: {
      label: 'Problem Statement',
      href: 'https://drive.google.com/file/d/1lP9X4s35K238J1tk0bJ_6I5RpLaZhmIw/view?usp=sharing',
    },
    featured: true,
  },
  {
    id: 'phishing',
    name: 'Phishing Website Detection',
    tagline: 'Machine learning that spots malicious URLs',
    description:
      'A machine-learning system that classifies websites as legitimate or phishing by engineering features from URL structure, domain signals and page content. Brings my security mindset and ML together into a single, practical defence.',
    stack: ['Python', 'scikit-learn', 'Feature Engineering', 'ML'],
    repo: 'https://github.com/sakshammjn/phishing-website-ml-backend',
  },
  {
    id: 'learnova',
    name: 'Learnova',
    tagline: 'A modern learning platform',
    description:
      'An ed-tech platform built to make structured learning feel effortless — course delivery, progress tracking and a clean, focused interface for learners. This is the build that carried our team to the top 10 of 2,100 at the Odoo Hackathon.',
    stack: ['React', 'Node.js', 'MongoDB', 'REST'],
    repo: 'https://github.com/sakshammjn/ai-generated-quiz',
  },
  {
    id: 'wimpys-list',
    name: "Wimpy's List",
    tagline: 'A cartoonish to-do list for your browser',
    description:
      'A Chrome extension that makes the daily to-do a little less of a chore — a hand-drawn, cartoonish task list that lives in the browser popup, with a satisfying sound on every add and delete. Tasks persist locally, so the list is right where you left it.',
    stack: ['Manifest V3', 'Chrome Storage API', 'Web Audio API', 'Vanilla JS', 'CSS'],
    repo: 'https://github.com/sakshammjn/wimpys-list-chrome-extension',
  },
]

/* ----------------------------------------------------------------- *
 * 05 — Achievements
 * ----------------------------------------------------------------- */
export const achievements: Achievement[] = [
  {
    id: 'hackathons',
    title: 'Hackathons — Top 5 & Top 10',
    detail:
      'Top 5 of 20+ international teams at HackAtom, Rosatom’s hackathon in Russia, and top 10 of 2,100 teams at the Odoo Hackathon, SVNIT Surat.',
  },
  {
    id: 'codefest',
    title: 'IEEE CodeFest — Winner',
    detail: 'Won CodeFest, IEEE’s competitive coding event, against the whole college.',
  },
  {
    id: 'nptel',
    title: 'NPTEL — Course Topper',
    detail: 'Topped NPTEL certification courses in both Cloud Computing and DSA.',
  },
  {
    id: 'talks',
    title: 'Speaker — 50+ Students',
    detail:
      'Delivered hackathon guidance talks to 50+ students — helping them go from confused to confident.',
  },
]

/* ----------------------------------------------------------------- *
 * 06 — Blog / essays  (rendered on the /blogs page)
 *
 * ✏️  Add posts here as they're published — while this list is empty the
 *     /blogs page shows an "in the works" note instead of placeholder rows.
 *     Set `external: true` for anything hosted off-site (Medium, Substack…).
 *     Example shape:
 *     {
 *       id: 'gsoc-story',
 *       title: 'Six bugs, one merged PR — getting into JSON Schema',
 *       blurb: 'How contributing to a tool I actually use became a GSoC proposal.',
 *       category: 'Open Source',
 *       date: 'Jul 2026',
 *       readMins: 7,
 *       href: 'https://…',
 *       external: true,
 *     },
 * ----------------------------------------------------------------- */
export const blogPosts: BlogPost[] = [
  {
    id: 'omarchy-dual-boot',
    slug: 'omarchy-dual-boot',
    title: 'Installed in 21.65 Seconds',
    blurb:
      "How I dual-booted Omarchy without a working pen drive, and what AI did (and didn't) do for me.",
    category: 'AI',
    date: 'Dec 2026',
    readMins: 16,
    href: '/blogs/omarchy-dual-boot',
    ogImage: '/og/omarchy-dual-boot.png',
    // ✏️ "::" lines are figures (blog/Embed.tsx); their words, and the quoted
    //    tweets, live in blogFigures / tweets further down this file.
    body: `At 9:30 on a Tuesday night, I decided to install Linux next to Windows on my laptop. At 1:26 AM, the installer told me it had finished in 21.65 seconds.

The install took twenty-one seconds. Getting there took four hours, seven failed attempts to boot, a BIOS update, a pen drive my laptop refused to see, and two lines inside the installer that I was very clearly not supposed to change.

This post is about that night: Omarchy, an HP laptop with opinions, and Claude as a second pair of eyes at 1 AM. And about a question that bugged me the next morning: if I'd tried this ten years ago, without AI, could I have done it at all?

None of the problems were Omarchy's fault. That's just what happens when you start building and breaking things.

::timeline omarchy

## Why Omarchy, why now

If you're on tech Twitter right now, you've seen Omarchy: an opinionated setup of Arch Linux by DHH, the creator of Ruby on Rails. A tiling desktop called Hyprland, a keyboard-first workflow and good-looking themes, all configured for you.

::themes

I've followed DHH for a while, mostly for his takes on AI, so the hype reached me fast. But three things actually pulled me in:

1. It's open source, and since version 4, "Quattro", AI agents ship as part of the desktop ([It's FOSS](https://itsfoss.com/news/omarchy-ai-agent-focus/)). If something's missing, I can ask one to build it.
2. The small things are built in. On macOS, I paid for little menu-bar apps, like one to keep the laptop awake. Here, that toggle, Wi-Fi controls and even a speed test are one shortcut away.
3. I build and break software for a living, but I'd never properly lived in Linux, the operating system most of the world's servers run.

::tweet dhh-parabolic

And Omarchy 4 added dual boot ([release notes](https://github.com/omacom/omarchy/releases/tag/v4.0.0)): the installer can now use free space next to Windows instead of taking a whole disk. I didn't want to switch operating systems. I wanted a playground next to the one I have.

## The plan: 60 GB and a cheap pen drive

The plan was three steps: shrink Windows, write the Omarchy installer to a pen drive, then boot from it and choose "Free space install".

::tweet omarchy-perfect-machine

My laptop is an HP Pavilion 14: 11th-gen Intel i5, 16 GB of RAM, 512 GB SSD. Omarchy is for testing, so I shrank C: by 60 GB in Disk Management and left the space empty.

Then the pen drive: an 8 GB iBall one I had lying around. I started downloading the 6 GB ISO straight onto it. Mistake number one, and it was wrong twice.

First, Chrome stopped the download, saying the disk was full. It wasn't. The pen drive was FAT32, which can't hold a single file over 4 GB.

Second, even a finished download wouldn't have booted. An ISO is a whole bootable disk packed into one file, and a laptop starting up doesn't open files. It looks for a disk laid out in a very specific way. So the ISO has to be written to the pen drive, not copied onto it.

> An ISO on a pen drive is just a big file. An ISO written to a pen drive is a disk.

That's what Rufus does. I downloaded the ISO to my laptop instead, opened Rufus, chose GPT (not ChatGPT over Claude) and UEFI, and clicked Start. It asked one more question: ISO Image mode or DD Image mode? Remember that question. It comes back.

## "The selected boot device failed"

Claude suggested DD mode, the usual advice for Arch-based ISOs. Sixteen minutes later, Rufus said READY.

I restarted and tapped F9 for HP's boot menu. Windows started. My BIOS had a "POST Hotkey Delay" of 0 seconds, so there was no time to press anything. I took Windows' own route instead, Settings → System → Recovery → Advanced startup → Use a device, and got this:

::screen on screen | The selected boot device failed. Press <Enter> to Continue.

That little blue box became the theme of my night. Here's every way I tried to get past it:

1. F9 with a zero-second window. Straight into Windows.
2. Use a device → USB. The selected boot device failed.
3. A different USB port. Same box.
4. HP's "Boot From EFI File" menu. The pen drive wasn't even listed, only my own SSD.
5. Rewrote the pen drive in ISO mode. Failed.
6. Updated the BIOS. Failed.
7. Moved USB to the top of the boot order. The laptop shrugged and started Windows.

Secure Boot was off, and the ISO was the full 6 GB. I checked.

Attempt 5 fixed a mistake: some HP firmware can't read a DD-written stick, and ISO mode makes a plain FAT32 drive instead. When I asked why we'd used DD at all, Claude owned it. Attempt 6 was the scary one. My BIOS was five years old, and old firmware is a common cause of this error. Halfway through the update, the laptop went black and started restarting. Over and over. I sat very still, regretting everything. It came back fine. The pen drive? Still not detected.

The honest diagnosis: Windows could read my cheap pen drive perfectly, but the firmware refused to boot from it, however we wrote it. A better pen drive would probably have fixed everything. It was 12:35 AM, and I didn't have one.

> The laptop wasn't broken. The pen drive wasn't broken. They just didn't like each other.

## Too lazy to buy a pen drive

The sensible move was to buy a ₹400 pen drive the next day and go to sleep. I wanted Omarchy tonight.

One detail from attempt 4 stuck with me: the firmware couldn't see the pen drive, but it saw my SSD just fine. So what if the installer lived on the SSD? It's an old trick, all done from Windows:

1. In Disk Management, I made an 8 GB partition out of the 60 GB of free space.
2. I formatted it as FAT32 and named it \`OMARCHY_202\`, like the pen drive (Rufus had cut \`OMARCHY_202612\` to FAT32's 11-character limit). The installer finds its files by that name, so they had to match.
3. I copied everything from the pen drive onto it, about 6 GB.
4. I unplugged the pen drive and restarted into HP's boot menu.

A new entry was waiting: EFI Hard Drive. I picked it, and instead of a blue error box, I got the Omarchy logo and "Press Return to Start Install".

I may have said something out loud. Then I pressed Space to see what it did, which starts a "just try it" session instead, and had to restart and catch the boot menu all over again. It was that kind of night.

## Read the error message

The installer asked for my username, password and timezone. Then it said this:

\`\`\`text
No disk to install Omarchy on was found.
You can retry later by running: ./.automated_script.sh
\`\`\`

A 512 GB SSD with 52 GB of free space, and no disk.

I've written a whole post about moments like this: [Read the Error Message](/blogs/read-the-error-message). So instead of guessing, I listed the disks:

\`\`\`text
nvme0n1      476.9G  disk
├─nvme0n1p1    260M  part
├─nvme0n1p2     16M  part
├─nvme0n1p3  415.5G  part
├─nvme0n1p4      8G  part  /run/archiso/bootmnt
└─nvme0n1p5    1.1G  part
\`\`\`

The disk was there, and so was the clue: partition 4, my 8 GB installer, mounted at \`/run/archiso/bootmnt\`. The installer was running from my SSD.

A sensible installer never offers the disk it booted from. Normally that's the pen drive, and hiding it stops you from wiping your own installer halfway through. Tonight, the boot disk was my whole SSD, so it hid all of it.

Here's what I love about Linux: the installer isn't a locked .exe. It's scripts on the disk, and I could search them for the error text.

::terminal omarchy-grep

The first search found the message in a translation file. The second found where it's used: line 1259 of a script called \`configurator\`. A few lines above it:

\`\`\`bash
# Don't offer the install media as an option (Arch ISO mounts it here)
local boot_source
local exclude_disk
boot_source=$(findmnt -no SOURCE /run/archiso/bootmnt 2>/dev/null || true)
exclude_disk=$(get_root_disk "$boot_source")

# Installable disks, internal ones first, without the boot device
local available_disks
available_disks=$(install_disk_candidates "$exclude_disk")
\`\`\`

The comment even explains it: find the disk the installer booted from, then leave it out. I backed up the script and told it to leave out nothing:

\`\`\`bash
$ cp /root/configurator /root/configurator.bak
$ sed -i '1254s/.*/  exclude_disk=""/' /root/configurator
\`\`\`

Small confession: twice that night, I typed a sed command without the \`s\` after the line number. Both times, Claude spotted it before I pressed Enter. A command that edits files is not the place for creativity.

> The installer wasn't a black box. It was a text file with a comment explaining exactly what it was doing.

## The second guard

I ran the installer again. This time it found my SSD:

\`\`\`text
Select installation mode on /dev/nvme0n1
> Full disk install
  Free space install (alongside existing data)
\`\`\`

Look at where the arrow is. Full disk install was the default. One Enter, and Windows, with everything on it, would have been gone.

Down arrow. Free space install. 52.0 GB, my 60 GB minus the 8 GB installer. Yes, install.

\`\`\`text
Omarchy installation stopped
RuntimeError: free_space_plan targets the boot medium disk: /dev/nvme0n1
\`\`\`

A second check, this time in the Python that plans the install, before anything gets written. Same idea: don't install onto the boot disk.

\`\`\`python
boot_disk = _boot_medium_disk()
if boot_disk is not None and resolved == boot_disk:
    raise RuntimeError(f"free_space_plan targets the boot medium disk: {resolved}")
\`\`\`

This is where I asked the question I should have asked earlier: if this goes wrong, what happens to Windows?

The answer wasn't comforting, and I respect that. Free space install only adds partitions in the empty space, so Windows should be safe. But the developers had put this check in twice, on purpose. Claude wouldn't promise zero risk. It told me to back up anything I couldn't lose, and said the sensible option was still a new pen drive.

And if Windows did get wiped? My licence lives in the laptop's firmware, so a reinstall would activate itself. All I'd need is a bootable pen drive.

The one thing I didn't have.

There was nothing on my Windows I couldn't lose, so I went ahead, carefully. First, a search to make sure this was the last guard:

\`\`\`bash
$ grep -rn "_boot_medium_disk\\|boot medium\\|bootmnt" /usr/share/omarchy-iso/orchestrator/
\`\`\`

It was. So, one more line:

\`\`\`bash
$ sed -i '189s/_boot_medium_disk()/None/' /usr/share/omarchy-iso/orchestrator/free_space.py
\`\`\`

Line 189 now said \`boot_disk = None\`. Down arrow. Free space install. Yes, install.

::warning Please don't copy this. Those two checks exist to protect people, and bypassing them is unsupported. The right way is a pen drive your laptop can boot from. Only edit an installer if you understand every line you're changing and can afford to lose everything on that drive.

## 1:26 AM

Four hours of trying. Twenty-one seconds of installing.

I literally jumped out of bed and walked around the room a few times. I didn't know what else to do with myself.

Reboot Now. A small menu: Omarchy or Windows 11. I picked Omarchy, unlocked its encrypted disk, and landed on the desktop. Opened Chrome, signed in, and there were all my bookmarks. Same laptop. Completely different computer.

::desktops

The night wasn't quite over. Everything was zoomed in far too much (more on that below). Back in Windows, I gave the 8 GB installer partition back to C:. And after one shutdown, the laptop skipped Omarchy's menu entirely: Windows had quietly put itself back at the top of the boot order. I moved Omarchy back above it.

And the two lines I'd edited? Gone. The installer runs as a "live" system in memory, so both changes vanished on reboot. They existed for exactly one install.

## How I actually used Claude

This post is under the AI tag, so here's the honest version. I didn't paste a prompt and get Linux. It looked like this:

**Photos from my phone.** For half the night, the laptop was in a BIOS menu or an installer with no way to take a screenshot, so Claude read boot errors, partition lists and stack traces from blurry phone photos. I sent one before every risky step, which is how the "Full disk install" default got caught.

**It was wrong sometimes.** DD mode cost me a round, and later it pointed me to a settings file that didn't exist in my version. Each time, it said so plainly and changed course.

**It caught my mistakes.** Both missing \`s\` letters. Small typo, very large consequences.

**It pushed back.** When I wanted to install without a pen drive, it spelled out what could go wrong first. Only when I decided to go ahead did we go ahead.

::tweet alexfinn-codex

> Claude didn't install Omarchy. I did, with a very patient second pair of eyes.

Every command ran on my machine, typed by me, after I understood what it would do. Every decision was mine, especially the risky ones.

## What would I have done ten years ago?

So, that question from the start. Imagine someone in 2016 with this exact laptop and pen drive, and no AI. How would they have done it?

Honestly, much the same way. Almost every technique I used is older than my interest in computers.

::compare omarchy-2016

The skills weren't secret: read the error, read the code, understand how the laptop boots. What changed is speed. In [In Praise of Boring Technology](/blogs/boring-technology), I wrote that someone has usually already hit your bug and answered it on a forum at 2am. This time, I was the one up at 2 AM. In 2016, my forum post would have got its reply the next day, and I'd have just borrowed a pen drive in the morning. Which is still the right answer.

> AI didn't invent a new way to install Linux. It squeezed four forum threads and a wiki into one conversation.

## Did I learn it, or did the AI?

This is the part that matters most to me. It's easy to let an AI run commands for you and come out knowing nothing. So I kept asking why, right then, not later. Here's what I understand now that I didn't at 9:30 PM:

::glossary omarchy

The next morning, I found the file I'd edited on GitHub, after searching the wrong repo first: the installer lives in [omacom/omarchy-iso](https://github.com/omacom/omarchy-iso), not [omacom/omarchy](https://github.com/omacom/omarchy). I starred both and read the installer. It's surprisingly readable: Bash that asks you questions, Python that plans the install and checks it's safe.

> I didn't outsource the learning. I outsourced the waiting.

## First impressions

It's early days, so this is a first look, not a verdict.

**The feel.** Omarchy doesn't feel like Windows or macOS, and that's the point. Windows tile instead of overlapping, workspaces are numbered, and almost everything is a keyboard shortcut. My hands kept reaching for Ctrl + C, but copy here is Super + C, so the terminal can keep Ctrl + C for stopping commands. Once that clicked, it made sense.

::tweet dhh-tiling

**The look.** Beautiful out of the box, and one shortcut swaps the whole theme, from the terminal colours to the wallpaper.

**The scaling fight.** On first boot, everything was huge, and there's no settings window: settings are text files. The config file Claude suggested didn't exist in my version, so I searched online. Super + Alt + / scales everything down, and Super + / scales it back up. I will never forget it now.

**What's hard.** The learning curve is real. Super + K, which lists every shortcut, is the key I press most. And Omarchy isn't for everyone: not everyone wants AI agents in their OS, and some long-time users have said so publicly.

::tweet ironclad-v4

I'll keep personalising it as I get the hang of it, and that's what excites me most.

> It feels like a computer I'm allowed to change.

## Before you try it

If this made you want to try Omarchy, please don't do it my way. Do it like this:

1. Buy a decent pen drive, 8 GB or more, from a known brand. It's the cheapest part, and it saves you four hours.
2. Turn off BitLocker (suspending it isn't enough) and let it finish decrypting ([Omarchy manual](https://omarchy.org/manual/dual-boot-install/)).
3. Shrink Windows in Disk Management and leave the space empty. 50 to 60 GB is plenty.
4. Write the ISO with Rufus, GPT and UEFI. If your laptop won't boot it, try the other mode.
5. Turn off Secure Boot.
6. Choose Free space install, and check where the arrow is before you press Enter.
7. Back up anything you can't lose. Always.

On an Apple Silicon Mac, it's easier: Omarchy now installs natively next to macOS, no USB stick needed ([Omarchy 4.5](https://github.com/omacom/omarchy/releases/tag/v4.5.0)). Windows people, we're still buying pen drives.

## What I took away

**The error message is the map.** "No disk found" led to a mounted partition, then a script, then a line number.

**Open source means you can read it.** The installer's safety checks were a few lines long, with a comment explaining them.

**AI makes you faster, not less responsible.** Every Enter I pressed was mine.

**The cheapest part is the expensive part.** A ₹400 pen drive would have saved me four hours. I don't regret a single one of them.

::tweet dhh-bash

## A small challenge

Next time something breaks, don't stop at the error message. Search for it in the code. Find the line that prints it, and read the ten lines above it. Most of the time, the code is already telling you why.

And if you try Omarchy, tell me how your install went. Mine took 21.65 seconds. And four hours.

## Links

- [Omarchy](https://omarchy.org/) and its [dual boot guide](https://omarchy.org/manual/dual-boot-install/)
- [Omarchy 4.0 "Quattro" release notes](https://github.com/omacom/omarchy/releases/tag/v4.0.0)
- [omacom/omarchy](https://github.com/omacom/omarchy) and [omacom/omarchy-iso](https://github.com/omacom/omarchy-iso) on GitHub
- [Rufus](https://rufus.ie/)
- [Omarchy Bets Its Future on AI Agents](https://itsfoss.com/news/omarchy-ai-agent-focus/), It's FOSS`,
  },
  {
    id: 'hello-namaste-bonjour-privet',
    slug: 'hello-namaste-bonjour-privet',
    title: 'Hello, नमस्ते, Bonjour, Привет',
    blurb: "Why I keep learning languages I'll never be perfect at.",
    category: 'Languages',
    date: 'Nov 2026',
    readMins: 6,
    href: '/blogs/hello-namaste-bonjour-privet',
    // ✏️ Lines starting with "::" are interactive figures (see blog/Embed.tsx).
    body: `If you open my website for the first time, the first thing you see is a little loading screen. It says hello four times: Hello, नमस्ते, Bonjour, Привет.

::hellos

It isn't there just to look nice. Each of those languages has taught me something, and most of what they taught me had nothing to do with grammar.

This post is about that. About a green owl, a hostel in Russia, a bracelet from my sister, and why one tiny line in someone else's language can mean so much.

## 1,725 days with a scary green owl

As I write this, my Duolingo streak is at 1,725 days. That's over four and a half years of opening the app every single day, all for French and Russian. Well, almost every day.

::streak 1725 | 500

French was my third language at school. Like most school subjects, it faded away after the exams. A few years later, my sister and brother-in-law moved to France, and suddenly French wasn't just a subject anymore. It was the language of a place where my family lived. So I picked it back up.

The streak has had one near-death experience. At around 500 days, I was waiting for the special animation the owl plays at that milestone. Then I forgot to do my lesson before midnight. The streak broke, and I missed the animation I'd been waiting for. To bring it back to life, I had to spend 10,000 lingots, the app's in-game coins.

So yes, the owl is scary. Especially at midnight.

Now the honest part. Has Duolingo made me fluent in French? No. I'm still not confident when I have to speak. But I can read French decently, I understand the grammar, and I can follow most of what's written. Later, I also started reading the transcripts of Duolingo's French podcast: real stories in easy French, and a nice change from lesson sentences.

What Duolingo really gave me isn't a language. It's a habit: a few minutes, every single day, of learning something new. After 1,725 days, that habit is worth more to me than any single lesson.

> Duolingo didn't make me fluent. It taught me to show up.

Somewhere along the way, the habit spread. My roommate, two or three friends and a few other people around me started using the app too, because of me.

One friend started learning Mandarin. He stopped after about 100 days, but that's still 100 days of Mandarin. A colleague from my office is learning French too, for his own reasons, and his streak is over 400 days. And my roommate is learning English and other languages. His streak is over 800 days.

So it's not just about the streak. It's about the community you build around yourself, sometimes without even trying.

## Russian, because I had to

Before I went to Russia for my exchange programme, I spent about two months learning Russian.

Learning a language because it's interesting is one thing. Learning it because you'll soon need it to buy food, find your room and talk to people is something else. You stop caring about being perfect. You just want to be understood.

And once I got there, my best teachers weren't apps. They were my classmates and hostel mates, who taught me simple, everyday phrases.

## "Salom, mening ismim Saksham"

Some of the people I met in Russia were from Uzbekistan, and they taught me one line in Uzbek:

::phrase uz | Salom, mening ismim Saksham. | Hello, my name is Saksham. | hello my name Saksham

That's it. Four words.

But every time I said it to someone from Uzbekistan, someone who had no reason to expect it, the same thing happened. Their face lit up. They laughed. They got genuinely happy.

I wasn't fluent. I probably didn't even say it perfectly. It didn't matter.

When you speak to someone in their own language, even badly, you're not just saying hello. You're saying: *I noticed you. I made an effort for you.* People feel that. Mistakes don't take it away. If anything, they make it warmer, because they show you're really trying.

Hindi is my home language. The rest I picked up along the way, one line at a time. And one line is enough to make someone smile.

## Hands, not words

A while ago, I learned the American Sign Language alphabet from a YouTube playlist. I can fingerspell A to Z, and that's where my skills end. I can't hold a conversation, and I haven't yet signed with a deaf person.

But I've seen deaf people signing to each other, fast and natural, and it made me think: how often does a stranger talk to them in *their* language? Probably not often.

So even if all I can do is spell a name or a simple word, I want to be ready for that moment. If that Uzbek line taught me anything, it's that a small effort in someone's own language makes them feel included. For someone who is often left out of conversations, that feeling might mean even more.

One thing I learned along the way: sign language isn't one single language. Just like spoken languages, it changes from country to country. America has ASL, Britain has BSL, and India has Indian Sign Language.

## Dots and dashes

Morse code isn't really a language. It's a way of writing letters with short and long signals, a dot for short and a dash for long. But it's on this list because it's one of my favourite things I've learned.

I know all the letters. I can tap it out, and I can understand it when someone else does. Here's my name, S-A-K-S-H-A-M:

::morse SAKSHAM

The best part of my Morse story isn't mine, though. My sister once gave me a bracelet with one word on it, written in Morse code:

::bracelet CONSTANT

It spells *constant*. Most people just see a bracelet. I see a word, and a really thoughtful gift.

## What all of this taught me

I'm not fluent in most of these languages. In some of them, I only know one sentence. And that's kind of the point.

You don't need to be fluent to make someone feel welcome. You need one line, a little courage, and the willingness to get it a bit wrong.

- **Small and daily beats big and rare.** A few minutes a day turned into 1,725 days.
- **Mistakes are fine.** People remember that you tried, not what you got wrong.
- **Language includes people.** A word in someone's own language, spoken or signed, tells them they belong in the conversation.

## A small challenge

Next time you meet someone who speaks a different language (a classmate, a coworker, the person who runs the shop near your house), learn how to say hello in their language. Just that one word.

Then say it, and watch their face.

I promise it's worth more than 10,000 lingots.`,
  },
  {
    id: 'boring-technology',
    slug: 'boring-technology',
    title: 'In Praise of Boring Technology',
    blurb:
      'The unglamorous case for tools whose bugs have already been found by someone else.',
    category: 'Engineering',
    date: 'Jul 2026',
    readMins: 2,
    href: '/blogs/boring-technology',
    body: `Every project starts with the same temptation: reach for the shiny new thing. A framework that shipped last week, a database with a manifesto, a language feature three people understand. It feels like progress. Often it's just risk wearing a nice hat.

I've come around to the opposite instinct — reach for boring technology first.

## What "boring" actually means

Boring doesn't mean bad. It means *proven*. Postgres, a plain REST API, a job queue that's existed for a decade — these are boring the way a bridge is boring. You don't want a bridge with surprising opinions.

The value is simple: someone has already hit the bug you're about to hit, written it up, and answered it on a forum at 2am. Boring technology comes with years of other people's pain already paid off.

> The best code is the code you never had to debug, because someone else already did.

## Where to spend your novelty budget

You only get so much novelty per project. Spend it where it matters:

- Spend it on the problem that's actually unique to your product.
- Save it on the stuff every app needs — auth, storage, deploys.
- Never spend it on three new things at once. When something breaks, you won't know which bet failed.

New tools are worth trying — I spin them up on weekends constantly. But there's a difference between playing with a tool and betting a deadline on it. Play on Saturday; ship on Monday with something that already works.

The unglamorous truth is that the interesting problems usually aren't in the framework. They're in the domain — the messy, specific thing your software is actually *for*. Boring tools get out of the way so you can spend your attention there.

Choose boring. Be interesting with what you build on top.`,
  },
  {
    id: 'read-the-error-message',
    slug: 'read-the-error-message',
    title: 'Read the Error Message',
    blurb:
      'The most underrated debugging skill is the one that sounds too obvious to say out loud.',
    category: 'Notes',
    date: 'Jul 2026',
    readMins: 2,
    href: '/blogs/read-the-error-message',
    body: `There's a debugging skill nobody teaches because it sounds insulting: read the error message. All of it. Slowly.

I've lost more hours than I'll admit skimming a stack trace, deciding what I *thought* was wrong, and fixing that instead. The error was right there the whole time, spelling out the answer in plain language while I argued with it.

## The pattern

It usually goes like this. Something breaks, you feel a flash of certainty — "oh, it's the database connection" — and you're off: changing config, restarting things, googling symptoms. Twenty minutes later you scroll back up and the very first line says:

\`\`\`
NullReferenceException: 'user' was null at Checkout.cs:42
\`\`\`

Not the database. Line 42. A null user. The message knew. You just didn't look.

## A slower loop that's actually faster

Now I make myself do a boring little checklist before touching anything:

- Read the **last** line — the actual exception — and the first line of *my* code in the trace.
- Say what it claims out loud: "it says user is null on line 42."
- Only *then* form a theory.

It feels slower. It isn't. The fast-feeling loop — guess, change, rerun — is exactly how you lose an afternoon to a typo.

> Most bugs aren't mysteries. They're messages you skipped.

Modern errors are trying so hard to help: stack traces, line numbers, suggested fixes, sometimes a link to the exact answer. Treating them as noise to scroll past is like ignoring a map because you're sure you know the way.

So the unglamorous move — the one that separates a calm debugger from a frantic one — is to slow down for ten seconds and actually read. The computer already told you what's wrong. Believe it.`,
  },
  {
    id: 'hello-welcome',
    slug: 'hello-welcome',
    title: 'Hello, and welcome',
    blurb: "Opening the door — what this blog is for, and what I'll be writing about.",
    category: 'Meta',
    date: 'Jul 2026',
    readMins: 1,
    href: '/blogs/hello-welcome',
    body: `Hi — I'm Saksham, and this is the start of my writing corner on the site.

I build backend systems for a living, so most of what lands here will come from that world: things I learn, bugs that taught me something, tools I lean on, and the occasional look under the hood. Expect notes on .NET, APIs, databases, and open source — plus whatever I'm currently figuring out.

I don't want to box it in, though. If a book, a side project, or a random idea feels worth sharing, it might show up here too.

Writing forces me to actually understand the things I think I know, so honestly, a lot of this is for me. If it turns out useful to you as well, even better.

I'm also open to suggestions. If there's something you'd like me to write about, tell me — the contact details are a click away. Consider this first post me saying hello and opening the door.

Thanks for stopping by. More soon.`,
  },
]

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

/* ----------------------------------------------------------------- *
 * 07 — Contact
 * ----------------------------------------------------------------- */
export const contact = {
  email: 'sakshammahajan2004@gmail.com',
}

/**
 * Résumé link — served from public/. Drop the PDF in `public/` with this
 * exact name (or swap the href for a Drive link) and both the contact row
 * and the menu pick it up.
 */
export const resume = {
  label: 'Résumé',
  href: '/saksham-mahajan-resume.pdf',
}

export const socials: SocialLink[] = [
  { label: 'Email', href: 'mailto:sakshammahajan2004@gmail.com', handle: 'sakshammahajan2004@gmail.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/sakshammjn', handle: '/in/sakshammjn' },
  { label: 'GitHub', href: 'https://github.com/sakshammjn', handle: '@sakshammjn' },
]

/**
 * Newsletter box shown under each blog post.
 *
 * HOW AUTO-NOTIFY WORKS (a static site can't email people itself):
 *   1. Make a free account on an RSS-to-email service — Buttondown recommended
 *      (buttondown.com), or Kit / MailChimp / MailerLite.
 *   2. Turn on its "RSS-to-email" / "RSS campaign" automation and point it at
 *      https://sakshammjn.dev/rss.xml  → it auto-emails subscribers whenever a
 *      new post appears in the feed. You just write + publish; it does the rest.
 *   3. Paste the provider's subscribe form URL into `endpoint` below. The form
 *      POSTs `email` (+ `metadata__name`) to it as a real form submit in a new
 *      tab (Buttondown forbids fetch() — it may need to show a CAPTCHA), and
 *      Buttondown emails a double opt-in confirmation link.
 *
 * Connected: Buttondown newsletter https://buttondown.com/sakshammjn.
 * Set `endpoint` to '' and the form falls back to a pre-filled email to
 * `contact.email`.
 */
export const newsletter = {
  endpoint: 'https://buttondown.com/api/emails/embed-subscribe/sakshammjn',
  blurb: 'New posts and the occasional shipping story, straight to your inbox.',
  note: 'A couple of times a month. No spam, unsubscribe anytime.',
}

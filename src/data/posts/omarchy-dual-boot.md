At 9:30 on a Tuesday night, I decided to install Linux next to Windows on my laptop. At 1:26 AM, the installer told me it had finished in 21.65 seconds.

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
2. I formatted it as FAT32 and named it `OMARCHY_202`, like the pen drive (Rufus had cut `OMARCHY_202612` to FAT32's 11-character limit). The installer finds its files by that name, so they had to match.
3. I copied everything from the pen drive onto it, about 6 GB.
4. I unplugged the pen drive and restarted into HP's boot menu.

A new entry was waiting: EFI Hard Drive. I picked it, and instead of a blue error box, I got the Omarchy logo and "Press Return to Start Install".

I may have said something out loud. Then I pressed Space to see what it did, which starts a "just try it" session instead, and had to restart and catch the boot menu all over again. It was that kind of night.

## Read the error message

The installer asked for my username, password and timezone. Then it said this:

```text
No disk to install Omarchy on was found.
You can retry later by running: ./.automated_script.sh
```

A 512 GB SSD with 52 GB of free space, and no disk.

I've written a whole post about moments like this: [Read the Error Message](/blogs/read-the-error-message). So instead of guessing, I listed the disks:

```text
nvme0n1      476.9G  disk
├─nvme0n1p1    260M  part
├─nvme0n1p2     16M  part
├─nvme0n1p3  415.5G  part
├─nvme0n1p4      8G  part  /run/archiso/bootmnt
└─nvme0n1p5    1.1G  part
```

The disk was there, and so was the clue: partition 4, my 8 GB installer, mounted at `/run/archiso/bootmnt`. The installer was running from my SSD.

A sensible installer never offers the disk it booted from. Normally that's the pen drive, and hiding it stops you from wiping your own installer halfway through. Tonight, the boot disk was my whole SSD, so it hid all of it.

Here's what I love about Linux: the installer isn't a locked .exe. It's scripts on the disk, and I could search them for the error text.

::terminal omarchy-grep

The first search found the message in a translation file. The second found where it's used: line 1259 of a script called `configurator`. A few lines above it:

```bash
# Don't offer the install media as an option (Arch ISO mounts it here)
local boot_source
local exclude_disk
boot_source=$(findmnt -no SOURCE /run/archiso/bootmnt 2>/dev/null || true)
exclude_disk=$(get_root_disk "$boot_source")

# Installable disks, internal ones first, without the boot device
local available_disks
available_disks=$(install_disk_candidates "$exclude_disk")
```

The comment even explains it: find the disk the installer booted from, then leave it out. I backed up the script and told it to leave out nothing:

```bash
$ cp /root/configurator /root/configurator.bak
$ sed -i '1254s/.*/  exclude_disk=""/' /root/configurator
```

Small confession: twice that night, I typed a sed command without the `s` after the line number. Both times, Claude spotted it before I pressed Enter. A command that edits files is not the place for creativity.

> The installer wasn't a black box. It was a text file with a comment explaining exactly what it was doing.

## The second guard

I ran the installer again. This time it found my SSD:

```text
Select installation mode on /dev/nvme0n1
> Full disk install
  Free space install (alongside existing data)
```

Look at where the arrow is. Full disk install was the default. One Enter, and Windows, with everything on it, would have been gone.

Down arrow. Free space install. 52.0 GB, my 60 GB minus the 8 GB installer. Yes, install.

```text
Omarchy installation stopped
RuntimeError: free_space_plan targets the boot medium disk: /dev/nvme0n1
```

A second check, this time in the Python that plans the install, before anything gets written. Same idea: don't install onto the boot disk.

```python
boot_disk = _boot_medium_disk()
if boot_disk is not None and resolved == boot_disk:
    raise RuntimeError(f"free_space_plan targets the boot medium disk: {resolved}")
```

This is where I asked the question I should have asked earlier: if this goes wrong, what happens to Windows?

The answer wasn't comforting, and I respect that. Free space install only adds partitions in the empty space, so Windows should be safe. But the developers had put this check in twice, on purpose. Claude wouldn't promise zero risk. It told me to back up anything I couldn't lose, and said the sensible option was still a new pen drive.

And if Windows did get wiped? My licence lives in the laptop's firmware, so a reinstall would activate itself. All I'd need is a bootable pen drive.

The one thing I didn't have.

There was nothing on my Windows I couldn't lose, so I went ahead, carefully. First, a search to make sure this was the last guard:

```bash
$ grep -rn "_boot_medium_disk\|boot medium\|bootmnt" /usr/share/omarchy-iso/orchestrator/
```

It was. So, one more line:

```bash
$ sed -i '189s/_boot_medium_disk()/None/' /usr/share/omarchy-iso/orchestrator/free_space.py
```

Line 189 now said `boot_disk = None`. Down arrow. Free space install. Yes, install.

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

**It caught my mistakes.** Both missing `s` letters. Small typo, very large consequences.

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
- [Omarchy Bets Its Future on AI Agents](https://itsfoss.com/news/omarchy-ai-agent-focus/), It's FOSS

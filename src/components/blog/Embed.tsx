import { blogFigures, tweets } from '@/data/blogFigures'
import { HelloCycle } from '@/components/blog/HelloCycle'
import { StreakDots } from '@/components/blog/StreakDots'
import { Phrase } from '@/components/blog/Phrase'
import { MorseBracelet, MorseCode } from '@/components/blog/Morse'
import { NightTimeline } from '@/components/blog/NightTimeline'
import { TerminalReplay } from '@/components/blog/TerminalReplay'
import { CompareTable } from '@/components/blog/CompareTable'
import { Desktops } from '@/components/blog/Desktops'
import { ThemePicker } from '@/components/blog/ThemePicker'
import { Glossary } from '@/components/blog/Glossary'
import { TweetCard } from '@/components/blog/TweetCard'
import { Callout, ScreenMessage } from '@/components/blog/Callout'

/**
 * The registry behind Markdown's `::name args` lines — the small set of
 * interactive figures a post can drop between paragraphs. Args after the
 * name are `|`-separated. Like the rest of the site it fails silent: an
 * unknown name or bad args render nothing rather than a broken figure.
 *
 *   ::hellos                          the splash greetings, on a loop
 *   ::streak 1725 | 500               one dot per day, day 500 missed
 *   ::phrase uz | line | meaning | gloss words (one per word of the line)
 *   ::morse SAKSHAM                   dots and dashes, with "tap it out"
 *   ::bracelet CONSTANT               the same, strung as beads
 *
 * Figures whose words live in content.ts (blogFigures / tweets), by key:
 *
 *   ::timeline omarchy                a night as stops on a hairline
 *   ::terminal omarchy-grep           commands that type themselves out
 *   ::compare omarchy-2016            a then/now table
 *   ::glossary omarchy                a term list with a meaning preview
 *   ::tweet <key>                     a quoted post from X, as a card
 *
 * And a few that need nothing more:
 *
 *   ::themes                          Omarchy themes for the page's code
 *   ::desktops                        Windows / Omarchy, split by a divider
 *   ::warning text                    a warning aside
 *   ::screen caption | text           a line as it appeared on a screen
 */
export function Embed({ name, args }: { name: string; args: string }) {
  const parts = args.split('|').map((s) => s.trim())

  switch (name) {
    case 'hellos':
      return <HelloCycle />
    case 'streak': {
      const days = Number(parts[0])
      const missed = Number(parts[1])
      if (!Number.isInteger(days) || days < 1) return null
      return (
        <StreakDots
          days={days}
          missed={Number.isInteger(missed) ? missed : undefined}
        />
      )
    }
    case 'phrase':
      if (!parts[0] || !parts[1]) return null
      return (
        <Phrase
          lang={parts[0]}
          line={parts[1]}
          meaning={parts[2]}
          gloss={parts[3]}
        />
      )
    case 'morse':
      return args ? <MorseCode text={args} /> : null
    case 'bracelet':
      return args ? <MorseBracelet text={args} /> : null
    case 'timeline': {
      const stops = blogFigures.timelines[args]
      return stops ? <NightTimeline stops={stops} /> : null
    }
    case 'terminal': {
      const runs = blogFigures.terminals[args]
      return runs ? <TerminalReplay runs={runs} /> : null
    }
    case 'compare': {
      const table = blogFigures.comparisons[args]
      return table ? <CompareTable table={table} /> : null
    }
    case 'glossary': {
      const terms = blogFigures.glossaries[args]
      return terms ? <Glossary terms={terms} /> : null
    }
    case 'tweet': {
      const tweet = tweets[args]
      return tweet ? <TweetCard tweet={tweet} /> : null
    }
    case 'themes':
      return <ThemePicker />
    case 'desktops':
      return <Desktops />
    case 'warning':
      return args ? <Callout text={args} /> : null
    case 'screen':
      return parts[1] ? <ScreenMessage label={parts[0]} text={parts[1]} /> : null
    default:
      return null
  }
}

import { projects } from '@/data/content'
import { Brand } from '@/components/layout/Brand'
import { CommandPalette } from '@/components/layout/CommandPalette'
import { Footer } from '@/components/layout/Footer'
import { ClickSpark } from '@/components/effects/ClickSpark'
import { TabTease } from '@/components/effects/TabTease'
import { ThemeWipeChaser } from '@/components/effects/ThemeWipeChaser'
import { ProjectRow } from '@/components/ui/ProjectRow'
import { Reveal } from '@/components/ui/Reveal'

/**
 * The /projects page — every project in one hairline-ruled list, in the order
 * content.ts gives them, while the home chapter keeps only the featured two.
 * Each row carries its category as a plain label; there is deliberately no
 * filtering or grouping, so the page stays one honest list.
 */
export function ProjectsList() {
  return (
    <>
      <ClickSpark />
      <TabTease />
      <Brand />
      <CommandPalette />
      <ThemeWipeChaser />

      <main className="mx-auto min-h-screen max-w-5xl px-6 pb-24 pt-28 sm:pt-36">
        <header className="mb-8 sm:mb-10">
          {/* Brace-framed title in the hero's voice — accent stays on the
              braces only, matching { saksham } and the chapter headers. */}
          <h1 className="font-hero text-5xl font-bold uppercase leading-none tracking-tight text-fg sm:text-7xl">
            <span aria-hidden className="text-accent">
              {'{'}
            </span>
            <span className="px-2 sm:px-4">projects</span>
            <span aria-hidden className="text-accent">
              {'}'}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            Everything I've built, in one list. The home page shows two; this is
            the whole shelf.
          </p>
        </header>

        <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-fg-faint">
          {projects.length} {projects.length === 1 ? 'project' : 'projects'}
        </p>

        <ul aria-label="All projects">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.id} delay={i * 0.05}>
              <ProjectRow
                project={project}
                index={i}
                showCategory
                headingLevel="h2"
              />
            </Reveal>
          ))}
        </ul>

        <div className="border-t border-line pt-8">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-fg-muted transition-colors hover:text-accent focus-visible:text-accent"
          >
            <span aria-hidden>←</span> Back to the portfolio
          </a>
        </div>
      </main>

      <Footer />
    </>
  )
}

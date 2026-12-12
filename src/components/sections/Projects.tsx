import { projects } from '@/data/content'
import { Chapter } from '@/components/ui/Chapter'
import { ProjectRow } from '@/components/ui/ProjectRow'
import { Reveal } from '@/components/ui/Reveal'
import { SeeAllRow } from '@/components/ui/SeeAllRow'

const featured = projects.filter((p) => p.category === 'Featured')

/**
 * Home chapter 04: the 'Featured' projects side by side (stacked on small
 * screens), then a prominent full-width row that sends visitors to /projects
 * for everything else.
 */
export function Projects() {
  return (
    <Chapter
      id="projects"
      index="04"
      label="Projects"
      lede="A few of the projects where ideas turned into working software."
    >
      {/* Two columns from md up: one shared top rule on the list and a
          hairline between the columns, instead of a rule per row. */}
      <ol className="grid md:grid-cols-2 md:border-t md:border-line">
        {featured.map((project, i) => (
          <Reveal
            as="li"
            key={project.id}
            className={
              i % 2 === 0 ? 'md:pr-10' : 'md:border-l md:border-line md:pl-10'
            }
          >
            <ProjectRow
              project={project}
              index={i}
              className="h-full md:border-t-0"
            />
          </Reveal>
        ))}
      </ol>

      <SeeAllRow
        href="/projects"
        count={projects.length}
        singular="project"
        plural="projects"
        label="See all projects"
      />
    </Chapter>
  )
}

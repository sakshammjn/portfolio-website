import type { Comparison } from '@/data/blogFigures'

/**
 * A two-column then/now comparison in the site's hairline voice: no boxes,
 * just rules between rows, mono row labels, and body-size text. One row can
 * be marked `same`, and that row's answer gets the ember: the point of the
 * table is the one thing that didn't change. On phones each row stacks into
 * a small block (label, then both answers), since three columns won't fit.
 * Static on purpose: it's there to be read, not watched.
 */
export function CompareTable({ table }: { table: Comparison }) {
  const { columns, short, rows } = table
  return (
    <figure className="my-12">
      <table className="hidden w-full border-collapse text-left sm:table">
        <thead>
          <tr className="border-b border-line font-mono text-[10px] lowercase tracking-[0.2em] text-fg-faint">
            <th className="w-[24%] py-3 pr-6 font-normal">
              <span className="sr-only">Topic</span>
            </th>
            <th className="w-[38%] py-3 pr-6 font-normal">{columns[0]}</th>
            <th className="py-3 font-normal">{columns[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.label}
              className="border-b border-line align-baseline transition-colors hover:bg-fg/[0.025]"
            >
              <th
                scope="row"
                className="py-4 pr-6 font-mono text-[11px] font-normal lowercase tracking-[0.12em] text-fg-faint"
              >
                {r.label}
              </th>
              <td className="py-4 pr-6 leading-relaxed text-fg-muted">{r.then}</td>
              <td className={`py-4 leading-relaxed ${r.same ? 'text-accent' : 'text-fg/85'}`}>
                {r.now}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phones: one block per row. */}
      <dl className="border-t border-line sm:hidden">
        {rows.map((r) => (
          <div key={r.label} className="border-b border-line py-4">
            <dt className="font-mono text-[11px] lowercase tracking-[0.12em] text-fg-faint">
              {r.label}
            </dt>
            <dd className="mt-2.5 grid grid-cols-[3.25rem_1fr] items-baseline gap-x-3 gap-y-1.5 leading-relaxed">
              <span className="font-mono text-[10px] tracking-[0.15em] text-fg-faint">{short[0]}</span>
              <span className="text-fg-muted">{r.then}</span>
              <span className="font-mono text-[10px] tracking-[0.15em] text-fg-faint">{short[1]}</span>
              <span className={r.same ? 'text-accent' : 'text-fg/85'}>{r.now}</span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

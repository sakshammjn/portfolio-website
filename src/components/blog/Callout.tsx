/**
 * Two small, static asides for a post.
 *
 * - Callout: a warning set apart from the prose: an ember rule on the left
 *   (like a pull quote) but upright, on a faint wash, with a mono label.
 * - ScreenMessage: a line exactly as it appeared on a screen (a firmware
 *   error, say), centred in white mono inside a small firmware-blue box, with
 *   a small caption. It stands in for a photo of the screen; the blue is
 *   because the Omarchy post calls it "that little blue box". Fixed colours,
 *   so it looks the same in both site themes.
 */
export function Callout({ text, label = 'a warning' }: { text: string; label?: string }) {
  return (
    <aside role="note" className="my-10 border-l-2 border-accent bg-fg/[0.03] py-4 pl-5 pr-5">
      <p className="mb-1.5 font-mono text-[11px] lowercase tracking-[0.2em] text-accent">{label}</p>
      <p className="text-[1.05rem] leading-relaxed text-fg/85">{text}</p>
    </aside>
  )
}

export function ScreenMessage({ text, label }: { text: string; label?: string }) {
  return (
    <figure className="my-10">
      <div className="mx-auto max-w-md border border-white/25 bg-[#1f47b8] px-6 py-7 text-center font-mono text-[13px] leading-relaxed text-white shadow-[0_0_0_1px_rgba(0,0,0,0.25)]">
        {text}
      </div>
      {label && (
        <figcaption className="mt-3 text-center font-mono text-[11px] lowercase tracking-[0.2em] text-fg-faint">
          {label}
        </figcaption>
      )}
    </figure>
  )
}

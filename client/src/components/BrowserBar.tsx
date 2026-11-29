/** Decorative browser chrome above a screenshot: three dots and the site's address. */
export function BrowserBar({ url }: { url?: string }) {
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''
  return (
    <div
      className="flex items-center gap-3 border-b border-border bg-surface-2 px-3 py-2"
      aria-hidden
    >
      <span className="flex gap-1.5">
        <span className="size-2 rounded-full bg-accent" />
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
      </span>
      <span className="min-w-0 flex-1 truncate rounded-pill bg-bg px-3 py-0.5 text-center font-mono text-[0.7rem] text-muted">
        {host}
      </span>
    </div>
  )
}

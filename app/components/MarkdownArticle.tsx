import { formatPostDate } from "../../lib/markdown";

export function MarkdownArticle({
  title,
  date,
  duration,
  html,
}: {
  title: string;
  date: string;
  duration?: string;
  html: string;
}) {
  return (
    <main id="top" className="site-column flex-1 px-4 sm:px-8 pt-6 sm:pt-14">
      <article aria-labelledby="post-title">
        <header className="space-y-2 pb-8">
          <h1
            id="post-title"
            className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-tight"
          >
            {title}
          </h1>
          <div
            className="font-mono-tech flex flex-wrap items-center gap-3 text-xs"
            style={{ color: "var(--kw-muted)" }}
          >
            <time dateTime={date}>{formatPostDate(date)}</time>
            {duration ? <span>{duration}</span> : null}
          </div>
        </header>
        <div
          className="prose post-prose"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </main>
  );
}

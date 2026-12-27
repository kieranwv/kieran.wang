import Link from "next/link";
import { formatShortDate } from "../../lib/markdown";

export type EntryListItem = {
  slug: string;
  title: string;
  date?: string;
  href: string;
  external?: boolean;
  redirect?: boolean;
  tag?: string;
  note?: string;
};

export function isEmptyEntryList(groups: { items: EntryListItem[] }[]) {
  return groups.every((group) => group.items.length === 0);
}

export function EntryList({
  groups,
}: {
  groups: { year?: string; items: EntryListItem[] }[];
}) {
  if (isEmptyEntryList(groups)) {
    return <p className="archive-empty">Nothing here yet.</p>;
  }

  return (
    <div>
      {groups.map((group) => (
        <section
          className="post-group"
          key={group.year ?? "all"}
          aria-labelledby={group.year ? `entries-${group.year}` : undefined}
        >
          {group.year ? (
            <h2 className="post-year" id={`entries-${group.year}`}>
              {group.year}
            </h2>
          ) : null}
          <ol className="post-list spotlight-group">
            {group.items.map((item) => {
              const rowClass =
                "spotlight-row -mx-3 px-3 py-2.5 rounded-lg flex items-start sm:items-baseline justify-between gap-3 sm:gap-4";
              const body = (
                <>
                  <span className="text-[14.5px] sm:text-[15px] font-medium leading-snug line-clamp-2 sm:line-clamp-1 sm:truncate min-w-0">
                    {item.title}
                  </span>
                  {item.date ? (
                    <time
                      dateTime={item.date}
                      className="font-mono-tech text-xs shrink-0 pt-0.5 sm:pt-0"
                      style={{ color: "var(--kw-muted)" }}
                    >
                      {formatShortDate(item.date)}
                    </time>
                  ) : null}
                </>
              );

              return (
                <li key={item.slug}>
                  {item.external ? (
                    <a
                      className={rowClass}
                      href={item.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {body}
                    </a>
                  ) : (
                    <Link className={rowClass} href={item.href}>
                      {body}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

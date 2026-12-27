import type { Metadata } from "next";
import { UseList } from "../components/UseList";
import { getUses } from "../../lib/uses";

export const dynamic = "force-static";

export function generateMetadata(): Metadata {
  const uses = getUses();
  return { title: uses.title, description: uses.description };
}

export default function UsesPage() {
  const uses = getUses();

  return (
    <main id="top" className="site-column flex-1 px-4 sm:px-8 pt-6 sm:pt-14">
      <article aria-labelledby="uses-title" className="space-y-10">
        <div className="space-y-3">
          <h1
            id="uses-title"
            className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-tight"
          >
            {uses.title}
          </h1>
          {uses.leadHtml ? (
            <div
              className="uses-lead"
              dangerouslySetInnerHTML={{ __html: uses.leadHtml }}
            />
          ) : null}
        </div>

        <div className="space-y-10">
          {uses.groups.map((group) => (
            <section
              aria-labelledby={`uses-${group.id}`}
              key={group.id}
              className="space-y-4"
            >
              <h2
                id={`uses-${group.id}`}
                className="font-mono-tech text-xs uppercase tracking-wider"
                style={{ color: "var(--kw-muted)" }}
              >
                {group.title}
              </h2>
              <UseList items={group.items} />
              {group.subgroups.map((subgroup) => (
                <div className="space-y-3 pt-2" key={subgroup.title}>
                  <h3
                    className="text-[14px] font-medium"
                    style={{ color: "var(--kw-ink)" }}
                  >
                    {subgroup.title}
                  </h3>
                  <UseList items={subgroup.items} />
                </div>
              ))}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}

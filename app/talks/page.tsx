import type { Metadata } from "next";
import { EntryList, isEmptyEntryList } from "../components/EntryList";
import { isExternalEntry } from "../../lib/markdown";
import { getAllTalks, groupTalksByYear, talkHref } from "../../lib/talks";

export const metadata: Metadata = {
  title: "Talks",
  description: "Kieran Wang 的分享、演讲与公开课记录。",
};
export const dynamic = "force-static";

export default function TalksPage() {
  const groups = groupTalksByYear(getAllTalks()).map((group) => ({
    year: group.year,
    items: group.talks.map((talk) => ({
      slug: talk.slug,
      title: talk.title,
      date: talk.date,
      href: talkHref(talk),
      external: isExternalEntry(talk),
      redirect: Boolean(talk.redirect),
      tag: talk.tag,
      note: talk.place,
    })),
  }));
  const empty = isEmptyEntryList(groups);

  return (
    <main
      id="top"
      className={`site-column flex-1 px-4 sm:px-8 pt-6 sm:pt-14${
        empty ? " grid place-content-center justify-items-center" : ""
      }`}
    >
      <section
        aria-labelledby="talks-title"
        className={empty ? "text-center" : "space-y-8"}
      >
        <h1
          id="talks-title"
          className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-tight"
        >
          Talks
        </h1>
        <EntryList groups={groups} />
      </section>
    </main>
  );
}

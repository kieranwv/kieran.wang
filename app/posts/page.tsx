import type { Metadata } from "next";
import { EntryList, isEmptyEntryList } from "../components/EntryList";
import { isExternalEntry } from "../../lib/markdown";
import { getAllPosts, groupPostsByYear, postHref } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Kieran Wang 的技术文章、实践记录与开发笔记。",
};
export const dynamic = "force-static";

export default function PostsPage() {
  const groups = groupPostsByYear(getAllPosts()).map((group) => ({
    year: group.year,
    items: group.posts.map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      href: postHref(post),
      external: isExternalEntry(post),
      redirect: Boolean(post.redirect),
      tag: post.tag,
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
        aria-labelledby="posts-title"
        className={empty ? "text-center" : "space-y-8"}
      >
        <h1
          id="posts-title"
          className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-tight"
        >
          Blog
        </h1>
        <EntryList groups={groups} />
      </section>
    </main>
  );
}

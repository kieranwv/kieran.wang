import Link from "next/link";
import { SiBilibili, SiGithub, SiJuejin, SiX } from "react-icons/si";
import { EntryList } from "./components/EntryList";
import { PhotoStrip } from "./components/PhotoStrip";
import { ProjectCard } from "./components/ProjectCard";
import { isExternalEntry } from "../lib/markdown";
import { getPhotos, type Photo } from "../lib/photos";
import { getAllPosts, groupPostsByYear, postHref } from "../lib/posts";
import { getAllProjects } from "../lib/projects";

const FEATURED_PHOTO_SLUGS = [
  "2024-03-26-nusa-penida",
  "looking-out",
  "dsc-1130",
  "dsc-1965",
] as const;

function pickFeaturedPhotos(allPhotos: Photo[]) {
  const bySlug = new Map(allPhotos.map((photo) => [photo.slug, photo]));
  const picked: Photo[] = [];

  for (const slug of FEATURED_PHOTO_SLUGS) {
    const match = bySlug.get(slug);
    if (match) picked.push(match);
  }

  if (picked.length < 4) {
    const seen = new Set(picked.map((photo) => photo.slug));
    for (const photo of allPhotos) {
      if (picked.length >= 4) break;
      if (!seen.has(photo.slug)) picked.push(photo);
    }
  }

  return picked;
}

export default function Home() {
  const featuredPhotos = pickFeaturedPhotos(getPhotos());
  const projects = getAllProjects().slice(0, 4);
  const recentGroups = groupPostsByYear(getAllPosts().slice(0, 9)).map(
    (group) => ({
      year: group.year,
      items: group.posts.map((post) => ({
        slug: post.slug,
        title: post.title,
        date: post.date,
        href: postHref(post),
        external: isExternalEntry(post),
        redirect: Boolean(post.redirect),
      })),
    }),
  );

  return (
    <main
      id="top"
      className="site-column flex-1 px-4 sm:px-8 pt-5 sm:pt-14 space-y-12 sm:space-y-20"
    >
      <section aria-label="Introduction" className="space-y-4 sm:space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-[25px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-tight">
            Hey, I&apos;m Kieran.
          </h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/avatar.jpg"
            alt="Kieran Wang"
            width={80}
            height={80}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover object-top shrink-0 avatar-ring-shadow"
          />
        </div>

        <div
          className="space-y-2.5 sm:space-y-3 text-[14.5px] sm:text-[15px] leading-[1.75]"
          style={{ color: "var(--kw-body)" }}
        >
            <p>
              我是 Kieran，产品经理、设计师，也是一名 Web 与原生应用全栈开发者。日常用{" "}
              <span className="font-medium" style={{ color: "var(--kw-ink)" }}>
                Vue、React、TypeScript、Python、Java
              </span>{" "}
              与{" "}
              <span className="font-medium" style={{ color: "var(--kw-ink)" }}>
                Figma
              </span>{" "}
              把想法打磨成顺手耐看的产品。
            </p>
            <p>
              工作之外我热衷于
              <span className="font-medium" style={{ color: "var(--kw-ink)" }}>
                摄影、徒步、游泳与健身
              </span>
              ，平时也喜欢研究
              <span className="font-medium" style={{ color: "var(--kw-ink)" }}>
                数码硬件、历史与绘画
              </span>
              。对我的桌面设备、相机和开发工具感兴趣的话，可以逛逛{" "}
              <span className="whitespace-nowrap">
                <Link href="/use" className="prose-link whitespace-nowrap">
                  Uses &amp; Gear ↗
                </Link>
                。
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2.5 pt-1 text-[13px] font-medium">
            <a
              href="https://github.com/kieranwv"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 py-1 -my-1 transition-opacity hover:opacity-70"
              style={{ color: "var(--kw-ink)" }}
            >
              <SiGithub className="w-3.5 h-3.5" aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://x.com/kieranwdev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 py-1 -my-1 transition-opacity hover:opacity-70"
              style={{ color: "var(--kw-ink)" }}
            >
              <SiX className="w-3.5 h-3.5" aria-hidden="true" />
              X
            </a>
            <a
              href="https://juejin.cn/user/1141722285880972"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 py-1 -my-1 transition-opacity hover:opacity-70"
              style={{ color: "var(--kw-ink)" }}
            >
              <SiJuejin className="w-3.5 h-3.5" aria-hidden="true" />
              掘金
            </a>
            <a
              href="https://space.bilibili.com/190014206"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 py-1 -my-1 transition-opacity hover:opacity-70"
              style={{ color: "var(--kw-ink)" }}
            >
              <SiBilibili className="w-3.5 h-3.5" aria-hidden="true" />
              哔哩哔哩
            </a>
            <a
              href="mailto:kieranwme@gmail.com"
              className="inline-flex items-center gap-1.5 py-1 -my-1 transition-opacity hover:opacity-70"
              style={{ color: "var(--kw-ink)" }}
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Email
            </a>
          </div>
        </section>

        <PhotoStrip photos={featuredPhotos} />

        {projects.length > 0 ? (
          <section aria-labelledby="home-projects-heading" className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h2
                id="home-projects-heading"
                className="text-[15px] font-semibold tracking-tight"
              >
                Projects
              </h2>
              <Link
                href="/projects"
                className="text-[13px] transition-opacity hover:opacity-75"
                style={{ color: "var(--kw-muted)" }}
              >
                All →
              </Link>
            </div>
            <div className="spotlight-group space-y-1">
              {projects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  item={{
                    slug: project.slug,
                    title: project.title,
                    href:
                      project.href ?? `https://github.com/kieranwv/${project.slug}`,
                    external: isExternalEntry(project),
                    description: project.description,
                    icon: project.icon,
                  }}
                />
              ))}
            </div>
          </section>
        ) : null}

        <section aria-labelledby="home-writing-heading" className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2
              id="home-writing-heading"
              className="text-[15px] font-semibold tracking-tight"
            >
              Writing
            </h2>
            <Link
              href="/posts"
              className="text-[13px] transition-opacity hover:opacity-75"
              style={{ color: "var(--kw-muted)" }}
            >
              All →
            </Link>
          </div>
          <EntryList groups={recentGroups} />
      </section>
    </main>
  );
}

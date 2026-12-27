import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("keeps the redesigned multi-page portfolio, SEO, and build configuration aligned", async () => {
  const [
    page,
    header,
    themeToggle,
    footer,
    photoStrip,
    projects,
    posts,
    postPage,
    postsLib,
    markdownLib,
    juejinPost,
    projectAstroTheme,
    projectStarterCollective,
    projectAntdvPro,
    talks,
    photos,
    gallery,
    uses,
    usesContent,
    projectCard,
    entryList,
    useList,
    layout,
    styles,
    icon,
    manifest,
    robots,
    sitemap,
    packageJson,
    netlify,
    license,
  ] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ThemeToggle.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/SiteFooter.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/PhotoStrip.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/projects/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/posts/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/posts/[slug]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../lib/posts.ts", import.meta.url), "utf8"),
    readFile(new URL("../lib/markdown.ts", import.meta.url), "utf8"),
    readFile(new URL("../content/posts/git-common-operations.md", import.meta.url), "utf8"),
    readFile(new URL("../content/projects/astro-theme-vitesse.md", import.meta.url), "utf8"),
    readFile(new URL("../content/projects/starter-collective.md", import.meta.url), "utf8"),
    readFile(new URL("../content/projects/antdv-pro.md", import.meta.url), "utf8"),
    readFile(new URL("../app/talks/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/photos/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/PhotoGallery.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/use/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../content/use.md", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ProjectCard.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/EntryList.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/UseList.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/icon.svg", import.meta.url), "utf8"),
    readFile(new URL("../app/manifest.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/robots.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/sitemap.ts", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../netlify.toml", import.meta.url), "utf8"),
    readFile(new URL("../LICENSE", import.meta.url), "utf8"),
  ]);

  // Avatar asset exists
  await access(new URL("../public/avatar.jpg", import.meta.url));
  await access(new URL("../out/avatar.jpg", import.meta.url));
  await access(new URL("../out/index.html", import.meta.url));

  // Homepage structure
  assert.match(page, /Hey, I&apos;m Kieran\./);
  assert.match(page, /src="\/avatar\.jpg"/);
  assert.match(page, /rounded-full/);
  assert.match(page, /Uses &amp; Gear/);
  assert.match(page, /href="\/use"/);
  assert.match(page, /PhotoStrip/);
  assert.match(page, /getAllProjects\(\)\.slice\(0, 4\)/);
  assert.match(page, /ProjectCard/);
  assert.match(page, /EntryList/);
  assert.match(page, /SiGithub/);
  assert.match(page, /SiX/);
  assert.match(page, /SiJuejin/);
  assert.match(page, /SiBilibili/);
  assert.match(page, /mailto:kieranwme@gmail\.com/);
  assert.doesNotMatch(page, /SloganTypewriter/);

  // Header: signature + iOS 26 liquid glass nav + theme toggle
  assert.match(header, /signature-mask/);
  assert.match(header, /signature-guide/);
  assert.match(header, /const signaturePath/);
  assert.match(header, /pathLength="1"/);
  const signaturePath =
    header.match(/const signaturePath =\s*"([^"]+)"/)?.[1] ?? "";
  assert.equal((signaturePath.match(/M/g) ?? []).length, 1);
  assert.match(header, /liquid-glass/);
  assert.match(header, /nav-pill-active/);
  assert.match(header, /ThemeToggle/);
  assert.match(
    header,
    /\["Home", "\/"\][\s\S]*\["Projects", "\/projects"\][\s\S]*\["Blog", "\/posts"\][\s\S]*\["Photos", "\/photos"\][\s\S]*\["Use", "\/use"\]/,
  );

  // Theme toggle
  assert.match(themeToggle, /kieran-theme/);
  assert.match(themeToggle, /theme-icon-moon/);
  assert.match(themeToggle, /theme-icon-sun/);

  // Minimal line-free footer
  assert.match(footer, /© Kieran Wang/);

  // Wide breakout 4-photo strip with generous spacing and zero overlap
  assert.match(photoStrip, /max-w-\[960px\]/);
  assert.match(photoStrip, /grid-cols-2 sm:grid-cols-4 gap-3\.5 sm:gap-6 md:gap-7/);
  assert.match(photoStrip, /aspect-\[9\/10\]/);
  assert.match(photoStrip, /photo-lightbox/);
  assert.match(photoStrip, /photo-lightbox-close/);
  assert.match(photoStrip, /onTouchStart/);
  assert.doesNotMatch(photoStrip, /-mr-/);

  // Projects: antfu.me-style bare monochrome thin-line icon rows
  assert.match(projects, /getAllProjects/);
  assert.match(projects, /ProjectCard/);
  assert.match(projects, /<h1[\s\S]*>\s*Projects\s*<\/h1>/);
  assert.match(projects, /Nothing here yet\./);
  assert.match(projectCard, /proj-icon/);
  assert.match(projectCard, /strokeWidth:\s*1\.5/);
  assert.match(projectCard, /spotlight-row/);
  assert.doesNotMatch(projectCard, /squircle-emblem/);
  assert.match(projectAstroTheme, /href:\s*https:\/\/github\.com\/kieranwv\/astro-theme-vitesse/);
  assert.match(projectStarterCollective, /href:\s*https:\/\/github\.com\/starter-collective/);
  assert.match(projectAntdvPro, /href:\s*https:\/\/github\.com\/antdv-pro\/antdv-pro/);

  // Posts & Writing: line-free year-grouped index
  assert.match(posts, /getAllPosts/);
  assert.match(posts, /groupPostsByYear/);
  assert.match(posts, /isEmptyEntryList/);
  assert.match(posts, /<h1[\s\S]*>\s*Blog\s*<\/h1>/);
  assert.match(entryList, /post-group/);
  assert.match(entryList, /post-year/);
  assert.match(entryList, /post-list spotlight-group/);
  assert.match(entryList, /formatShortDate/);
  assert.match(entryList, /Nothing here yet\./);
  assert.match(postPage, /generateStaticParams/);
  assert.match(postPage, /posts\.length > 0[\s\S]*\[\{ slug: "_" \}\]/);
  assert.match(postPage, /renderPost/);
  assert.match(postPage, /MarkdownArticle/);
  assert.match(postsLib, /readMarkdownCollection\("posts"\)/);
  assert.match(markdownLib, /gray-matter/);
  assert.match(markdownLib, /marked/);
  assert.match(markdownLib, /formatShortDate/);
  assert.match(markdownLib, /icon:\s*optionalString\(data\.icon\)/);
  assert.match(juejinPost, /tag: 掘金/);
  assert.match(juejinPost, /redirect: https:\/\/juejin\.cn\/post\/7529430220152406042/);

  // Talks
  assert.match(talks, /getAllTalks/);
  assert.match(talks, /isEmptyEntryList/);
  assert.match(talks, /<h1[\s\S]*>\s*Talks\s*<\/h1>/);

  // Photos gallery & lightbox
  assert.match(photos, /getPhotos/);
  assert.match(photos, /PhotoGallery/);
  assert.match(photos, /Nothing here yet\./);
  assert.doesNotMatch(photos, /<h1/);
  assert.match(styles, /\.photo-grid[\s\S]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(styles, /\.photo-frame[\s\S]*aspect-ratio:\s*1/);
  assert.match(gallery, /photo-grid/);
  assert.match(gallery, /photo-lightbox/);
  assert.match(gallery, /photo-lightbox-dismiss/);
  assert.doesNotMatch(gallery, /target="_blank"/);

  // Uses page & content intact
  assert.match(uses, /getUses/);
  assert.match(uses, /uses-title/);
  assert.match(useList, /tonal-card/);
  assert.match(usesContent, /https:\/\/github\.com\/kieranwv\/use/);
  assert.match(usesContent, /https:\/\/antfu\.me\/use/);
  assert.match(usesContent, /MacBook Air M1 16GB/);
  assert.match(usesContent, /NuPhy Node 75/);
  assert.match(usesContent, /Nikon Z fc/);
  assert.match(usesContent, /https:\/\/cursor\.com/);
  assert.match(usesContent, /One Dark Pro/);
  assert.match(usesContent, /Monaspace Argon/);
  assert.match(usesContent, /scrcpy/);

  // Layout & SEO & theme init
  assert.match(layout, /suppressHydrationWarning/);
  assert.match(layout, /kieran-theme/);
  assert.match(layout, /#fcfcfc/);
  assert.match(layout, /#09090b/);
  assert.match(layout, /Kieran Wang — Design is how it works/);
  assert.match(layout, /https:\/\/kieran\.wang/);
  assert.match(layout, /application\/ld\+json/);
  assert.match(layout, /canonical/);
  assert.match(layout, /summary_large_image/);

  // Styles: neutral monochrome light/dark tokens + liquid glass + accessibility
  assert.match(styles, /--kw-bg:\s*#fcfcfc/);
  assert.match(styles, /\[data-theme="dark"\][\s\S]*--kw-bg:\s*#09090b/);
  assert.match(styles, /overflow-x:\s*clip/);
  assert.match(styles, /\.liquid-glass/);
  assert.match(styles, /\.site-header[\s\S]*background:\s*transparent/);
  assert.match(styles, /\.signature-ink[\s\S]*stroke-width:\s*2\.8/);
  assert.match(styles, /animation:\s*signature-draw 1\.8s[^;]*forwards/);
  assert.doesNotMatch(styles, /signature-draw[^;]*infinite/);
  assert.doesNotMatch(styles, /transition:\s*all/);
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /prefers-reduced-transparency/);
  assert.match(styles, /prefers-contrast:\s*more/);
  assert.match(styles, /@plugin "@tailwindcss\/typography"/);

  // Icon, manifest, robots, sitemap, build config, license
  assert.match(icon, /stroke="#696d6b"/);
  assert.doesNotMatch(icon, /<rect/);
  assert.match(manifest, /manifest\(\): MetadataRoute\.Manifest/);
  assert.match(robots, /sitemap\.xml/);
  assert.match(sitemap, /changeFrequency: "monthly"/);
  assert.match(sitemap, /\/talks/);
  assert.match(sitemap, /\/photos/);
  assert.match(sitemap, /\/use/);
  assert.match(sitemap, /getRenderablePosts/);
  assert.match(sitemap, /getRenderableTalks/);
  assert.match(packageJson, /"build": "next build"/);
  assert.match(packageJson, /"build:vinext": "vinext build"/);
  assert.match(netlify, /command = "pnpm build"/);
  assert.match(netlify, /publish = "out"/);
  assert.match(license, /Attribution-NonCommercial-ShareAlike 4\.0 International/);
});

/* ============================================================================
   STATIC ROUTE EMISSION
   ----------------------------------------------------------------------------
   GitHub Pages has no server-side rewrite. The 404.html bounce makes deep links
   work for humans, but the response status is still 404 — and Googlebot will not
   index a URL that returns 404, so clean paths alone win nothing for SEO.

   This script copies the built index.html to dist/<route>/index.html for every
   route. GitHub Pages then serves /platform/ from /platform/index.html with a
   200, so each route is a genuinely indexable URL that also carries its own
   title, description and canonical in the static HTML — before React runs.

   Keep ROUTES in sync with PAGE_META in src/components/SeoGeoMetadata.tsx.
   ========================================================================== */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const ORIGIN = 'https://www.inshira.co.uk';

const ROUTES = [
  { path: 'solutions/plant-managers', title: 'Plant managers | Inshira Technologies', description: 'What can we change next shift?' },
  { path: 'solutions/ci-engineers', title: 'CI engineers | Inshira Technologies', description: 'Did the change actually help?' },
  { path: 'solutions/operations-directors', title: 'Operations directors | Inshira Technologies', description: 'Which improvement is worth funding?' },
  { path: 'projects', title: 'Projects in progress | Industrial AI tools | Inshira', description: 'Explore small AI projects for production, energy and stock control, with examples for manufacturers in Bangladesh and Vietnam.' },
  { path: 'advanced-manufacturing', title: 'Advanced Manufacturing | Digital Transformation | Inshira', description: 'Plan and deliver your next factory transformation with Inshira, from connecting existing production data to rolling out proven workflow improvements.' },
  { path: 'platform',     title: 'How Inshira Works | Operational Intelligence',        description: 'See how job records and shift notes help your team choose and test a change.' },
  { path: 'solutions',    title: 'Factory Problems | Inshira',  description: 'Find a starting point for recurring delays, wasted material and late orders.' },
  { path: 'industries',   title: 'Manufacturing Industry Examples | Inshira',                 description: 'See where to look for lost time in machining, plastics and assembly.' },
  { path: 'case-studies', title: 'Manufacturing Case Studies | Inshira',   description: 'See how a production review identified a possible gain at a UK electrical manufacturer.' },
  { path: 'resources',    title: 'Knowledge Hub | Guides, Articles and FAQs | Inshira',      description: 'Educational resources on operational intelligence, reducing downtime, and cutting material scrap in SME manufacturing.' },
  { path: 'about',        title: 'About Inshira | Our People, Research and Mission',         description: 'Inshira Technologies is a UK specialist AI platform for manufacturing diagnostics, built by industrial engineers with aerospace, automotive and defence delivery experience.' },
  { path: 'contact',      title: 'Request a Diagnostic | Contact Inshira',                   description: 'Tell us about your process and we will show you what to fix. Book an operational diagnostic session with the Inshira team.' },
];

const shell = readFileSync(join(DIST, 'index.html'), 'utf8');

const swapTag = (html, pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`prerender: pattern not found -> ${pattern}`);
  return html.replace(pattern, replacement);
};

/* ----------------------------------------------------------------------------
   ARTICLE PERMALINKS

   Knowledge Hub articles live at /resources/<slug>. They are the pages most
   likely to be shared, and social crawlers do NOT execute JavaScript: LinkedIn,
   Slack and X read the raw HTML only. Without a prerendered file per article,
   every share would fall back to the generic site title, description and image
   no matter which article was linked.

   Article copy is the single source of truth in src/data.ts, so it is parsed
   here rather than duplicated — a stale copy of a headline is worse than none.
   -------------------------------------------------------------------------- */
const dataSrc = readFileSync(join('src', 'data.ts'), 'utf8');

const field = (block, name) => {
  const m = block.match(new RegExp(`\\n\\s{4}${name}:\\s*'((?:[^'\\\\]|\\\\.)*)'`));
  return m ? m[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\') : null;
};

const postBlocks = dataSrc
  .slice(dataSrc.indexOf('export const BLOG_POSTS'), dataSrc.indexOf('export const CASE_STUDIES'))
  .split(/\n  \{\n/)
  .slice(1);

const ARTICLES = postBlocks
  .map((block) => ({
    slug: field(block, 'slug'),
    title: field(block, 'metaTitle'),
    description: field(block, 'metaDescription'),
    image: field(block, 'image'),
    lastmod: field(block, 'dateModifiedISO'),
  }))
  .filter((a) => a.slug && a.title && a.description);

if (ARTICLES.length === 0) {
  throw new Error('prerender: parsed 0 articles from src/data.ts — check the BLOG_POSTS shape');
}

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/* ----------------------------------------------------------------------------
   CANONICAL URL FORM

   GitHub Pages serves /platform from /platform/index.html, and to do that it
   301-redirects /platform -> /platform/. A canonical pointing at the non-slash
   form therefore tells Google "the definitive version of this page is a URL
   that redirects somewhere else". Search Console flagged exactly that on
   /resources/why-bi-is-not-enough: "Page is not indexed: Page with redirect".

   So directory-backed routes canonicalise WITH the trailing slash — the URL
   that actually returns 200. Real files (privacy.html) have no directory index
   and must NOT gain one, and the root is already correct.
   -------------------------------------------------------------------------- */
const canonicalUrl = (path) => {
  if (path === '') return `${ORIGIN}/`;
  if (path.includes('.')) return `${ORIGIN}/${path}`;
  return `${ORIGIN}/${path}/`;
};

const emit = ({ path, title, description, image, type }) => {
  const url = canonicalUrl(path);
  let html = shell;

  html = swapTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = swapTag(html, /(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`);
  html = swapTag(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = swapTag(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  html = swapTag(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${escapeAttr(title)}$2`);
  html = swapTag(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`);
  html = swapTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${escapeAttr(title)}$2`);
  html = swapTag(html, /(<meta name="twitter:description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`);
  if (type) {
    html = swapTag(html, /(<meta property="og:type" content=")[^"]*(")/, `$1${type}$2`);
  }
  if (image) {
    html = swapTag(html, /(<meta property="og:image" content=")[^"]*(")/, `$1${image}$2`);
    html = swapTag(html, /(<meta name="twitter:image" content=")[^"]*(")/, `$1${image}$2`);
  }

  mkdirSync(join(DIST, path), { recursive: true });
  writeFileSync(join(DIST, path, 'index.html'), html);
};

let count = 0;
for (const route of ROUTES) {
  emit({ path: route.path, title: route.title, description: route.description });
  count++;
}

let articleCount = 0;
for (const article of ARTICLES) {
  emit({
    path: `resources/${article.slug}`,
    title: article.title,
    description: article.description,
    image: article.image,
    type: 'article',
  });
  articleCount++;
}

/* ----------------------------------------------------------------------------
   SITEMAP

   Generated rather than hand-maintained. A sitemap that has to be edited by
   hand is the step everyone forgets, and a missing entry means Google may
   simply never discover a new article. Because this runs off the same ROUTES
   list and the same src/data.ts as the pages above, the sitemap cannot drift
   out of step with what was actually built.

   lastmod for articles comes from dateModifiedISO, so editing an article
   updates its date honestly. Static pages carry fixed dates below — deliberately
   NOT the build date, because stamping "changed today" on every page at every
   deploy is a false signal and crawlers learn to ignore it.
   -------------------------------------------------------------------------- */
const SITEMAP_META = {
  'solutions/plant-managers': { lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.7' },
  'solutions/ci-engineers': { lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.7' },
  'solutions/operations-directors': { lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.7' },
  '':             { lastmod: '2026-08-05', changefreq: 'weekly',  priority: '1.0' },
  projects: { lastmod: '2026-12-17', changefreq: 'monthly', priority: '0.7' },
  'advanced-manufacturing': { lastmod: '2026-12-16', changefreq: 'monthly', priority: '0.8' },
  'platform':     { lastmod: '2026-08-05', changefreq: 'monthly', priority: '0.9' },
  'solutions':    { lastmod: '2026-08-05', changefreq: 'monthly', priority: '0.9' },
  'industries':   { lastmod: '2026-08-05', changefreq: 'monthly', priority: '0.8' },
  'case-studies': { lastmod: '2026-08-05', changefreq: 'monthly', priority: '0.8' },
  'resources':    { lastmod: '2026-08-05', changefreq: 'weekly',  priority: '0.9' },
  'about':        { lastmod: '2026-08-05', changefreq: 'monthly', priority: '0.7' },
  'contact':      { lastmod: '2026-08-05', changefreq: 'monthly', priority: '0.8' },
  'privacy.html': { lastmod: '2026-03-18', changefreq: 'yearly',  priority: '0.3' },
  'terms.html':   { lastmod: '2026-03-18', changefreq: 'yearly',  priority: '0.3' },
};

/* Same URL form as the canonical tags above. A sitemap that lists the
   redirecting variant asks Google to crawl a redirect on every entry. */
const urlEntry = (path, meta) =>
  `  <url><loc>${canonicalUrl(path)}</loc><lastmod>${meta.lastmod}</lastmod>` +
  `<changefreq>${meta.changefreq}</changefreq><priority>${meta.priority}</priority></url>`;

const sitemapUrls = [
  urlEntry('', SITEMAP_META['']),
  urlEntry('news-media', {lastmod: '2026-10-17', changefreq: 'monthly', priority: '0.7'}),
  ...ROUTES.map((r) => urlEntry(r.path, SITEMAP_META[r.path])),
  ...ARTICLES.map((a) =>
    urlEntry(`resources/${a.slug}`, {
      lastmod: a.lastmod || SITEMAP_META['resources'].lastmod,
      changefreq: 'monthly',
      priority: '0.8',
    })
  ),
  urlEntry('privacy.html', SITEMAP_META['privacy.html']),
  urlEntry('terms.html', SITEMAP_META['terms.html']),
];

const missingMeta = ROUTES.filter((r) => !SITEMAP_META[r.path]).map((r) => r.path);
if (missingMeta.length) {
  throw new Error(`prerender: no SITEMAP_META for route(s): ${missingMeta.join(', ')}`);
}

writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<!--
  GENERATED FILE — do not edit by hand.
  Produced by scripts/prerender.mjs from the ROUTES list and src/data.ts on
  every build. To add an article, add it to BLOG_POSTS in src/data.ts; it will
  appear here automatically.
-->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join('\n')}
</urlset>
`
);

console.log(
  `prerender: emitted ${count} static routes, ${articleCount} article permalinks, ` +
    `sitemap with ${sitemapUrls.length} URLs`
);

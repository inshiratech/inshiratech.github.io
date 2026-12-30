import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, ExternalLink, Search } from 'lucide-react';
import { BLOG_POSTS, FAQS } from '../data/inshiraData';
import { BlogPost } from '../types';

const releaseCategory = 'Events & Press Releases';
const releases = [
  {
    chapter: 2,
    title: 'Making Invisible Impacts Visible',
    venue: 'Barclays Innovation Hub',
    date: '16 November 2026',
    photo: '/news-media/cliform-chapter-2/group-photo.jpg',
  },
  {
    chapter: 1,
    title: 'Building Climate Solutions That Industry Wants',
    venue: 'NatWest Accelerator',
    date: '27 July 2026',
    photo: '/news-media/cliform-chapter-1/group-photo.jpg?v=2',
  },
];

interface KnowledgeHubProps {
  activeSlug?: string | null;
  onNavigate: (path: string) => void;
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[2] && match[3]) {
      parts.push(
        <a
          key={keyIdx++}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-forest underline underline-offset-2 hover:text-ink"
        >
          {match[2]}
        </a>
      );
    } else if (match[4]) {
      parts.push(
        <strong key={keyIdx++} className="font-semibold text-ink">
          {match[4]}
        </strong>
      );
    } else if (match[5]) {
      parts.push(
        <em key={keyIdx++} className="italic text-muted">
          {match[5]}
        </em>
      );
    } else if (match[6]) {
      parts.push(
        <code
          key={keyIdx++}
          className="rounded bg-mint-raised px-1.5 py-0.5 font-mono text-xs text-forest"
        >
          {match[6]}
        </code>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function AuthorPhotos({ post }: { post: BlogPost }) {
  return (
    <span className="inline-flex shrink-0 items-center -space-x-2">
      {[post.author, ...(post.coAuthors ?? [])].map(author => (
        <img key={author.name} src={author.avatar} alt="" width={28} height={28}
          decoding="async" className="size-7 rounded-full border-2 border-paper object-cover object-top" />
      ))}
    </span>
  );
}

function MarkdownBody({ content }: { content: string }) {
  const blocks = content.trim().split(/\n\s*\n/);

  return (
    <div className="space-y-5 text-base leading-relaxed text-muted">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed || trimmed === '---') {
          return <hr key={idx} className="border-line my-6" />;
        }

        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={idx} className="pt-4 font-display text-xl font-bold text-ink sm:text-2xl">
              {renderInlineMarkdown(trimmed.slice(4))}
            </h3>
          );
        }

        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={idx} className="pt-5 font-display text-2xl font-bold text-ink sm:text-3xl">
              {renderInlineMarkdown(trimmed.slice(3))}
            </h2>
          );
        }

        // Markdown table
        if (trimmed.startsWith('|')) {
          const rows = trimmed.split('\n').filter((r) => r.trim().startsWith('|'));
          if (rows.length >= 2) {
            const parseRow = (row: string) =>
              row
                .split('|')
                .slice(1, -1)
                .map((cell) => cell.trim());
            const headers = parseRow(rows[0]);
            const bodyRows = rows.slice(2).map(parseRow);
            return (
              <div key={idx} className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-mint-raised text-ink">
                    <tr>
                      {headers.map((h, hIdx) => (
                        <th key={hIdx} className="border-b border-line px-4 py-3 font-semibold">
                          {renderInlineMarkdown(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-paper">
                    {bodyRows.map((cells, rIdx) => (
                      <tr key={rIdx}>
                        {cells.map((c, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 text-muted">
                            {renderInlineMarkdown(c)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
        }

        // Unordered list
        if (trimmed.split('\n').every((l) => l.trim().startsWith('* ') || l.trim().startsWith('- '))) {
          const items = trimmed.split('\n').map((l) => l.trim().slice(2));
          return (
            <ul key={idx} className="list-disc space-y-2 pl-6">
              {items.map((item, iIdx) => (
                <li key={iIdx}>{renderInlineMarkdown(item)}</li>
              ))}
            </ul>
          );
        }

        // Ordered list
        if (trimmed.split('\n').every((l) => /^\d+\.\s/.test(l.trim()))) {
          const items = trimmed.split('\n').map((l) => l.trim().replace(/^\d+\.\s/, ''));
          return (
            <ol key={idx} className="list-decimal space-y-2 pl-6">
              {items.map((item, iIdx) => (
                <li key={iIdx}>{renderInlineMarkdown(item)}</li>
              ))}
            </ol>
          );
        }

        return <p key={idx}>{renderInlineMarkdown(trimmed)}</p>;
      })}
    </div>
  );
}

export default function KnowledgeHubPage({ activeSlug, onNavigate }: KnowledgeHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedPost: BlogPost | undefined = useMemo(
    () => (activeSlug ? BLOG_POSTS.find((p) => p.slug === activeSlug) : undefined),
    [activeSlug]
  );

  const categories = useMemo(
    () => ['All', releaseCategory, ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))],
    []
  );

  const matchingReleases = releases.filter(({ chapter, title, date, venue }) => {
    if (selectedCategory !== 'All' && selectedCategory !== releaseCategory) return false;
    const description = `Climate Intelligence Forum CLIFORM Chapter ${chapter} ${title} ${venue} ${date} London Dr Mohammad Harris News & Media ${releaseCategory}`;
    return description.toLowerCase().includes(searchQuery.trim().toLowerCase());
  });

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catMatch = selectedCategory === 'All' || post.category === selectedCategory;
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  if (selectedPost) {
    const liveUrl = `https://www.inshira.co.uk/resources/${selectedPost.slug}/`;
    const authorLine = selectedPost.coAuthors?.length
      ? `${selectedPost.author.name} & ${selectedPost.coAuthors.map((c) => c.name).join(' & ')}`
      : selectedPost.author.name;

    return (
      <article className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <a
            href="/resources/"
            onClick={(e) => go(e, '/resources/')}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-forest transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Knowledge Hub
          </a>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:underline"
          >
            Live article URL on inshira.co.uk
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>

        <header className="space-y-4">
          <p className="text-sm text-forest">
            {selectedPost.category} · {selectedPost.publishDate} · {selectedPost.readingTime}
          </p>
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
            {selectedPost.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted">{selectedPost.excerpt}</p>
          <p className="border-t border-line pt-4 text-sm text-muted">
            <AuthorPhotos post={selectedPost} /> Written by <strong className="text-ink">{authorLine}</strong>
            {selectedPost.author.credentials ? ` · ${selectedPost.author.credentials}` : ''}
          </p>
        </header>

        <div className="rounded-3xl border border-line bg-mint p-6 sm:p-10">
          <MarkdownBody content={selectedPost.content} />
        </div>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-mint p-6">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-ink">
              Review a recurring problem on your line
            </h2>
            <p className="text-sm text-muted">
              Start with records you already keep—no new sensors required.
            </p>
          </div>
          <a
            href="/contact/"
            onClick={(e) => go(e, '/contact/')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-[#041019] hover:bg-[#4ADE80] transition-colors whitespace-nowrap"
          >
            Book a diagnostic
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </section>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-5 border-b border-line pb-10">
        <p className="font-mono text-xs font-semibold text-forest">
          Knowledge Hub
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          Factory guides and industry events
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">
          Explore practical guides for factory teams and catch up on Inshira’s Climate Intelligence Forum.
        </p>
      </header>

      {/* Filter & Search Bar */}
      <section className="space-y-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div role="tablist" aria-label="Article categories" className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                    : 'border-line bg-mint text-muted hover:border-line hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <label htmlFor="hub-search" className="sr-only">
              Search guides and press releases
            </label>
            <input
              id="hub-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides and events…"
              className="min-h-[42px] w-full rounded-xl border border-line bg-mint pl-10 pr-4 text-sm text-ink placeholder-slate-400 focus:border-[#22C55E] focus:outline-none"
            />
          </div>
        </div>

        {matchingReleases.length > 0 && (
          <section aria-labelledby="hub-events" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="hub-events" className="font-display text-2xl font-bold text-ink">
                {releaseCategory}
              </h2>
              <a href="/news-media/" className="inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline">
                All News &amp; Media <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {matchingReleases.map(({ chapter, title, venue, date, photo }) => (
                <a
                  key={chapter}
                  href={`/news-media/cliform-chapter-${chapter}/`}
                  className="group flex flex-col gap-4 rounded-2xl border border-line bg-white/50 p-4 transition-colors hover:border-forest sm:flex-row sm:items-center"
                >
                  <img src={photo} alt="" className="w-full rounded-xl sm:w-36 lg:w-44" />
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-forest">CLIFORM · Chapter {chapter}</p>
                    <h3 className="font-display text-lg font-bold leading-snug text-ink group-hover:text-forest">{title}</h3>
                    <p className="text-sm text-muted">{venue} · {date}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-forest group-hover:underline">
                      Read press release <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Articles Grid */}
        {filteredPosts.length === 0 && matchingReleases.length === 0 && (
          <div className="rounded-2xl border border-line bg-mint p-10 text-center">
            <p className="text-sm text-muted">No results found. Try another search or category.</p>
          </div>
        )}
        {filteredPosts.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => {
              const liveUrl = `https://www.inshira.co.uk/resources/${post.slug}/`;
              return (
                <article
                  key={post.id}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-mint p-6 hover:border-[#22C55E]/60 transition-colors"
                >
                  <div className="space-y-3">
                    <p className="text-xs text-forest">
                      {post.category} · {post.readingTime}
                    </p>
                    <h2 className="font-display text-xl font-bold leading-snug text-ink">
                      <a
                        href={`/resources/${post.slug}/`}
                        onClick={(e) => go(e, `/resources/${post.slug}/`)}
                        className="hover:text-forest transition-colors"
                      >
                        {post.title}
                      </a>
                    </h2>
                    <p className="text-sm leading-relaxed text-muted line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-line pt-4">
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <AuthorPhotos post={post} />
                      <span>{post.author.name}
                      {post.coAuthors?.length
                        ? ` & ${post.coAuthors.map((c) => c.name).join(' & ')}`
                        : ''}{' '}
                      · {post.publishDate}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={`/resources/${post.slug}/`}
                        onClick={(e) => go(e, `/resources/${post.slug}/`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
                      >
                        Read guide
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live article ${post.title} on inshira.co.uk`}
                        className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink"
                      >
                        Live URL
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* FAQs Section */}
      <section className="space-y-6 rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-forest">Frequently Asked Questions</p>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Technical and practical questions
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-line bg-paper p-5"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-3 text-left"
                >
                  <span className="font-display text-base font-bold text-ink">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`mt-0.5 shrink-0 text-muted transition-transform ${
                      isOpen ? 'rotate-180 text-forest' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
}

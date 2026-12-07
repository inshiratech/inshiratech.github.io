import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { HARRIS_LINKEDIN } from '../identity';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const STORY_CHAPTERS = [
  {
    title: 'What we saw',
    subtitle: 'The end of a shift',
    text: 'Supervisors were piecing together reports after the shift had finished.',
    subtext: 'By the time the delay showed up on paper, the chance to fix it that day had passed.',
  },
  {
    title: 'Where the answer was',
    subtitle: 'Records people already kept',
    text: 'A job sheet held the timings. A shift note explained why the line waited.',
    subtext: 'Together they told a story neither record could tell on its own.',
  },
  {
    title: 'What was missing',
    subtitle: 'The next decision',
    text: 'A chart could show that output had fallen.',
    subtext: 'The team still needed to know which problem to tackle first.',
  },
  {
    title: 'Why we built Inshira',
    subtitle: 'A tool for the shift team',
    text: 'We wanted manufacturers to be able to use those records alongside the knowledge of the people doing the work.',
    subtext: 'That became Inshira: a product for finding losses, testing changes, and checking what lasts.',
  },
];

const NAME_NODES = [
  {
    id: 'understanding',
    label: 'Expanding Understanding',
    definition:
      'Translating abstract PLC micro-currents and fragmented ERP batches into a unified, readable timeline.',
    visualText: 'Siloed logs → Actionable causal timeline',
  },
  {
    id: 'possibilities',
    label: 'Expanding Possibilities',
    definition:
      'Opening access to continuous improvement strategies without enterprise software budgets or plant shutdowns.',
    visualText: 'Zero-hardware overlay · Works alongside core systems',
  },
  {
    id: 'potential',
    label: 'Expanding Operational Potential',
    definition: 'Finding where existing equipment already has time available for more work.',
    visualText: 'Capacity recovery & waste prevention',
  },
  {
    id: 'human',
    label: 'Expanding Human Capability',
    definition:
      'Supporting operators and engineers with explainable evidence that respects floor knowledge.',
    visualText: 'Shift-team-led trials & repeatable routines',
  },
];

interface TeamMember {
  name: string;
  role: string;
  group: string;
  tagline: string;
  experience: string;
  passion: string;
  story: string;
  photo: string;
  initials: string;
  linkedin?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Dr. Mohammad Harris',
    role: 'Managing Director & Founder',
    group: 'Core Leadership',
    tagline: 'Sustainable manufacturing, AI, and engineering leadership.',
    experience:
      'PhD, MRes, BEng (Hons), FHEA, MIET. Published across circular manufacturing, agile manufacturing, and machine learning for thermal and production systems.',
    passion: 'Making stage-level loss diagnostics accessible to manufacturers without enterprise budgets.',
    story:
      'Inshira grew out of peer-reviewed research into circular manufacturing and machine learning for production systems, applied to the SMEs that rarely get access to it.',
    photo: '/assets/FLARE%202026%20051.JPG',
    initials: 'MH',
    linkedin: HARRIS_LINKEDIN,
  },
  {
    name: 'Dr. Saed Hussain',
    role: 'Fractional CTO',
    group: 'Core Leadership',
    tagline: 'Advises on AI and optimisation.',
    experience:
      'PhD, BEng (Hons). Applied AI and optimisation across defence, aerospace, and enterprise software.',
    passion: 'Optimisation methods that hold up against messy real-world industrial data.',
    story: 'Advises on the causal and optimisation methods behind Inshira’s diagnostics.',
    photo: '/assets/saed.jpeg',
    initials: 'SH',
  },
  {
    name: 'Fatema Tuj Jahura',
    role: 'Executive Assistant & Operations Support',
    group: 'Operations & Growth',
    tagline: 'Supports operations, coordination, and execution.',
    experience: 'MSc, BSc. Coordinates day-to-day operations and delivery across the business.',
    passion: 'Keeping delivery organised so engineering work reaches manufacturers on time.',
    story: 'Holds the operational thread across projects, partners, and programmes.',
    photo: '/assets/fatema.jpeg',
    initials: 'FJ',
  },
  {
    name: 'Van Nguyen',
    role: 'Market Development Lead (Vietnam)',
    group: 'Operations & Growth',
    tagline: 'Leads market development and manufacturer engagement.',
    experience:
      'MSc, BSc. Builds manufacturer relationships and market presence across Vietnam and the wider region.',
    passion: 'Bringing loss diagnostics to fast-growing manufacturing bases in South East Asia.',
    story: 'Connects Inshira’s diagnostics work to manufacturers operating in high-growth export markets.',
    photo: '/assets/van.jpeg',
    initials: 'VN',
  },
  {
    name: 'Professor Hongwei Wu',
    role: 'University of Hertfordshire',
    group: 'Advisory Board',
    tagline: 'Advises on sustainable manufacturing and energy systems.',
    experience:
      'FIMechE, FRAeS, FEI. Research leadership in thermal engineering, energy systems, and sustainable manufacturing.',
    passion: 'Grounding industrial software in validated engineering science.',
    story: 'Co-author on the SHIF Framework work underpinning Inshira’s approach to circular manufacturing.',
    photo: '/assets/hwu.jpg',
    initials: 'HW',
  },
  {
    name: 'Puja Hazlehurst',
    role: 'Ex-Caeli Nova & Rolls-Royce',
    group: 'Advisory Board',
    tagline: 'Advises on product engineering and scale.',
    experience:
      'FIMechE, CEng, MEng. Product engineering leadership across aerospace and advanced manufacturing.',
    passion: 'Turning engineering prototypes into products that scale.',
    story: 'Advises on productisation and the engineering discipline needed to scale reliably.',
    photo: '/assets/Puja.jpg',
    initials: 'PH',
  },
];

const PUBLICATIONS = [
  {
    title: 'SHIF Framework — Circular Manufacturing in Heat Sink Development',
    citation: 'Harris & Wu, Journal of Cleaner Production, 2025',
    doi: 'https://doi.org/10.1016/j.jclepro.2025.146731',
  },
  {
    title: 'Agile manufacturing and machine learning for heat transfer',
    citation: 'Harris, Babar & Wu, International Journal of Heat and Mass Transfer, 2024',
    doi: 'https://doi.org/10.1016/j.ijheatmasstransfer.2024.126581',
  },
  {
    title: 'Design for manufacturing, numerical simulation, and machine learning',
    citation: 'Harris, Wu et al., Thermal Science and Engineering Progress, 2024',
    doi: 'https://doi.org/10.1016/j.tsep.2024.102606',
  },
  {
    title: 'Engine Mass Airflow Sensor Production via TQM, TPM, and Machine Learning',
    citation: 'Harris, Operations Research Forum, 2021',
    doi: 'https://doi.org/10.1007/s43069-021-00102-y',
  },
  {
    title: 'Integration of Industry 4.0 and IoT in the Automotive Sectors',
    citation: 'Harris, Ndiaye & Farrell, SAE Technical Paper, 2020',
    doi: 'https://doi.org/10.4271/2020-01-5079',
  },
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeNameNode, setActiveNameNode] = useState(0);
  const [expandedMember, setExpandedMember] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="mx-auto max-w-7xl space-y-20 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="space-y-5 border-b border-line pb-10">
        <p className="font-mono text-xs font-semibold text-forest">About Inshira Technologies</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          The people and story behind Inshira
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          We build operational intelligence software for manufacturers. It brings the records you already keep together with what your shift team knows.
        </p>
      </header>

      {/* Chapter I: Origin Story */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-forest">Our story</p>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Born from floor friction
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div role="tablist" aria-label="Story chapters" className="flex flex-col gap-2.5 lg:col-span-4">
            {STORY_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.title}
                type="button"
                role="tab"
                aria-selected={activeChapter === idx}
                onClick={() => setActiveChapter(idx)}
                className={`flex min-h-[48px] items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                  activeChapter === idx
                    ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                    : 'border-line bg-mint text-muted hover:border-line hover:text-ink'
                }`}
              >
                <span className="font-mono text-xs font-bold tabular-nums">0{idx + 1}</span>
                <span className="font-display text-sm font-bold">{chap.title}</span>
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="flex flex-col justify-between rounded-2xl border border-line bg-mint p-6 sm:p-10 lg:col-span-8"
          >
            <div className="space-y-4">
              <p className="font-mono text-xs font-semibold text-forest">
                {STORY_CHAPTERS[activeChapter].subtitle}
              </p>
              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {STORY_CHAPTERS[activeChapter].title}
              </h3>
              <p className="text-lg font-medium leading-relaxed text-muted">
                {STORY_CHAPTERS[activeChapter].text}
              </p>
              <p className="text-sm leading-relaxed text-muted">
                {STORY_CHAPTERS[activeChapter].subtext}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
              <span className="font-mono tabular-nums">
                Chapter 0{activeChapter + 1} of 04
              </span>
              <button
                type="button"
                onClick={() => setActiveChapter((prev) => (prev + 1) % STORY_CHAPTERS.length)}
                className="inline-flex items-center gap-1.5 font-semibold text-forest hover:underline"
              >
                Next chapter
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Name Story (On About Only) */}
      <section className="rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs font-semibold text-forest">The origin story</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              The meaning behind our name
            </h2>
            <p className="text-base leading-relaxed text-muted">
              <strong className="text-ink">“Inshira”</strong> is inspired by the Arabic word for expansion. It represents expanding understanding, expanding possibilities, expanding operational potential, and expanding human capability through technology.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              For us, expansion means giving the people who run a factory more room to act on what they already know.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div role="tablist" aria-label="Meaning of Inshira" className="grid gap-2.5 sm:grid-cols-2">
              {NAME_NODES.map((node, idx) => (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={activeNameNode === idx}
                  onClick={() => setActiveNameNode(idx)}
                  className={`min-h-[48px] rounded-xl border p-3.5 text-left text-sm font-semibold transition-colors ${
                    activeNameNode === idx
                      ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                      : 'border-line bg-paper text-muted hover:border-line hover:text-ink'
                  }`}
                >
                  {node.label}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="rounded-2xl border border-line bg-paper p-6">
              <h3 className="font-display text-lg font-bold text-forest">
                {NAME_NODES[activeNameNode].label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {NAME_NODES[activeNameNode].definition}
              </p>
              <p className="mt-3 border-t border-line pt-3 font-mono text-xs text-muted">
                {NAME_NODES[activeNameNode].visualText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Advisory Board (Photos on About Only) */}
      <section id="team" className="space-y-8">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-forest">Leadership & Advisers</p>
          <h2 className="font-display text-3xl font-bold text-ink">Meet the team</h2>
          <p className="max-w-2xl text-sm text-muted">
            Engineers, researchers, and operators building practical diagnostics for SME manufacturers.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => {
            const isExpanded = expandedMember === idx;
            const imgFailed = failedImages[idx];
            return (
              <div
                key={member.name}
                className="flex flex-col justify-between rounded-2xl border border-line bg-mint p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-paper">
                      {!imgFailed ? (
                        <img
                          src={member.photo}
                          alt={`${member.name}, ${member.role}`}
                          width={64}
                          height={64}
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [idx]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-forest">
                          {member.initials}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted">{member.group}</p>
                      <h3 className="font-display text-base font-bold text-ink">
                        {member.name}
                      </h3>
                      <p className="text-xs font-semibold text-forest">{member.role}</p>
                    </div>
                  </div>

                  <p className="text-sm italic text-muted">“{member.tagline}”</p>
                  <p className="text-xs leading-relaxed text-muted">{member.experience}</p>

                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
                    >
                      LinkedIn profile
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="mt-5 border-t border-line pt-3">
                  <button
                    type="button"
                    onClick={() => setExpandedMember(isExpanded ? null : idx)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between text-xs font-semibold text-muted hover:text-forest transition-colors"
                  >
                    <span>{isExpanded ? 'Hide background' : 'Read background'}</span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform ${isExpanded ? 'rotate-90 text-forest' : ''}`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="mt-3 space-y-2 rounded-xl border border-line bg-paper p-3.5 text-xs">
                      <div>
                        <p className="font-semibold text-forest">Focus</p>
                        <p className="mt-0.5 leading-relaxed text-muted">{member.passion}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-muted">Role at Inshira</p>
                        <p className="mt-0.5 leading-relaxed text-muted">{member.story}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Peer-reviewed research */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-forest">Evidence base</p>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Built on peer-reviewed research
          </h2>
        </div>

        <div className="divide-y divide-slate-800 rounded-2xl border border-line bg-mint">
          {PUBLICATIONS.map((paper) => (
            <a
              key={paper.doi}
              href={paper.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 p-5 hover:bg-mint-raised transition-colors"
            >
              <div>
                <p className="font-display text-sm font-bold text-ink group-hover:text-forest transition-colors">
                  {paper.title}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">{paper.citation}</p>
              </div>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="mt-1 shrink-0 text-forest"
              />
            </a>
          ))}
        </div>
      </section>

      <div className="text-center">
        <a
          href="/contact/"
          onClick={(e) => go(e, '/contact/')}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#22C55E] px-6 py-3 text-base font-bold text-[#041019] hover:bg-[#4ADE80] transition-colors"
        >
          Book a diagnostic
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

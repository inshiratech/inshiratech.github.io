import React from 'react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#040A14] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="font-display text-lg font-extrabold tracking-tight text-white hover:text-[#4ADE80] transition-colors"
            >
              Inshira Technologies
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Operational intelligence for SME manufacturers. Start with the records you already keep, keep your core systems, and begin without new sensors.
            </p>
            <div className="space-y-1 text-xs text-slate-400">
              <p>71-75 Shelton Street, London, WC2H 9JQ, UK</p>
              <p>
                <a href="mailto:info@inshira.co.uk" className="text-[#4ADE80] hover:underline">
                  info@inshira.co.uk
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 min-[420px]:grid-cols-2 sm:grid-cols-3 md:col-span-8">
            <div className="space-y-3">
              <h2 className="font-display text-xs font-semibold tracking-wide text-white">Product & Proof</h2>
              <ul className="space-y-2 text-sm">
                <li><a href="/platform/" onClick={(e) => go(e, '/platform/')} className="hover:text-[#4ADE80] transition-colors">Platform</a></li>
                <li><a href="/case-studies/" onClick={(e) => go(e, '/case-studies/')} className="hover:text-[#4ADE80] transition-colors">Case Studies</a></li>
                <li><a href="/projects/" onClick={(e) => go(e, '/projects/')} className="hover:text-[#4ADE80] transition-colors">Inshira Future Labs</a></li>
                <li><a href="/solutions/#industries" onClick={(e) => go(e, '/solutions/#industries')} className="hover:text-[#4ADE80] transition-colors">Industries</a></li>
                <li><a href="/resources/" onClick={(e) => go(e, '/resources/')} className="hover:text-[#4ADE80] transition-colors">Knowledge Hub</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xs font-semibold tracking-wide text-white">Solutions by Role</h2>
              <ul className="space-y-2 text-sm">
                <li><a href="/solutions/" onClick={(e) => go(e, '/solutions/')} className="hover:text-[#4ADE80] transition-colors">All Solutions</a></li>
                <li><a href="/solutions/plant-managers/" onClick={(e) => go(e, '/solutions/plant-managers/')} className="hover:text-[#4ADE80] transition-colors">Plant Managers</a></li>
                <li><a href="/solutions/ci-engineers/" onClick={(e) => go(e, '/solutions/ci-engineers/')} className="hover:text-[#4ADE80] transition-colors">CI Engineers</a></li>
                <li><a href="/solutions/operations-directors/" onClick={(e) => go(e, '/solutions/operations-directors/')} className="hover:text-[#4ADE80] transition-colors">Operations Directors</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xs font-semibold tracking-wide text-white">Company</h2>
              <ul className="space-y-2 text-sm">
                <li><a href="/about/" onClick={(e) => go(e, '/about/')} className="hover:text-[#4ADE80] transition-colors">About</a></li>
                <li><a href="/contact/" onClick={(e) => go(e, '/contact/')} className="hover:text-[#4ADE80] transition-colors">Book a Diagnostic</a></li>
                <li><a href="/news-media/" className="hover:underline">News &amp; Media</a></li>
                <li><a href="/privacy.html" className="hover:text-[#4ADE80] transition-colors">Privacy Policy</a></li>
                <li><a href="/terms.html" className="hover:text-[#4ADE80] transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Inshira Technologies Ltd. Registered in England & Wales.</p>
          <p>Read-only operational intelligence · Built for UK & European SME manufacturers</p>
        </div>
      </div>
    </footer>
  );
}

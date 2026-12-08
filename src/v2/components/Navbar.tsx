import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const PRIMARY_LINKS = [
  { label: 'Platform', href: '/platform/' },
  { label: 'Solutions', href: '/solutions/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Knowledge Hub', href: '/resources/' },
  { label: 'About', href: '/about/' },
];

const MOBILE_EXTRAS = [
  { label: 'Case Studies', href: '/case-studies/' },
  { label: 'Plant Managers', href: '/solutions/plant-managers/' },
  { label: 'CI Engineers', href: '/solutions/ci-engineers/' },
  { label: 'Operations Directors', href: '/solutions/operations-directors/' },
];

export default function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath === href || currentPath.startsWith(href);
  };

  return (
    <header className="v2-navigation sticky top-0 z-50 border-b border-line/80 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="min-w-0 flex flex-col gap-1 text-ink transition-colors hover:text-forest"
        >
          <span className="font-display text-lg font-extrabold leading-tight tracking-tight">Inshira Technologies</span>
          <span className="max-w-xs text-xs font-medium leading-snug text-[#bce2d1]">Making industrial AI practical for manufacturers</span>
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-4 xl:gap-7">
          {PRIMARY_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-forest' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#22C55E] transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact/"
            onClick={(e) => handleLinkClick(e, '/contact/')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-semibold text-[#041019] hover:bg-[#4ADE80] transition-colors whitespace-nowrap shrink-0"
          >
            Book a diagnostic
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-mint text-muted hover:border-line hover:text-ink lg:hidden"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-line bg-paper px-4 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {[...PRIMARY_LINKS, ...MOBILE_EXTRAS].map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-mint-raised text-forest'
                        : 'text-muted hover:bg-mint hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="/contact/"
                onClick={(e) => handleLinkClick(e, '/contact/')}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#22C55E] px-4 py-2.5 text-sm font-semibold text-[#041019] hover:bg-[#4ADE80] transition-colors"
              >
                Book a diagnostic
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

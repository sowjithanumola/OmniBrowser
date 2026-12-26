import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../config/release';

export type PageRoute = 'home' | 'privacy' | 'terms';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Features', sectionId: 'features' },
  { label: "What's New", sectionId: 'releases' },
  { label: 'Install', sectionId: 'install' },
  { label: 'About', sectionId: 'about' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigate('home', sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark and single-line wordmark */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onNavigate('home');
          }}
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#111827] whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={`${SITE_CONFIG.brand.fullName} home`}
        >
          <BrandMark className="w-7 h-7" />
          <span>{SITE_CONFIG.brand.name}</span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLinkClick(item.sectionId)}
              className={`nav-underline hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentRoute === 'home' ? '' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('download')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#0E7490] hover:bg-[#0B5E75] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Download
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-1"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLinkClick(item.sectionId)}
              className="w-full text-left px-2 py-2.5 text-sm font-medium text-slate-700 hover:text-[#111827] rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('download')}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#0E7490] hover:bg-[#0B5E75] rounded-md transition-colors cursor-pointer"
            >
              Download for Android
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

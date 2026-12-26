import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../config/release';
import type { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/80">
          {/* Brand Column */}
          <div className="lg:col-span-5 max-w-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#111827] cursor-pointer mb-4"
            >
              <BrandMark className="w-7 h-7" />
              <span>{SITE_CONFIG.brand.fullName}</span>
            </button>
            <p className="text-sm text-slate-600 leading-relaxed">
              {SITE_CONFIG.brand.description}
            </p>
          </div>

          {/* Product Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#111827] mb-3.5">Product</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'features')}
                  className="hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'showcase')}
                  className="hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Interface
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'download')}
                  className="hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Download
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'releases')}
                  className="hover:text-[#111827] transition-colors cursor-pointer"
                >
                  What's New
                </button>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#111827] mb-3.5">Resources</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'install')}
                  className="hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Install Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'about')}
                  className="hover:text-[#111827] transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.brand.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111827] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.brand.supportEmail}`}
                  className="hover:text-[#111827] transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#111827] mb-3.5">Legal and contact</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Terms of Use
                </button>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${SITE_CONFIG.brand.contactEmail}`}
                  className="font-mono text-xs text-slate-500 hover:text-[#0E7490] transition-colors"
                >
                  {SITE_CONFIG.brand.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-500">
          <p>
            © {year} {SITE_CONFIG.brand.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>Version {SITE_CONFIG.release.version}</span>
            <span aria-hidden="true">·</span>
            <span>Android APK Distribution</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

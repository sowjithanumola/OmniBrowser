import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Download,
  FileText,
  Globe,
  Lock,
  Monitor,
  Moon,
  Plus,
  RotateCw,
  Search,
  Share2,
  Shield,
  Smartphone,
  Sun,
  Tablet,
  Trash2,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../config/release';

type ScreenKey = 'start' | 'tabs' | 'reader' | 'privacy';

interface PreviewTab {
  id: string;
  title: string;
  domain: string;
  url: string;
  screen: ScreenKey;
}

const PREVIEW_TABS: PreviewTab[] = [
  {
    id: 'start',
    title: 'New Tab',
    domain: 'omni://start',
    url: 'omni://start',
    screen: 'start',
  },
  {
    id: 'reader',
    title: 'Web Standards Guide',
    domain: 'developer.docs',
    url: 'https://developer.docs/android-web-guide',
    screen: 'reader',
  },
  {
    id: 'privacy',
    title: 'Privacy & Data',
    domain: 'omni://privacy',
    url: 'omni://settings/privacy',
    screen: 'privacy',
  },
];

const SHOWCASE_SCREENS: {
  key: ScreenKey;
  label: string;
  title: string;
  description: string;
  urlLabel: string;
}[] = [
  {
    key: 'start',
    label: 'Start Page',
    title: 'A quiet starting point for every session',
    description:
      'Open a search query or tap one of your pinned bookmarks directly. No algorithm feeds, shopping carousels, or cluttered notifications.',
    urlLabel: 'omni://start',
  },
  {
    key: 'tabs',
    label: 'Tab Overview',
    title: 'Organized tabs built for thumb and tablet use',
    description:
      'Review every open page in a balanced visual grid. Switch directly to an active page, start a new tab, or clear finished sessions cleanly.',
    urlLabel: 'omni://tabs',
  },
  {
    key: 'reader',
    label: 'Article View',
    title: 'Comfortable typography for long reading',
    description:
      'Balanced line width, crisp text rendering, and quick access to zoom, find in page, and desktop site mode make technical docs easy to read.',
    urlLabel: 'https://developer.docs/android-web-guide',
  },
  {
    key: 'privacy',
    label: 'Privacy Controls',
    title: 'Clear local controls with zero guesswork',
    description:
      'Inspect cookies, site storage, browsing history, and cache from a single readable menu and clear what you do not want kept on your device.',
    urlLabel: 'omni://settings/privacy',
  },
];

function StartPageBody({ dark }: { dark: boolean }) {
  const surface = dark ? 'bg-[#161B22] border-white/10' : 'bg-[#F4F6F9] border-slate-200/80';
  const tile = dark
    ? 'bg-[#1F2630] border-white/10 text-slate-200 hover:bg-[#26303D]'
    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
  const textMuted = dark ? 'text-slate-400' : 'text-slate-500';
  const textPrimary = dark ? 'text-white' : 'text-slate-900';

  const quickLinks = [
    { label: 'Wikipedia', domain: 'wikipedia.org', letter: 'W' },
    { label: 'MDN Docs', domain: 'developer.mozilla.org', letter: 'M' },
    { label: 'GitHub', domain: 'github.com', letter: 'G' },
    { label: 'Archive', domain: 'archive.org', letter: 'A' },
    { label: 'Weather', domain: 'weather.gov', letter: 'T' },
    { label: 'Maps', domain: 'openstreetmap.org', letter: 'O' },
  ];

  return (
    <div className={`h-full flex flex-col items-center justify-center px-6 py-6 ${dark ? 'bg-[#0D1117]' : 'bg-white'}`}>
      <div className="flex items-center gap-2.5 mb-5">
        <BrandMark className="w-7 h-7" />
        <span className={`text-lg font-semibold tracking-tight ${textPrimary}`}>
          {SITE_CONFIG.brand.name}
        </span>
      </div>

      <div className={`w-full max-w-md flex items-center gap-2.5 px-3.5 py-2.5 rounded-md border ${surface}`}>
        <Search className={`w-4 h-4 shrink-0 ${textMuted}`} />
        <span className={`text-xs ${textMuted} truncate`}>Search the web or enter an address</span>
      </div>

      <div className="w-full max-w-md grid grid-cols-3 gap-2.5 mt-5">
        {quickLinks.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-md border transition-colors ${tile}`}
          >
            <span
              className={`w-6 h-6 rounded flex items-center justify-center text-[11px] font-semibold shrink-0 ${
                dark ? 'bg-white/10 text-cyan-300' : 'bg-[#ECFEFF] text-[#0E7490]'
              }`}
            >
              {item.letter}
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-medium truncate">{item.label}</div>
              <div className={`text-[9px] truncate ${textMuted}`}>{item.domain}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReaderPageBody({ dark }: { dark: boolean }) {
  const textPrimary = dark ? 'text-slate-100' : 'text-slate-900';
  const textSecondary = dark ? 'text-slate-300' : 'text-slate-600';
  const textMuted = dark ? 'text-slate-400' : 'text-slate-500';
  const divider = dark ? 'border-white/10' : 'border-slate-200';
  const blockBg = dark ? 'bg-[#161B22] border-white/10' : 'bg-[#F8FAFC] border-slate-200';

  return (
    <div className={`h-full overflow-hidden px-6 sm:px-8 py-5 ${dark ? 'bg-[#0D1117]' : 'bg-white'}`}>
      <div className="max-w-lg mx-auto">
        <div className={`text-[10px] font-medium tracking-wide mb-2 ${textMuted}`}>
          Documentation · Android Platform · Reading mode
        </div>
        <h4 className={`text-base sm:text-lg font-semibold tracking-tight leading-snug mb-2.5 ${textPrimary}`}>
          Designing responsive web layouts for phones and tablets
        </h4>
        <div className={`h-px w-full border-t mb-3.5 ${divider}`} />
        <p className={`text-[11px] sm:text-xs leading-relaxed mb-3 ${textSecondary}`}>
          Well-structured web pages adapt naturally between handheld portrait viewports and wide tablet windows. Fluid spacing, clear contrast ratios, and steady line lengths keep technical documentation readable without constant zooming.
        </p>
        <div className={`rounded-md border p-3 mb-3 ${blockBg}`}>
          <div className={`text-[10px] font-mono mb-1 ${dark ? 'text-cyan-300' : 'text-[#0E7490]'}`}>
            viewport-width: device-width
          </div>
          <p className={`text-[10px] leading-relaxed ${textMuted}`}>
            Keep primary reading columns around 60 to 72 characters per line and avoid fixed overlays that crowd the screen height on smaller handsets.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className={`h-12 rounded-md border ${blockBg} flex items-center px-3 gap-2`}>
            <Monitor className={`w-3.5 h-3.5 shrink-0 ${textMuted}`} />
            <span className={`text-[10px] font-medium ${textSecondary}`}>Desktop site toggle</span>
          </div>
          <div className={`h-12 rounded-md border ${blockBg} flex items-center px-3 gap-2`}>
            <FileText className={`w-3.5 h-3.5 shrink-0 ${textMuted}`} />
            <span className={`text-[10px] font-medium ${textSecondary}`}>Find in page</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabGridBody({ dark }: { dark: boolean }) {
  const bg = dark ? 'bg-[#0A0E14]' : 'bg-[#EEF2F6]';
  const cardBg = dark ? 'bg-[#161B22] border-white/10' : 'bg-white border-slate-200';
  const activeCardBg = dark ? 'bg-[#12262E] border-[#67E8F9]' : 'bg-white border-[#0E7490]';
  const textPrimary = dark ? 'text-slate-100' : 'text-slate-900';
  const textMuted = dark ? 'text-slate-400' : 'text-slate-500';

  const items = [
    { title: 'New Tab', host: 'omni://start', active: false },
    { title: 'Web Standards Guide', host: 'developer.docs', active: true },
    { title: 'Privacy & Data', host: 'omni://privacy', active: false },
    { title: 'OpenStreetMap', host: 'openstreetmap.org', active: false },
  ];

  return (
    <div className={`h-full px-5 py-4 flex flex-col ${bg}`}>
      <div className="flex items-center justify-between mb-3">
        <span className={`text-xs font-semibold ${textPrimary}`}>Open tabs · 4</span>
        <span className={`text-[10px] font-medium ${dark ? 'text-cyan-300' : 'text-[#0E7490]'}`}>
          + New tab
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 flex-1">
        {items.map((item) => (
          <div
            key={item.title}
            className={`rounded-md border p-2.5 flex flex-col justify-between ${item.active ? activeCardBg : cardBg}`}
          >
            <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-current/10">
              <div className="flex items-center gap-1.5 min-w-0">
                <Globe className={`w-3 h-3 shrink-0 ${item.active ? 'text-[#0E7490]' : textMuted}`} />
                <span className={`text-[10px] font-medium truncate ${textPrimary}`}>{item.title}</span>
              </div>
              <X className={`w-3 h-3 shrink-0 ${textMuted}`} />
            </div>
            <div className="mt-2 space-y-1.5">
              <div className={`h-2 rounded-sm w-3/4 ${dark ? 'bg-white/10' : 'bg-slate-200/80'}`} />
              <div className={`h-2 rounded-sm w-1/2 ${dark ? 'bg-white/10' : 'bg-slate-100'}`} />
              <div className={`text-[9px] font-mono pt-1 truncate ${textMuted}`}>{item.host}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PrivacySettingsBody({ dark }: { dark: boolean }) {
  const bg = dark ? 'bg-[#0D1117]' : 'bg-white';
  const rowBorder = dark ? 'border-white/10' : 'border-slate-200';
  const textPrimary = dark ? 'text-slate-100' : 'text-slate-900';
  const textMuted = dark ? 'text-slate-400' : 'text-slate-500';
  const surface = dark ? 'bg-[#161B22] border-white/10' : 'bg-[#F8FAFC] border-slate-200';

  const controls = [
    { label: 'Browsing history', detail: 'Stored locally on this device', action: 'Clear' },
    { label: 'Cookies and site data', detail: 'Review or remove saved sessions', action: 'Manage' },
    { label: 'Cached images and files', detail: 'Free up temporary storage', action: 'Clear' },
    { label: 'Site permissions', detail: 'Camera, location, and notifications', action: 'View' },
  ];

  return (
    <div className={`h-full px-6 py-4 flex flex-col justify-center ${bg}`}>
      <div className="max-w-md w-full mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <Shield className={`w-4 h-4 ${dark ? 'text-cyan-300' : 'text-[#0E7490]'}`} />
          <span className={`text-sm font-semibold ${textPrimary}`}>Privacy and local storage</span>
        </div>
        <div className={`rounded-md border divide-y ${surface} ${rowBorder}`}>
          {controls.map((row) => (
            <div key={row.label} className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className={`text-[11px] font-medium ${textPrimary}`}>{row.label}</div>
                <div className={`text-[10px] ${textMuted}`}>{row.detail}</div>
              </div>
              <span
                className={`text-[10px] font-medium px-2 py-1 rounded border shrink-0 ${
                  dark
                    ? 'border-white/15 text-slate-200 bg-white/5'
                    : 'border-slate-200 text-slate-700 bg-white'
                }`}
              >
                {row.action}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function renderScreenContent(screen: ScreenKey, dark: boolean) {
  switch (screen) {
    case 'start':
      return <StartPageBody dark={dark} />;
    case 'tabs':
      return <TabGridBody dark={dark} />;
    case 'reader':
      return <ReaderPageBody dark={dark} />;
    case 'privacy':
      return <PrivacySettingsBody dark={dark} />;
  }
}

export function HeroDeviceComposition() {
  const [darkPreview, setDarkPreview] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>('reader');

  const activeTab = PREVIEW_TABS.find((t) => t.id === activeTabId) ?? PREVIEW_TABS[0];

  const chromeBar = darkPreview
    ? 'bg-[#161B22] border-white/10 text-slate-200'
    : 'bg-[#F4F6F9] border-slate-200 text-slate-700';
  const urlBar = darkPreview
    ? 'bg-[#0D1117] border-white/10 text-slate-300'
    : 'bg-white border-slate-200 text-slate-700';
  const frameBg = darkPreview ? 'bg-[#0D1117]' : 'bg-white';

  return (
    <div className="w-full">
      <div className="relative mx-auto max-w-[1040px] pb-12 sm:pb-16 lg:pb-12">
        {/* Landscape Android Tablet */}
        <div
          className="relative rounded-[20px] bg-[#161B22] p-2.5 sm:p-3.5 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.28)] border border-slate-800/80 lg:mr-28"
          aria-label="Android tablet browser preview"
        >
          {/* Tablet top camera dot */}
          <div className="flex justify-center pb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-600/80" aria-hidden="true" />
          </div>

          <div className={`rounded-[12px] overflow-hidden border border-black/20 ${frameBg}`}>
            {/* Browser Tab Strip */}
            <div className={`flex items-center justify-between px-2.5 pt-2 border-b ${chromeBar}`}>
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {PREVIEW_TABS.map((tab) => {
                  const selected = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-3 py-1.5 text-[11px] font-medium rounded-t-md flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? darkPreview
                            ? 'bg-[#0D1117] text-white border-t border-x border-white/10'
                            : 'bg-white text-slate-900 border-t border-x border-slate-200'
                          : darkPreview
                            ? 'text-slate-400 hover:text-slate-200'
                            : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <Globe className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{tab.title}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setActiveTabId('start')}
                  aria-label="Open start page tab"
                  className={`p-1.5 rounded transition-colors cursor-pointer ${
                    darkPreview ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <span className="hidden sm:inline text-[10px] font-mono opacity-60 pr-1.5 whitespace-nowrap">
                {SITE_CONFIG.brand.fullName}
              </span>
            </div>

            {/* Browser Address Bar */}
            <div className={`flex items-center gap-2.5 px-3 py-2 border-b ${chromeBar}`}>
              <div className="hidden sm:flex items-center gap-1.5 opacity-70">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <ArrowRight className="w-3.5 h-3.5 opacity-40" aria-hidden="true" />
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              </div>

              <div className={`flex-1 flex items-center gap-2 px-3 py-1.5 rounded-md border text-[11px] font-mono min-w-0 ${urlBar}`}>
                <Lock className="w-3 h-3 shrink-0 text-[#0E7490]" aria-hidden="true" />
                <span className="truncate">{activeTab.url}</span>
              </div>

              <div className="flex items-center gap-2 opacity-75">
                <Bookmark className="w-3.5 h-3.5 hidden sm:block" aria-hidden="true" />
                <Share2 className="w-3.5 h-3.5 hidden sm:block" aria-hidden="true" />
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </div>

            {/* Viewport */}
            <div key={`${activeTabId}-${darkPreview}`} className="h-[290px] sm:h-[340px] lg:h-[360px] fade-switch">
              {renderScreenContent(activeTab.screen, darkPreview)}
            </div>
          </div>
        </div>

        {/* Overlapping Portrait Android Smartphone */}
        <div
          className="hidden sm:block sm:w-[235px] lg:w-[250px] sm:absolute sm:right-0 sm:bottom-0 rounded-[26px] bg-[#161B22] p-2 shadow-[0_32px_64px_-20px_rgba(15,23,42,0.42)] border border-slate-700/80"
          aria-label="Android smartphone browser preview"
        >
          <div className="flex justify-center pb-1.5 pt-0.5">
            <span className="w-10 h-1 rounded-full bg-slate-700" aria-hidden="true" />
          </div>

          <div className={`rounded-[18px] overflow-hidden border border-black/25 ${frameBg}`}>
            {/* Mobile Status Header */}
            <div className={`px-3 py-1.5 flex items-center justify-between text-[9px] font-medium ${chromeBar} border-b-0`}>
              <span className="tabular-nums">9:41</span>
              <span className="opacity-70">{SITE_CONFIG.brand.name}</span>
            </div>

            {/* Mobile Page Content */}
            <div className={`h-[268px] px-3.5 py-3 flex flex-col justify-between ${darkPreview ? 'bg-[#0D1117]' : 'bg-white'}`}>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <BrandMark className="w-5 h-5" />
                  <span className={`text-xs font-semibold ${darkPreview ? 'text-white' : 'text-slate-900'}`}>
                    Quick access
                  </span>
                </div>

                <div className="space-y-2">
                  {[
                    { name: 'Wikipedia', url: 'wikipedia.org' },
                    { name: 'MDN Web Docs', url: 'developer.mozilla.org' },
                    { name: 'OpenStreetMap', url: 'openstreetmap.org' },
                  ].map((site) => (
                    <div
                      key={site.name}
                      className={`px-2.5 py-2 rounded-md border ${
                        darkPreview
                          ? 'bg-[#161B22] border-white/10 text-slate-100'
                          : 'bg-[#F8FAFC] border-slate-200 text-slate-900'
                      }`}
                    >
                      <div className="text-[11px] font-medium">{site.name}</div>
                      <div className={`text-[9px] font-mono ${darkPreview ? 'text-slate-400' : 'text-slate-500'}`}>
                        {site.url}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`rounded-md border px-2.5 py-2 flex items-center gap-2 ${urlBar}`}>
                <Lock className="w-3 h-3 text-[#0E7490] shrink-0" aria-hidden="true" />
                <span className="text-[10px] font-mono truncate">omni://start</span>
              </div>
            </div>

            {/* Mobile Bottom Bar */}
            <div className={`px-3 py-2 border-t flex items-center justify-between ${chromeBar}`}>
              <ArrowLeft className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              <Plus className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              <span
                className={`w-4 h-4 rounded border text-[9px] font-semibold flex items-center justify-center tabular-nums ${
                  darkPreview ? 'border-slate-500 text-slate-200' : 'border-slate-400 text-slate-700'
                }`}
              >
                3
              </span>
              <Bookmark className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              <Trash2 className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Preview Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200/80 max-w-[1040px] mx-auto">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Interactive interface preview</span>
          <span aria-hidden="true">·</span>
          <span>Click any tablet tab to switch views</span>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-md bg-slate-100 border border-slate-200/80">
          <button
            type="button"
            onClick={() => setDarkPreview(false)}
            className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              !darkPreview ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Light mode</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkPreview(true)}
            className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              darkPreview ? 'bg-[#0D1117] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Dark mode</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function InteractiveProductShowcase() {
  const [selectedScreen, setSelectedScreen] = useState<ScreenKey>('start');
  const [deviceMode, setDeviceMode] = useState<'tablet' | 'phone'>('tablet');
  const [appearance, setAppearance] = useState<'light' | 'dark'>('dark');

  const current = SHOWCASE_SCREENS.find((s) => s.key === selectedScreen) ?? SHOWCASE_SCREENS[0];
  const isDark = appearance === 'dark';

  return (
    <section
      id="showcase"
      className="bg-[#0D1117] text-slate-100 py-20 lg:py-28 scroll-mt-16"
      aria-labelledby="showcase-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 border-b border-white/10">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-cyan-300 mb-3">Interface walkthrough</p>
            <h2
              id="showcase-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
            >
              Designed to feel calm on every Android screen.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-md bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setDeviceMode('tablet')}
                className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  deviceMode === 'tablet' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Tablet className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tablet</span>
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode('phone')}
                className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  deviceMode === 'phone' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Phone</span>
              </button>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-md bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setAppearance('light')}
                className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  appearance === 'light' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => setAppearance('dark')}
                className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  appearance === 'dark' ? 'bg-[#0E7490] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
          {/* Screen Selector List */}
          <div className="lg:col-span-4 space-y-1">
            {SHOWCASE_SCREENS.map((screen) => {
              const active = screen.key === selectedScreen;
              return (
                <button
                  key={screen.key}
                  type="button"
                  onClick={() => setSelectedScreen(screen.key)}
                  className={`w-full text-left px-4 py-4 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? 'bg-white/[0.07] border-white/20 text-white'
                      : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-semibold">{screen.label}</span>
                    {active && <Check className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />}
                  </div>
                  <p className={`text-sm leading-relaxed ${active ? 'text-slate-300' : 'text-slate-400'}`}>
                    {screen.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Showcase Frame */}
          <div className="lg:col-span-8 flex flex-col items-center">
            <div
              className={`w-full transition-all duration-200 ${
                deviceMode === 'phone' ? 'max-w-[330px]' : 'max-w-[780px]'
              }`}
            >
              <div className="rounded-[20px] bg-[#1C2128] p-2.5 sm:p-3 border border-white/10 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.65)]">
                <div className="rounded-[12px] overflow-hidden border border-black/30">
                  {/* Top Browser Chrome */}
                  <div
                    className={`px-3 py-2 flex items-center gap-2.5 border-b ${
                      isDark
                        ? 'bg-[#161B22] border-white/10 text-slate-300'
                        : 'bg-[#F4F6F9] border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <ArrowLeft className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                      <RotateCw className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                    </div>
                    <div
                      className={`flex-1 flex items-center gap-2 px-2.5 py-1.5 rounded border text-[11px] font-mono min-w-0 ${
                        isDark
                          ? 'bg-[#0D1117] border-white/10 text-slate-300'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <Lock className="w-3 h-3 text-[#0E7490] shrink-0" aria-hidden="true" />
                      <span className="truncate">{current.urlLabel}</span>
                    </div>
                  </div>

                  {/* Screen Content */}
                  <div
                    key={`${selectedScreen}-${deviceMode}-${appearance}`}
                    className={`fade-switch ${deviceMode === 'phone' ? 'h-[430px]' : 'h-[360px] sm:h-[400px]'}`}
                  >
                    {renderScreenContent(selectedScreen, isDark)}
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full max-w-[780px] flex flex-wrap items-center justify-between gap-3 pt-5 text-xs text-slate-400">
              <span>{current.title}</span>
              <span className="font-mono">{current.urlLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

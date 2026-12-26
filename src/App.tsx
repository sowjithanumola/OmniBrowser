import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { Header, type PageRoute } from './components/Header';
import { Footer } from './components/Footer';
import {
  HeroDeviceComposition,
  InteractiveProductShowcase,
} from './components/BrowserShowcaseVisuals';
import { InstallationGuide } from './components/InstallationGuide';
import { PrivacyPolicyPage, TermsOfUsePage } from './components/LegalPages';
import { isApkConfigured, SITE_CONFIG } from './config/release';

function parseRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'privacy' || hash === 'privacy-policy') return 'privacy';
  if (hash === 'terms' || hash === 'terms-of-use') return 'terms';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(parseRouteFromHash);
  const [activeFeatureId, setActiveFeatureId] = useState<string>(SITE_CONFIG.features[0].id);
  const [copiedHash, setCopiedHash] = useState(false);

  const apkReady = isApkConfigured(SITE_CONFIG);
  const activeFeature =
    SITE_CONFIG.features.find((item) => item.id === activeFeatureId) ?? SITE_CONFIG.features[0];

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route === 'privacy') {
      document.title = `Privacy Policy | ${SITE_CONFIG.brand.fullName}`;
    } else if (route === 'terms') {
      document.title = `Terms of Use | ${SITE_CONFIG.brand.fullName}`;
    } else {
      document.title = `${SITE_CONFIG.brand.fullName}: Fast, Calm Web Browsing for Android`;
    }
  }, [route]);

  const handleNavigate = (nextRoute: PageRoute, sectionId?: string) => {
    if (nextRoute === 'privacy') {
      window.location.hash = 'privacy';
      setRoute('privacy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (nextRoute === 'terms') {
      window.location.hash = 'terms';
      setRoute('terms');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setRoute('home');
    if (sectionId) {
      window.history.replaceState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopySha256 = async () => {
    if (!SITE_CONFIG.release.sha256) return;
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.release.sha256);
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 2000);
    } catch {
      setCopiedHash(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Header currentRoute={route} onNavigate={handleNavigate} />

      {route === 'privacy' && <PrivacyPolicyPage onBack={() => handleNavigate('home')} />}
      {route === 'terms' && <TermsOfUsePage onBack={() => handleNavigate('home')} />}

      {route === 'home' && (
        <main className="flex-1">
          {/* 1. HERO SECTION */}
          <section className="pt-14 pb-20 lg:pt-20 lg:pb-28 bg-white">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
                <p className="text-sm font-medium text-[#0E7490] mb-4">
                  {SITE_CONFIG.brand.fullName} · Android phones and tablets
                </p>

                <h1 className="text-[clamp(2.4rem,5vw,4.15rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#111827] [text-wrap:balance]">
                  {SITE_CONFIG.brand.tagline}
                </h1>

                <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-[58ch] mx-auto">
                  {SITE_CONFIG.brand.description}
                </p>

                <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  {apkReady ? (
                    <a
                      href={SITE_CONFIG.release.apkUrl}
                      download={SITE_CONFIG.release.apkFileName}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E7490] hover:bg-[#0B5E75] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download for Android</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleNavigate('home', 'download')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0E7490] hover:bg-[#0B5E75] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                      <span>Download for Android</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleNavigate('home', 'features')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#111827] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Features</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  <span className="tabular-nums">Version {SITE_CONFIG.release.version}</span>
                  <span aria-hidden="true">·</span>
                  <span>{SITE_CONFIG.release.minAndroid}</span>
                  <span aria-hidden="true">·</span>
                  <span>{apkReady ? 'Direct APK ready' : 'APK release coming soon'}</span>
                </div>
              </div>

              <HeroDeviceComposition />
            </div>
          </section>

          {/* 2. FEATURES SECTION (Asymmetric Editorial Layout) */}
          <section
            id="features"
            className="py-20 lg:py-28 bg-[#F4F6F9] border-t border-slate-200/80 scroll-mt-16"
            aria-labelledby="features-heading"
          >
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <div className="max-w-2xl mb-14">
                <p className="text-sm font-medium text-[#0E7490] mb-3">Core capabilities</p>
                <h2
                  id="features-heading"
                  className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] leading-[1.12] [text-wrap:balance]"
                >
                  Everything everyday browsing needs, without the extra noise.
                </h2>
              </div>

              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Left Column: Clean numbered interactive list */}
                <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
                  {SITE_CONFIG.features.map((feature) => {
                    const selected = feature.id === activeFeatureId;
                    return (
                      <button
                        key={feature.id}
                        type="button"
                        onClick={() => setActiveFeatureId(feature.id)}
                        className={`w-full text-left py-6 px-3 sm:px-4 transition-colors cursor-pointer flex items-start gap-5 ${
                          selected ? 'bg-white' : 'hover:bg-white/60'
                        }`}
                      >
                        <span
                          className={`text-xs font-mono tabular-nums pt-1 shrink-0 ${
                            selected ? 'text-[#0E7490] font-medium' : 'text-slate-400'
                          }`}
                        >
                          {feature.index}.
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-semibold text-[#111827] leading-snug mb-1.5">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {feature.summary}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right Column: Focused Feature Detail Panel */}
                <div className="lg:col-span-5 lg:sticky lg:top-24">
                  <div
                    key={activeFeature.id}
                    className="fade-switch rounded-lg bg-white border border-slate-200 p-7 sm:p-8"
                  >
                    <div className="text-xs font-mono text-[#0E7490] tabular-nums mb-3">
                      Feature {activeFeature.index} of 0{SITE_CONFIG.features.length}
                    </div>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#111827] leading-snug mb-4">
                      {activeFeature.title}
                    </h3>
                    <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                      {activeFeature.details}
                    </p>

                    <div className="pt-6 border-t border-slate-200 flex flex-col gap-3 text-sm text-slate-600">
                      <div className="flex items-center gap-2.5">
                        <Smartphone className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                        <span>Optimized for one-handed phone screens</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Tablet className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                        <span>Scales cleanly to landscape Android tablets</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                        <span>Local data controls with no account required</span>
                      </div>
                    </div>

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => handleNavigate('home', 'showcase')}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#0E7490] hover:text-[#0B5E75] transition-colors cursor-pointer"
                      >
                        <span>View interface preview</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. PRODUCT SHOWCASE (Dark Band, Interactive Tablet & Mobile Screens) */}
          <InteractiveProductShowcase />

          {/* 4. DOWNLOAD SECTION */}
          <section
            id="download"
            className="py-20 lg:py-28 bg-white scroll-mt-16"
            aria-labelledby="download-heading"
          >
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-5">
                  <p className="text-sm font-medium text-[#0E7490] mb-3">Official Android release</p>
                  <h2
                    id="download-heading"
                    className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] leading-[1.12] [text-wrap:balance]"
                  >
                    Download {SITE_CONFIG.brand.fullName}
                  </h2>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed">
                    {SITE_CONFIG.release.releaseNotesSummary}
                  </p>

                  <div className="mt-8">
                    {apkReady ? (
                      <div className="space-y-3">
                        <a
                          href={SITE_CONFIG.release.apkUrl}
                          download={SITE_CONFIG.release.apkFileName}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#0E7490] hover:bg-[#0B5E75] rounded-md transition-colors whitespace-nowrap"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>Download APK ({SITE_CONFIG.release.version})</span>
                        </a>
                        <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span>File: <span className="font-mono text-[#111827]">{SITE_CONFIG.release.apkFileName}</span></span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{SITE_CONFIG.release.fileSize}</span>
                        </p>
                        <div className="pt-1 flex flex-wrap items-center gap-5 text-sm">
                          <a
                            href={SITE_CONFIG.brand.releasesUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#0E7490] hover:underline"
                          >
                            <span>View release on GitHub</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <a
                            href={SITE_CONFIG.brand.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#111827] hover:underline"
                          >
                            <span>Source repository</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-lg border border-slate-200 bg-[#F4F6F9] p-5">
                        <div className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-[#0E7490] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <h3 className="text-sm font-semibold text-[#111827]">
                              Android APK coming soon
                            </h3>
                            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                              The signed release APK link has not been published yet. Once the build is uploaded, the direct download button will activate here automatically.
                            </p>
                            <div className="mt-4 flex flex-wrap items-center gap-4">
                              <button
                                type="button"
                                disabled
                                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-500 bg-slate-200 rounded-md cursor-not-allowed whitespace-nowrap"
                                aria-disabled="true"
                              >
                                <Download className="w-4 h-4" aria-hidden="true" />
                                <span>Download unavailable</span>
                              </button>
                              <a
                                href={SITE_CONFIG.brand.releasesUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E7490] hover:underline"
                              >
                                <span>GitHub Releases</span>
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                              <a
                                href={SITE_CONFIG.brand.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#111827] hover:underline"
                              >
                                <span>Source repository</span>
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Release Details Table */}
                <div className="lg:col-span-7">
                  <div className="rounded-lg border border-slate-200 overflow-hidden bg-white">
                    <div className="px-6 py-4 bg-[#F4F6F9] border-b border-slate-200 flex items-center justify-between gap-4">
                      <h3 className="text-sm font-semibold text-[#111827]">Release specifications</h3>
                      <span className="text-xs font-mono text-slate-600 tabular-nums">
                        v{SITE_CONFIG.release.version}
                      </span>
                    </div>

                    <dl className="divide-y divide-slate-200 text-sm">
                      <div className="px-6 py-4 grid sm:grid-cols-3 gap-1 sm:gap-4">
                        <dt className="text-slate-500">Version</dt>
                        <dd className="sm:col-span-2 font-mono text-[#111827] tabular-nums">
                          {SITE_CONFIG.release.version}
                        </dd>
                      </div>
                      <div className="px-6 py-4 grid sm:grid-cols-3 gap-1 sm:gap-4">
                        <dt className="text-slate-500">Release date</dt>
                        <dd className="sm:col-span-2 text-[#111827]">
                          {SITE_CONFIG.release.releaseDate}
                        </dd>
                      </div>
                      <div className="px-6 py-4 grid sm:grid-cols-3 gap-1 sm:gap-4">
                        <dt className="text-slate-500">APK file size</dt>
                        <dd className="sm:col-span-2 text-[#111827] tabular-nums">
                          {SITE_CONFIG.release.fileSize}
                        </dd>
                      </div>
                      <div className="px-6 py-4 grid sm:grid-cols-3 gap-1 sm:gap-4">
                        <dt className="text-slate-500">Compatibility</dt>
                        <dd className="sm:col-span-2 text-[#111827]">
                          {SITE_CONFIG.release.minAndroid}
                        </dd>
                      </div>
                      <div className="px-6 py-4 grid sm:grid-cols-3 gap-1 sm:gap-4">
                        <dt className="text-slate-500">Package format</dt>
                        <dd className="sm:col-span-2 text-[#111827]">
                          {SITE_CONFIG.release.architecture}
                        </dd>
                      </div>
                      <div className="px-6 py-4 grid sm:grid-cols-3 gap-1 sm:gap-4 items-center">
                        <dt className="text-slate-500">SHA-256 checksum</dt>
                        <dd className="sm:col-span-2 flex items-center justify-between gap-3 min-w-0">
                          {SITE_CONFIG.release.sha256 ? (
                            <>
                              <span className="font-mono text-xs text-[#111827] truncate">
                                {SITE_CONFIG.release.sha256}
                              </span>
                              <button
                                type="button"
                                onClick={handleCopySha256}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200 rounded hover:bg-slate-50 shrink-0 cursor-pointer"
                              >
                                {copiedHash ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-[#0E7490]" aria-hidden="true" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </>
                          ) : (
                            <span className="text-slate-500">
                              Published alongside the final signed APK
                            </span>
                          )}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                    Need help installing an APK file on your Android device? Follow the four-step installation guide below or review the latest release notes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. INSTALLATION GUIDE */}
          <InstallationGuide />

          {/* 6. WHAT'S NEW & VERSION HISTORY */}
          <section
            id="releases"
            className="py-20 lg:py-28 bg-white scroll-mt-16"
            aria-labelledby="releases-heading"
          >
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <div className="max-w-2xl mb-14">
                <p className="text-sm font-medium text-[#0E7490] mb-3">Release notes</p>
                <h2
                  id="releases-heading"
                  className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] leading-[1.12] [text-wrap:balance]"
                >
                  What's new in {SITE_CONFIG.brand.name}
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Track every version, feature addition, improvement, and fix shipped to Android devices.
                </p>
              </div>

              <div className="space-y-12 divide-y divide-slate-200 border-t border-slate-200">
                {SITE_CONFIG.releases.map((entry) => (
                  <article
                    key={entry.version}
                    className="pt-10 grid lg:grid-cols-12 gap-6 lg:gap-12"
                  >
                    <div className="lg:col-span-3">
                      <div className="text-2xl font-semibold font-mono text-[#111827] tabular-nums">
                        {entry.version}
                      </div>
                      <div className="mt-1.5 text-sm text-slate-500 flex items-center gap-2">
                        <span>{entry.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.channel}</span>
                      </div>
                    </div>

                    <div className="lg:col-span-9 space-y-6">
                      <p className="text-base text-slate-700 leading-relaxed max-w-[66ch]">
                        {entry.summary}
                      </p>

                      <div className="grid sm:grid-cols-3 gap-8 pt-2">
                        <div>
                          <h3 className="text-xs font-semibold text-[#111827] mb-3">Included</h3>
                          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                            {entry.added.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-xs font-semibold text-[#111827] mb-3">Improved</h3>
                          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                            {entry.improved.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-xs font-semibold text-[#111827] mb-3">Fixes</h3>
                          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                            {entry.fixed.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 7. ABOUT SECTION */}
          <section
            id="about"
            className="py-20 lg:py-24 bg-[#F4F6F9] border-t border-slate-200/80 scroll-mt-16"
            aria-labelledby="about-heading"
          >
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 pb-14 border-b border-slate-200">
                <div className="lg:col-span-5">
                  <p className="text-sm font-medium text-[#0E7490] mb-3">About</p>
                  <h2
                    id="about-heading"
                    className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] leading-[1.14] [text-wrap:balance]"
                  >
                    {SITE_CONFIG.about.headline}
                  </h2>
                </div>
                <div className="lg:col-span-7 space-y-4 text-[16px] text-slate-600 leading-[1.7] max-w-[62ch]">
                  {SITE_CONFIG.about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-10 pt-12">
                {SITE_CONFIG.about.principles.map((principle, idx) => (
                  <div key={principle.title}>
                    <div className="text-xs font-mono text-slate-400 tabular-nums mb-2">
                      0{idx + 1}.
                    </div>
                    <h3 className="text-base font-semibold text-[#111827] mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {principle.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

import { SITE_CONFIG } from '../config/release';

function StepIllustration({ step }: { step: number }) {
  if (step === 1) {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-auto" aria-hidden="true">
        <rect width="220" height="120" rx="8" fill="#F4F6F9" />
        <rect x="64" y="14" width="92" height="92" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="74" y="28" width="72" height="10" rx="3" fill="#E2E8F0" />
        <rect x="74" y="48" width="72" height="28" rx="4" fill="#ECFEFF" stroke="#0E7490" strokeWidth="1.2" />
        <path d="M110 55V68M110 68L104.5 62.5M110 68L115.5 62.5" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="84" y="86" width="52" height="6" rx="3" fill="#CBD5E1" />
      </svg>
    );
  }

  if (step === 2) {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-auto" aria-hidden="true">
        <rect width="220" height="120" rx="8" fill="#F4F6F9" />
        <rect x="48" y="20" width="124" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="62" y="34" width="60" height="8" rx="3" fill="#111827" opacity="0.85" />
        <rect x="62" y="48" width="74" height="5" rx="2.5" fill="#CBD5E1" />
        <line x1="62" y1="64" x2="158" y2="64" stroke="#E2E8F0" strokeWidth="1" />
        <rect x="62" y="75" width="56" height="6" rx="3" fill="#64748B" opacity="0.7" />
        <rect x="130" y="71" width="28" height="14" rx="7" fill="#0E7490" />
        <circle cx="151" cy="78" r="5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (step === 3) {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-auto" aria-hidden="true">
        <rect width="220" height="120" rx="8" fill="#F4F6F9" />
        <rect x="52" y="18" width="116" height="84" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="110" cy="44" r="14" fill="#05080B" stroke="#9FF3F6" strokeWidth="2.5" />
        <g transform="rotate(45 110 44)">
          <rect x="104" y="38" width="12" height="12" rx="2" fill="#FFFFFF" />
          <line x1="103" y1="44" x2="117" y2="44" stroke="#05080B" strokeWidth="1.5" />
        </g>
        <circle cx="110" cy="44" r="5" fill="#05080B" stroke="#36B6C9" strokeWidth="1.8" />
        <polygon points="112.5,41.5 110.8,44.8 107.5,46.5 109.2,43.2" fill="#FFFFFF" />
        <rect x="78" y="66" width="64" height="7" rx="3" fill="#111827" opacity="0.8" />
        <rect x="68" y="80" width="38" height="14" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="114" y="80" width="38" height="14" rx="4" fill="#0E7490" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 120" className="w-full h-auto" aria-hidden="true">
      <rect width="220" height="120" rx="8" fill="#F4F6F9" />
      <rect x="56" y="14" width="108" height="92" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="66" y="24" width="88" height="14" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <circle cx="75" cy="31" r="2.5" fill="#0E7490" />
      <rect x="82" y="29" width="46" height="4" rx="2" fill="#94A3B8" />
      <circle cx="110" cy="64" r="16" fill="#ECFEFF" stroke="#0E7490" strokeWidth="1.5" />
      <path d="M103 64L108 69L118 59" stroke="#0E7490" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="82" y="88" width="56" height="6" rx="3" fill="#CBD5E1" />
    </svg>
  );
}

const INSTALL_STEPS = [
  {
    number: '01',
    title: 'Download the APK',
    description:
      'Tap the official Download for Android button to download the Omni Browser APK to your device.',
  },
  {
    number: '02',
    title: 'Allow installation',
    description:
      'If Android displays a security prompt, open Settings and allow your browser or file manager to install apps from that source.',
  },
  {
    number: '03',
    title: 'Install Omni Browser',
    description:
      'Open the downloaded APK from your notifications or Downloads folder. Review the installation prompt and tap Install.',
  },
  {
    number: '04',
    title: 'Start browsing',
    description:
      'Once installation is complete, open Omni Browser from your home screen or app drawer. You can disable the installation permission afterward if you wish.',
  },
];

export function InstallationGuide() {
  return (
    <section
      id="install"
      className="py-20 lg:py-24 bg-[#F4F6F9] border-y border-slate-200/80 scroll-mt-16"
      aria-labelledby="install-heading"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-medium text-[#0E7490] mb-3">Installation guide</p>
          <h2
            id="install-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] leading-[1.14] [text-wrap:balance]"
          >
            Install Omni Browser on Android in four simple steps
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Install Omni Browser directly using its official APK. No root access or additional installer apps are required.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {INSTALL_STEPS.map((step, index) => (
            <div key={step.number} className="flex flex-col">
              <div className="mb-5 rounded-lg overflow-hidden border border-slate-200/90 bg-white">
                <StepIllustration step={index + 1} />
              </div>
              <div className="text-xs font-mono text-slate-500 tabular-nums mb-1.5">
                Step {step.number}
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200/90 grid md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-7 text-sm text-slate-600 leading-relaxed">
            <span className="font-semibold text-[#111827]">Security notice: </span>
            Only download Omni Browser from the official{' '}
            <span className="font-mono text-xs text-[#111827]">{SITE_CONFIG.brand.domain}</span>{' '}
            website or its{' '}
            <a
              href={SITE_CONFIG.brand.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0E7490] hover:underline"
            >
              verified GitHub release
            </a>
            .
          </div>

          <div className="md:col-span-5 md:text-right">
            <h3 className="text-xs font-semibold text-[#111827] mb-2">System requirements</h3>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>{SITE_CONFIG.release.minAndroid}</li>
              <li>Compatible Android phone or tablet</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

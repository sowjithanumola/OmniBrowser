import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../config/release';

interface LegalPageProps {
  onBack: () => void;
}

export function PrivacyPolicyPage({ onBack }: LegalPageProps) {
  return (
    <main className="max-w-[820px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#111827] transition-colors mb-10 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to home</span>
      </button>

      <header className="pb-8 border-b border-slate-200 mb-10">
        <p className="text-sm font-medium text-[#0E7490] mb-3">Legal documentation</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Effective date: {SITE_CONFIG.brand.lastUpdatedLegal} · Applies to {SITE_CONFIG.brand.fullName} and {SITE_CONFIG.brand.domain}
        </p>
      </header>

      <div className="space-y-9 text-[15px] leading-[1.7] text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">1. Overview</h2>
          <p>
            This Privacy Policy explains how {SITE_CONFIG.brand.companyName} handles information when you visit this official download website or install and use {SITE_CONFIG.brand.fullName} on Android. You do not need to create an account to visit this website or download the browser.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">2. Website visits</h2>
          <p>
            This website is a static product information and download site. It does not require user registration, does not run third-party advertising trackers, and does not sell visitor data. Standard web hosting providers may temporarily record basic technical request details such as IP address, browser type, and requested page solely to deliver files reliably and prevent abuse.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">3. Browsing data inside the Android app</h2>
          <p>
            Your browsing history, bookmarks, open tabs, cookies, site storage, and downloaded files are stored locally on your Android device so the browser can function normally. You can clear browsing data and adjust site permissions at any time from your device or browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">4. Third-party websites and services</h2>
          <p>
            When you visit external websites using {SITE_CONFIG.brand.fullName}, those websites operate under their own privacy policies and terms. We recommend reviewing the privacy policy of any website where you submit personal information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">5. Device permissions</h2>
          <p>
            Depending on the features you use, Android may request standard permissions such as network access to load web pages, storage access to save downloaded files, or optional runtime permissions requested by specific websites (for example camera, microphone, or location). Optional permissions are controlled by Android and can be revoked at any time in system settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">6. Contact and updates</h2>
          <p>
            If we update this Privacy Policy to reflect changes in future browser releases or legal requirements, the updated version will be published on this page with a revised effective date. For privacy questions, contact us at{' '}
            <a
              href={`mailto:${SITE_CONFIG.brand.contactEmail}`}
              className="text-[#0E7490] hover:underline font-medium"
            >
              {SITE_CONFIG.brand.contactEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}

export function TermsOfUsePage({ onBack }: LegalPageProps) {
  return (
    <main className="max-w-[820px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#111827] transition-colors mb-10 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to home</span>
      </button>

      <header className="pb-8 border-b border-slate-200 mb-10">
        <p className="text-sm font-medium text-[#0E7490] mb-3">Legal documentation</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
          Terms of Use
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Effective date: {SITE_CONFIG.brand.lastUpdatedLegal} · Applies to {SITE_CONFIG.brand.fullName} and {SITE_CONFIG.brand.domain}
        </p>
      </header>

      <div className="space-y-9 text-[15px] leading-[1.7] text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">1. Acceptance of terms</h2>
          <p>
            By accessing this website or downloading and using {SITE_CONFIG.brand.fullName}, you agree to these Terms of Use. If you do not agree with these terms, do not download or use the application.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">2. License and official distribution</h2>
          <p>
            You are granted a personal, non-exclusive, revocable license to install and use {SITE_CONFIG.brand.fullName} on compatible Android devices for lawful browsing. Always verify that APK packages come from the official {SITE_CONFIG.brand.domain} website. Do not redistribute modified APK files under the {SITE_CONFIG.brand.fullName} name.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">3. Acceptable use</h2>
          <p>
            You agree to use {SITE_CONFIG.brand.fullName} in compliance with applicable laws and not to use the website or software to interfere with services, distribute malware, or infringe the rights of others.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">4. Third-party content</h2>
          <p>
            The browser displays content from third-party websites that we do not own, control, or endorse. We are not responsible for the accuracy, safety, or availability of external sites or files you choose to download.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">5. Software updates and availability</h2>
          <p>
            Release notes, compatibility requirements, and APK download links may change as new builds are published. We may update, pause, or discontinue features or downloads at any time without prior notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">6. Disclaimer of warranties</h2>
          <p>
            {SITE_CONFIG.brand.fullName} and this website are provided on an "as is" and "as available" basis without warranties of any kind, express or implied, to the fullest extent permitted by applicable law.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#111827] mb-3">7. Contact information</h2>
          <p>
            Questions about these Terms of Use may be sent to{' '}
            <a
              href={`mailto:${SITE_CONFIG.brand.supportEmail}`}
              className="text-[#0E7490] hover:underline font-medium"
            >
              {SITE_CONFIG.brand.supportEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}

export interface FeatureItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string;
}

export interface ReleaseEntry {
  version: string;
  date: string;
  channel: string;
  summary: string;
  added: string[];
  improved: string[];
  fixed: string[];
}

export interface BrowserReleaseConfig {
  brand: {
    name: string;
    fullName: string;
    tagline: string;
    description: string;
    companyName: string;
    domain: string;
    contactEmail: string;
    supportEmail: string;
    repoUrl: string;
    releasesUrl: string;
    lastUpdatedLegal: string;
  };
  /**
   * APK Download Configuration
   * Set `apkUrl` to your published HTTPS or relative APK URL (for example:
   * "/downloads/omni-browser-1.0.0.apk" or "https://github.com/.../releases/download/v1.0.0/app.apk").
   * Leave `apkUrl` empty ("") to show the Coming Soon state.
   */
  release: {
    version: string;
    releaseDate: string;
    apkUrl: string;
    apkFileName: string;
    fileSize: string;
    minAndroid: string;
    architecture: string;
    sha256: string;
    releaseNotesSummary: string;
  };
  features: FeatureItem[];
  releases: ReleaseEntry[];
  about: {
    headline: string;
    paragraphs: string[];
    principles: { title: string; body: string }[];
  };
}

export const SITE_CONFIG: BrowserReleaseConfig = {
  brand: {
    name: 'Omni',
    fullName: 'Omni Browser',
    tagline: 'Built for focus on Android.',
    description:
      'A tablet-first Android browser powered by Android System WebView. Browse with split-screen multitasking, vertical tabs, customizable browser modes, local Room storage, and built-in privacy controls.',
    companyName: 'Omni Browser Project',
    domain: 'omnibrowser.app',
    contactEmail: 'hello@omnibrowser.app',
    supportEmail: 'support@omnibrowser.app',
    repoUrl: 'https://github.com/sowjithanumola/Omni-Browser',
    releasesUrl: 'https://github.com/sowjithanumola/Omni-Browser/releases/tag/v1.0.1',
    lastUpdatedLegal: 'December 26, 2026',
  },
  release: {
    version: '1.0.1',
    releaseDate: 'January 1, 2027',
    apkUrl: 'https://github.com/sowjithanumola/Omni-Browser/releases/download/v1.0.1/app-debug.apk',
    apkFileName: 'app-debug.apk',
    fileSize: '19.7 MB',
    minAndroid: 'Android 7.0 (API 24) or newer',
    architecture: 'Android APK (v1.0.1 build)',
    sha256: '7e7029d08d8dea3a73e5671e8884f1424790cc6fda515aa2016139b545be4ec2',
    releaseNotesSummary:
      'A new update focused on improving stability, trimming unfinished AI dependencies, and refining the core Android browsing experience.',
  },
  features: [
    {
      id: 'split-screen',
      index: '01',
      title: 'Split-screen multitasking and floating windows',
      summary:
        'Work with two web pages side by side inside the split-screen workspace or open quick references in a floating browser window.',
      details:
        'Built specifically to take advantage of larger Android tablet displays while remaining accessible on phones without losing your place.',
    },
    {
      id: 'tabs',
      index: '02',
      title: 'Flexible tab layouts',
      summary:
        'Switch between Compact Rail, Vertical Sidebar, and Workspace Groups to organize tabs the way you read and work.',
      details:
        'Jump between active pages with clear titles, favicons, and organized tab groups suited for both quick phone sessions and deep tablet research.',
    },
    {
      id: 'modes',
      index: '03',
      title: 'Customizable browser modes and search engines',
      summary:
        'Pick a browser mode that matches your workflow and choose from Google, DuckDuckGo, Bing, Brave Search, Startpage, Ecosia, or Wikipedia.',
      details:
        'Each mode configures sensible defaults for tab layout, start page focus, HTTPS-only browsing, and tracker protection.',
    },
    {
      id: 'privacy',
      index: '04',
      title: 'Tracker blocking and privacy controls',
      summary:
        'Built-in tracker blocklist support, third-party cookie toggles, HTTPS-only browsing options, and clear site permission controls.',
      details:
        'Review and clear browsing data directly from the Privacy and Security screen whenever you want a fresh session.',
    },
    {
      id: 'storage',
      index: '05',
      title: 'Local Room bookmarks, history, and downloads',
      summary:
        'Bookmarks and browsing history are stored on your device using Android Room, alongside a dedicated download manager screen.',
      details:
        'Includes secure credential storage support and quick access to saved pages and downloaded files.',
    },
    {
      id: 'tools',
      index: '06',
      title: 'Find in page and compact toolbar flyouts',
      summary:
        'Everyday browsing tools live neatly inside the toolbar and compact flyout menus for quick access on phones and tablets.',
      details:
        'Powered by Android System WebView (Chromium) for modern web standards, reliable page loading, and broad site compatibility.',
    },
  ],
  releases: [
    {
      version: '1.0.1',
      date: 'January 1, 2027',
      channel: 'GitHub Release',
      summary:
        'Stability and cleanup update removing unfinished AI features and related dependencies while retaining all core browsing functionality.',
      added: [
        'Verified v1.0.1 APK release published on GitHub Releases.',
        'Retained core browsing, tabs, bookmarks, history, and privacy functionality.',
      ],
      improved: [
        'Improved project structure and app configuration.',
        'Reduced APK size from 23.3 MB to 19.7 MB by removing unused dependencies.',
        'Improved overall browsing reliability.',
      ],
      fixed: [
        'Removed unfinished AI features and related dependencies.',
        'Fixed build-related issues.',
      ],
    },
    {
      version: '1.0.0',
      date: 'December 26, 2026',
      channel: 'GitHub Release',
      summary:
        'First official release of Omni Browser for Android phones and tablets, distributed directly as a downloadable APK via GitHub Releases.',
      added: [
        'Tablet-first split-screen workspace and floating browser window support.',
        'Compact Rail, Vertical Sidebar, and Workspace Groups tab layouts.',
        'Customizable browser modes with seven built-in search engine options.',
        'Local Room bookmarks, history, download manager, and secure credential storage.',
        'Built-in tracker blocklist, privacy settings, find in page, and optional assistant panel.',
      ],
      improved: [
        'Adaptive toolbar and navigation layout for both Android tablets and smartphones.',
        'Direct APK release distribution with verified SHA-256 checksum on GitHub Releases.',
      ],
      fixed: [
        'Initial v1.0.0 public release build.',
      ],
    },
  ],
  about: {
    headline: 'A tablet-first browser built for calm, capable Android browsing.',
    paragraphs: [
      'Omni Browser brings flexible desktop-style browsing tools like vertical tabs, split-screen workspaces, and customizable browser modes to Android tablets and smartphones using Android System WebView.',
      'This official website links directly to the public source repository and verified APK releases on GitHub, keeping release details, checksums, compatibility information, and legal policies together in one place.',
    ],
    principles: [
      {
        title: 'Direct distribution',
        body: 'Every release APK is hosted on GitHub Releases with an exact version number, file size, Android API compatibility, and SHA-256 checksum.',
      },
      {
        title: 'Clear controls',
        body: 'Privacy options, tracker blocking, search engine defaults, and tab layouts are exposed directly with straightforward labels.',
      },
      {
        title: 'Built for tablets and phones',
        body: 'Designed with Jetpack Compose and Android System WebView to adapt smoothly across portrait handsets and wide tablet windows.',
      },
    ],
  },
};

export function isApkConfigured(config: BrowserReleaseConfig = SITE_CONFIG): boolean {
  const url = config.release.apkUrl.trim();
  if (!url) return false;
  return (
    url.startsWith('https://') ||
    url.startsWith('http://') ||
    url.startsWith('/')
  );
}

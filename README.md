# Omni Browser

**Fast, Calm Web Browsing for Android**

A tablet-friendly Android browser with a clean start page, flexible tab layouts, split-screen browsing, and a choice of search engines.

<p align="center">
  <a href="https://github.com/sowjithanumola/Omni-Browser/releases/tag/v1.0.0"><img alt="Release" src="https://img.shields.io/badge/Release-v1.0.0-2563EB?style=flat-square"></a>
  <img alt="Platform" src="https://img.shields.io/badge/Platform-Android-3DDC84?style=flat-square&logo=android&logoColor=white">
  <a href="https://omni-browser-seven.vercel.app"><img alt="Website" src="https://img.shields.io/badge/Website-omni--browser--seven.vercel.app-64748B?style=flat-square"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/License-MIT-64748B?style=flat-square"></a>
</p>

## Download for Android

<p align="center">
  <a href="https://github.com/sowjithanumola/Omni-Browser/releases/tag/v1.0.0"><strong>Download Omni Browser v1.0.0</strong></a>
  &nbsp; · &nbsp;
  <a href="https://omni-browser-seven.vercel.app">Project website</a>
</p>

Get the Android release from [GitHub Releases](https://github.com/sowjithanumola/Omni-Browser/releases/tag/v1.0.0). Open the release, download the provided APK asset, and install it on your Android device. Android may ask you to allow installation from the app or browser used to download the APK.

## About Omni Browser

Omni Browser is an Android web browser built around a clean browsing workspace. Its interface brings search, shortcuts, tabs, and browsing tools together, with layouts and controls designed to support multitasking on larger Android screens.

## Features

- **Customizable start page** — quick search, editable website shortcuts, and recent activity.
- **Multiple search engines** — switch between Google, DuckDuckGo, Bing, Brave Search, Startpage, Ecosia, and Wikipedia.
- **Split-screen browsing** — view two browser panes side by side.
- **Activity and recovery** — review recent browsing activity and reopen recently closed tabs.
- **Tab organization** — horizontal compact tabs, vertical sidebar, and workspace-style tab layouts.
- **Bookmarks and history** — access saved pages and browsing history.
- **Downloads** — a dedicated downloads screen.
- **Privacy and security controls** — settings for tracking prevention, third-party cookies, HTTPS-only browsing, JavaScript, and clearing browsing data.
- **Private browsing mode** — private browser mode is included.
- **Browser modes** — selectable browser-inspired configurations are included in the app.
- **Built-in AI assistant interface** — an assistant panel is present in the application.

Feature availability and behavior may depend on the selected browser mode, Android System WebView, and the website being visited.

## Application Screenshots

| Start Page & Search | Split Screen Browsing |
| :---: | :---: |
| ![Omni Browser Start Page](screenshots/home.jpg) | ![Omni Browser Split Screen](screenshots/split-screen.jpg) |

| Search Engine Selector | Recent & Recently Closed | App Icon |
| :---: | :---: | :---: |
| ![Search Engine Selector](screenshots/different%20search%20engines.jpeg) | ![Recent Activity](screenshots/activity.jpg) | ![Omni Browser App Icon](screenshots/app-icon.jpg) |

## Installation

### Install the released APK

1. Open the [v1.0.0 GitHub release](https://github.com/sowjithanumola/Omni-Browser/releases/tag/v1.0.0).
2. Download the APK attached to the release.
3. Open the downloaded APK on your Android device.
4. If Android requests it, allow installation for the app used to open the APK, then follow the on-screen installer.

### Build from source

The repository includes a Gradle wrapper and an Android GitHub Actions workflow that builds a debug APK.

Requirements:
- JDK 17
- Android SDK
- Git

Build on a machine with the Android SDK configured:

```bash
git clone https://github.com/sowjithanumola/Omni-Browser.git
cd Omni-Browser
./gradlew assembleDebug
```

On Windows, use:

```powershell
git clone https://github.com/sowjithanumola/Omni-Browser.git
cd Omni-Browser
.\gradlew.bat assembleDebug
```

The debug APK is generated at `app/build/outputs/apk/debug/`. The repository's GitHub Actions workflow also runs a debug APK build on pushes to `main` and can be started manually from the Actions tab.

## Privacy and Security

The app includes user-facing controls for tracking prevention, third-party cookies, HTTPS-only browsing, JavaScript, and clearing selected browsing data. The source also contains a host-based tracker blocklist used when tracking protection is active.

The Android manifest requests network and network-state access and sets Android backup to disabled. These implementation details should not be interpreted as a guarantee of complete anonymity or protection from every tracker. Review the source code and the permissions/settings on your device before use.

## Technology Stack

Verified from the project build configuration and source:

- **Kotlin**
- **Android SDK** (compile SDK 37; minimum SDK 24; target SDK 37)
- **Jetpack Compose** and Material 3
- **Android System WebView (Chromium)** as the browser engine
- **AndroidX** libraries, including Activity Compose, Lifecycle, DataStore, and Room
- **Kotlin Coroutines**
- **Firebase AI** and Firebase App Check dependencies
- **Gradle Kotlin DSL** with a version catalog

## Project Structure

A simplified view of the repository's main source and build files:

```text
Omni-Browser/
├── .github/
│   └── workflows/
│       └── build-apk.yml
├── app/
│   ├── build.gradle.kts
│   └── src/
│       ├── androidTest/
│       ├── main/
│       │   ├── java/com/example/
│       │   │   ├── ai/
│       │   │   ├── data/
│       │   │   ├── di/
│       │   │   ├── engine/
│       │   │   ├── ui/
│       │   │   │   ├── components/
│       │   │   │   ├── screens/
│       │   │   │   └── theme/
│       │   │   └── viewmodel/
│       │   └── res/
│       └── test/
├── gradle/
│   ├── wrapper/
│   └── libs.versions.toml
├── build.gradle.kts
├── settings.gradle.kts
├── codemagic.yaml
└── LICENSE
```

## Version Information

- **Current documented release:** v1.0.0
- **Android version name in Gradle:** 1.0
- **Version code:** 1
- **Minimum Android SDK:** 24
- **Target Android SDK:** 37

## Developer

**Sowjith Anumola** — [GitHub](https://github.com/sowjithanumola)

## License

This project is licensed under the [MIT License](LICENSE).

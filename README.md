<div align="center">

<img src="icon.png" width="128" height="128" alt="Routine Meeting icon">

# Routine Meeting

**Meetings happen. Notes shouldn't require you to take them.**

Free Mac meeting recorder. No bot joins the call. Your audio stays on your Mac. No limits on recordings, minutes or meetings.

[Website](https://mathguimaraes.github.io/routine-meeting/) · [Download for macOS](https://github.com/mathguimaraes/routine-meeting/releases/latest) · Apple Silicon · macOS 14.2+

[![en](https://img.shields.io/badge/lang-en-red.svg)](README.md)
[![es](https://img.shields.io/badge/lang-es-yellow.svg)](README.es.md)
[![pt--br](https://img.shields.io/badge/lang-pt--br-green.svg)](README.pt-BR.md)
[![ja](https://img.shields.io/badge/lang-ja-blue.svg)](README.ja.md)
[![de](https://img.shields.io/badge/lang-de-orange.svg)](README.de.md)
[![fr](https://img.shields.io/badge/lang-fr-lightgrey.svg)](README.fr.md)
[![ko](https://img.shields.io/badge/lang-ko-blueviolet.svg)](README.ko.md)
[![zh--cn](https://img.shields.io/badge/lang-zh--cn-critical.svg)](README.zh-CN.md)

</div>

---

<div align="center">
<img src="docs/screenshots/app-main.png" width="760" alt="Routine Meeting main window: meeting list, weekly stats and recent meetings">
</div>

## The problem

You join a call, and the second it gets interesting you have to choose: pay attention, or write it down. Miss the meeting's start scrambling for a notes app. Forget to hit record. Get to Friday with six meetings' worth of decisions and action items living nowhere but your memory.

Most recording tools make this worse, not better — they need you to remember to press start, they dump raw audio to some server, and half of them can't tell your voice from everyone else's.

## What Routine Meeting does

Routine Meeting sits quietly in your menu bar and handles the whole thing without being asked:

- **Notices you're in a meeting and detects meetings in *any* app.** It's not a Zoom/Meet/Teams integration with a fixed list of supported apps; it listens for the mic + system-audio pattern of an actual conversation. That means it works the same way for Google Meet, Zoom, Microsoft Teams, Webex, Slack huddles, Discord, FaceTime, WhatsApp calls, or a phone call relayed to your Mac — anything with two-way audio, no setup per app. Since 1.14 a small prompt asks before recording starts (nothing records until you tap Record); a Settings switch turns the prompt off to record automatically.
- **Transcribes it entirely on your Mac.** Parakeet v3 (through [FluidAudio](https://github.com/FluidInference/FluidAudio)) transcribes an hour-long call in a few minutes; [WhisperKit](https://github.com/argmaxinc/WhisperKit) is still available as an option — audio never leaves your machine.
- **Dictates in any app (beta).** Hold Fn, speak, release — the text is transcribed on-device and pasted where your cursor is.
- **Knows what you said vs. what everyone else said.** Mic and system audio are captured and split separately, so summaries are attributed to the right person.
- **Turns the transcript into something useful** — a title, a bullet summary and action items.

For the AI layer you bring your own API key (Gemini, Claude, ChatGPT or Perplexity; a [Gemini key](https://aistudio.google.com/apikey) has a free tier) — or skip the key entirely and run a local model on-device.

## Why it's built this way

- **App-agnostic by design.** Most meeting recorders only work with a couple of big-name apps because they integrate against each one's SDK. Routine Meeting instead captures at the system audio level — every app that makes sound on your Mac is fair game, so it doesn't matter what your team, your client, or your family standardized on.
- **Local-first.** Recording and transcription happen on your Mac regardless of whether you ever add an API key. Audio never leaves your Mac, and your transcript text goes out only if you use a cloud AI provider or another AI tool you choose. The app also makes a few small network calls, listed on the [privacy page](https://mathguimaraes.github.io/routine-meeting/privacy/).
- **No accounts, no subscription.** It's a native app, not a SaaS wrapper. You own the DMG, you own your data.
- **Built for how meetings actually go.** False starts (music, a stray voice message) don't turn into phantom recordings; a dropped mic mid-call doesn't silently lose half your transcript.

## How Routine Meeting is different

Most meeting assistants, whether they use a visible bot (Fireflies, Otter) or "botless" capture (Fellow, Fathom), still send your recording and transcript to their servers for processing. Routine Meeting takes a different approach: everything happens on your Mac.

- **Your audio never leaves your Mac.** Recording and transcription run on-device. This is true even compared to tools that market themselves as "botless," since botless just means no visible participant joins the call, not that your data stays local. With local summaries your transcripts stay on your Mac too; if you turn on a cloud AI provider, only the transcript text goes to it.
- **Works across every app, automatically.** Routine Meeting detects meetings by listening for the mic + system-audio pattern of a real conversation, not by joining as a participant or hooking into a specific app's API. That means Google Meet, Zoom, Teams, Webex, Slack huddles, Discord, FaceTime, or a phone call relayed through your Mac all work the same way, with zero per-app setup.
- **Bring your own key, or skip the cloud entirely.** AI summaries use your own API key (Gemini, Claude, ChatGPT or Perplexity), or you can run a local model with no key so transcripts stay on your Mac. The app does make a few small network calls (update check, one anonymous ping a day, model downloads on first use); see the [privacy page](https://mathguimaraes.github.io/routine-meeting/privacy/).
- **Connects to your AI apps (optional).** In Settings, switch on Claude Desktop, Claude Code, Codex and others one by one, then ask them about your meetings. It runs on your Mac and stays off for every app until you turn it on.
- **No account, no subscription.** Routine Meeting is free and doesn't ask you to sign up for anything.

### What we don't have (yet)

To be upfront: Routine Meeting is a solo-built macOS app, not a funded platform. A few things Fireflies, Fellow, and similar tools offer that Routine Meeting doesn't:

- Team sharing or a shared knowledge base (notes stay on your Mac; keyword search across your own meetings is built in)
- Integrations with CRMs, Slack, ATS tools, or dialers
- Enterprise compliance certifications (SOC 2, HIPAA, GDPR)
- Windows or mobile support

If you need any of those today, a platform like Fireflies or Fellow is probably the better fit, especially for regulated industries where those certifications matter. If what you want is something that never leaves your Mac and doesn't need a bot (or a cloud account) to work, that's exactly the gap Routine Meeting fills.

## Compared with other apps

Written comparisons with dated sources. I build Routine Meeting, so each page says what it does worse, and [how I research and correct them](https://mathguimaraes.github.io/routine-meeting/methodology/) is public.

- [Granola alternative for Mac](https://mathguimaraes.github.io/routine-meeting/blog/granola-alternative-mac/)
- [Otter alternative for Mac](https://mathguimaraes.github.io/routine-meeting/blog/otter-alternative-mac/)
- [MacWhisper alternative for meetings](https://mathguimaraes.github.io/routine-meeting/blog/macwhisper-alternative-for-meetings/)
- [Talat alternatives for Mac](https://mathguimaraes.github.io/routine-meeting/blog/talat-alternative-mac/)
- [Meetily alternatives for Mac](https://mathguimaraes.github.io/routine-meeting/blog/meetily-alternative-mac/)
- [Meeting transcription without a bot: bot, botless and on-device](https://mathguimaraes.github.io/routine-meeting/blog/meeting-bot-vs-no-bot-vs-on-device/)

## Specs and limits

| | |
|---|---|
| **Price** | Free. No account. No limits on recordings, minutes or meetings. |
| **Works on** | macOS 14.2 or later, Apple Silicon |
| **Recording** | Microphone and system audio as separate tracks, in any app. No bot joins the call. |
| **Transcription** | On your Mac with Parakeet v3 (about 0.6 GB, downloaded on first use); Whisper optional. Parakeet can drift between languages in calls that mix Spanish, Portuguese and English. |
| **Speaker labels** | You versus everyone else. Not individual names. |
| **Summaries** | A local model, or your own API key for Gemini, Claude, ChatGPT or Perplexity |
| **Source code** | Closed, by the author's choice. Signed and notarized by Apple. |
| **Not included** | Team sharing, integrations, compliance certificates, Windows or mobile |

## FAQ

**Is it free?** Yes, with no limits on recordings, minutes or meetings and no account.

**Does it use a meeting bot?** No. It records your microphone and the Mac's system audio. No participant joins the call. [Details](https://mathguimaraes.github.io/routine-meeting/blog/record-system-audio-and-microphone-mac/).

**Is it open source?** No. The source is closed by the author's choice. The app is signed and notarized, and you can [check its network behavior yourself](https://mathguimaraes.github.io/routine-meeting/verify/). [More on the source question](https://mathguimaraes.github.io/routine-meeting/blog/is-routine-meeting-open-source/).

**Does it work with Zoom, Google Meet and Teams?** Yes, and with any other app that plays call audio on your Mac.

**Does audio leave my Mac?** No. Transcripts also stay on your Mac unless you turn on a cloud AI provider.

## Install

1. Download the latest `RoutineMeeting.dmg` from [Releases](https://github.com/mathguimaraes/routine-meeting/releases/latest).
2. Open the DMG and drag **Routine Meeting** into **Applications**.
3. Launch it. A short setup guide walks you through each permission — why it's needed, then the system prompt (Microphone, Screen Recording, Launch at Login, Accessibility, Notifications) — and lets you add a Gemini key or skip to on-device mode. The Screen Recording step is what captures other participants' audio and triggers the purple recording-indicator dot; that's expected and required.
4. Re-run this guide anytime from the menu bar icon → **Setup Guide…**.

Recordings older than 7 days are deleted automatically once they're transcribed (transcripts/summaries are kept forever) — configurable in Settings → Storage, with a manual "Free Up Space Now" button.

Routine Meeting checks for updates automatically (via [Sparkle](https://sparkle-project.org)) and notifies you in-app when a new version is ready.

## Privacy

Audio never leaves your Mac. Transcripts stay on your Mac too unless you turn on a cloud AI provider, and then only the transcript text goes out. A few small network calls remain (update check, one anonymous daily ping you can turn off, model downloads on first use); the full list is on the [privacy page](https://mathguimaraes.github.io/routine-meeting/privacy/), and you can [check it yourself](https://mathguimaraes.github.io/routine-meeting/verify/). If you connect an AI app yourself (Settings → Connect to AI apps), that app can read the meetings you ask it about; Routine Meeting sends nothing, and that app's own privacy policy applies to what it does with the text.

The app also sends one anonymous ping per day (a random ID with no meeting content, name, or email) so I can see rough usage. It's on by default; turn it off anytime in Settings → Privacy with no other change in behavior.

## Feedback / Issues

Menu bar icon → **Send Feedback…** in the app, or open an [issue](https://github.com/mathguimaraes/routine-meeting/issues) here.

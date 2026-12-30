---
title: "Best free no-bot meeting recorders for Mac (2027): what each one says it does and costs"
seo_title: "Best free no-bot meeting recorders for Mac (2027)"
categories: [blog]
description: "Eight free or mostly free Mac meeting recorders that do not send a bot into your call, compared on price limits, macOS version, local transcription and source code, from each project's own page."
date: 2026-11-30
last_modified_at: 2026-12-30
faq:
  - q: "Is Routine Meeting really free, with no limits?"
    a: "Yes. Routine Meeting is free, with no caps on recordings, minutes or meetings (owner statement, 2026-11-30). It is in public beta."
  - q: "Does Routine Meeting send a bot into my call?"
    a: "No. It records the microphone and system audio on your Mac, so nothing joins the meeting."
  - q: "What does Routine Meeting need to run?"
    a: "An Apple Silicon Mac on macOS 14.2 or later."
  - q: "Is Routine Meeting open source?"
    a: "No. The source is closed by the author's choice. The GitHub repository holds downloads, the update feed and this website."
itemlist:
  - Routine Meeting
  - Mumr
  - Nootle
  - Amanu
  - Narada
  - Transcripted
  - echo99
  - OpenOats
---

**Short answer:** If you want a free Mac meeting recorder with no bot, no account and no usage limits, the apps below all qualify in some form. They differ on macOS version, whether the source is open, what is free and what costs extra, and where summaries are written. Pick on those four things, not on the feature list.

*Disclosure: I build Routine Meeting, a free macOS app in public beta (Apple Silicon, macOS 14.2+). It is in the table so you can compare it, and it is the one I know best. I did not install or test the other apps. Every fact about them is what their own page said on **2026-11-30**, with a link. Pages change, so check the link before you decide. [How I research and correct these pages](/routine-meeting/methodology/).*

*Last updated: 2026-12-30 (title year moved to 2027; 2026-12-28: added OpenOats, Narada start behavior and speaker labels re-read).*

## The comparison

| App | Price and limits, as stated | macOS | Transcription | Source code |
|---|---|---|---|---|
| **Routine Meeting** | Free, no account, no limits on recordings, minutes or meetings | 14.2+, Apple Silicon | On your Mac (Parakeet v3, Whisper optional) | Closed, signed and notarized |
| [Mumr](https://mumr.app/) | Mac price not stated on its page; no free-tier limits listed | 15+, Apple silicon recommended | On your Mac, works offline (Apple Speech, WhisperKit or Parakeet) | Not open source |
| [Nootle](https://nootle.ai/) | Core features free, no account; Pro was listed at $2.99 a month, $29.99 a year or $49.99 once on 2026-12-07; no free caps listed | 14+, Apple Silicon only | On your Mac (Parakeet), works without internet | Open source (MIT) |
| [Amanu](https://github.com/gsamat/amanu) | No price on the repository page I read | 14.2+; on-device transcription needs Apple Silicon | On your Mac (Parakeet, Whisper or GigaAM); models download first | Open source (MIT) |
| [Narada](https://www.getnarada.app/) | Recording and transcription free with no minute or meeting limit; on-device AI free on Apple Silicon; Pro AI from $6.99 a month | 15.6+; Intel can record and transcribe | On your Mac (Parakeet TDT v3), 25 European languages; starts from your calendar or by hand; voices split on-device as Speaker 1, 2 (re-read 2026-12-27) | Not stated on the page I read |
| [Transcripted](https://github.com/r3dbars/transcripted) | Free, no account | 26 (Tahoe) or later, Apple silicon | On your Mac, models included, 25 European languages by default | Open source (MIT) |
| [echo99](https://www.echo99.app/best-bot-free-meeting-recorders-mac) | Free, no account, no limits listed | 15+, Apple silicon or Intel | On your Mac, 25 languages | Not stated on the page I read |
| [OpenOats](https://openoats.com/) | Free; recording starts by hand (menu-bar click or a keyboard shortcut), the page does not mention detecting meetings | 14.2+, Apple Silicon | On your Mac by default, cloud optional; your mic is labeled "You", the Mac audio "Them" (page read 2026-12-27) | Open source (MIT) |

## What the differences mean

- **macOS version is the first filter.** Transcripted needs macOS 26, Mumr and echo99 need 15, Narada needs 15.6, and Routine Meeting, Nootle, Amanu and OpenOats work from 14 or 14.2. If you are on an older macOS, that already shortens the list.
- **Open source versus closed.** Nootle, Amanu and Transcripted publish their code under the MIT license, so anyone can read what they do. Routine Meeting is [closed source by the author's choice](/routine-meeting/blog/is-routine-meeting-open-source/), and Mumr's page says it is not open source yet. If you need to inspect the code, choose an open one. Routine Meeting offers [a way to check its network behavior yourself](/routine-meeting/verify/) instead.
- **"Free" can mean different things.** Narada separates free recording and transcription from paid cloud AI. Nootle has a paid Pro tier. Mumr's page does not state the Mac price. Routine Meeting has no paid tier today.
- **Summaries are where privacy can change.** Several of these apps can send transcript text to a cloud AI if you choose one, including Mumr, Nootle, Narada and Routine Meeting. Audio stays on the Mac in the apps whose pages say so. Check each app's setting before you rely on "local".
- **Speaker labels and files differ.** echo99 saves your microphone and the Mac's audio as two separate files and labels voices "Me" and "Them". Transcripted saves transcripts as Markdown files and leaves summaries to your own AI. Narada saves plain files in a folder you pick.

## Who each one fits

- **Routine Meeting:** you want the recorder to detect calls in any app (it asks before recording by default, or starts by itself if you switch that on), no limits, and a menu-bar app you set up once. It lacks team sharing, integrations, compliance certificates and Windows or mobile versions.
- **Mumr:** you are on a recent macOS and want local transcription with several engines.
- **Nootle:** you want open source with an optional paid tier.
- **Amanu:** you want open source that also runs on Windows.
- **Narada:** you want unlimited free recording and transcription and may pay for cloud AI later.
- **Transcripted:** you are on macOS 26 and want plain Markdown files you can feed to your own AI.
- **echo99:** you want separate recordings of your voice and the others, on Apple silicon or Intel.
- **OpenOats:** you want open source (MIT) with a manual start and the same macOS floor as Routine Meeting.

## Quick answers about Routine Meeting

**Is Routine Meeting really free, with no limits?** Yes. Routine Meeting is free, with no caps on recordings, minutes or meetings (owner statement, 2026-11-30). It is in public beta.

**Does Routine Meeting send a bot into my call?** No. It records the microphone and system audio on your Mac, so nothing joins the meeting.

**What does Routine Meeting need to run?** An Apple Silicon Mac on macOS 14.2 or later.

**Is Routine Meeting open source?** No. The source is closed by the author's choice. The GitHub repository holds downloads, the update feed and this website.

## What I did not test

I did not install, run or measure any of these apps, including accuracy, speed, battery use or whether their privacy claims hold on the network. "As stated" means what the page says, not that I checked it. Language lists, prices and macOS versions change often. If a fact here is wrong, tell me through [an issue](https://github.com/mathguimaraes/routine-meeting/issues) and I will correct it and note the correction on the methodology page.

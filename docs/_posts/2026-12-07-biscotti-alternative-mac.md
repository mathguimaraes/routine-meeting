---
title: "Biscotti alternative for Mac: Biscotti and Routine Meeting compared (free, no bot, on-device)"
seo_title: "Biscotti vs Routine Meeting: free no-bot Mac recorders"
categories: [blog]
description: "Biscotti and Routine Meeting are both free Mac meeting recorders with no bot and on-device transcription. Compared on macOS version, speaker names, how recording starts, models and source code."
date: 2026-12-07
faq:
  - q: "Is Biscotti free?"
    a: "Yes. Biscotti's README says it is free with no account or subscription. It does not state any usage limits."
  - q: "Does Biscotti need macOS 15?"
    a: "Per its README, it needs an Apple Silicon Mac (M1 or later) and macOS 15 or later. Routine Meeting runs on macOS 14.2 or later, also on Apple Silicon."
  - q: "Is Biscotti open source?"
    a: "It is source-available. Its README names the PolyForm Perimeter License 1.0.1 and the code is public on GitHub. Routine Meeting is closed source."
  - q: "Which one names the people in a meeting?"
    a: "Biscotti. Per its README it separates speakers and matches voiceprints against past meetings. Routine Meeting only separates you from everyone else."
  - q: "Do either of them send a bot into the call?"
    a: "No. Both record the Mac's audio directly, so nothing joins the call and other people are not notified by a bot."
---

**Short answer:** Biscotti and Routine Meeting are both free, bot-free Mac meeting recorders that transcribe on your Mac. Choose Biscotti if you want named speakers and are on macOS 15 or later. Choose Routine Meeting if you are on macOS 14.2 or later, or want the option of cloud summaries through your own API key.

*Disclosure: I build Routine Meeting. Facts about Biscotti come from its GitHub README and releases page, read through a stored copy on 2026-10-12 and 2026-12-07, and from its AlternativeTo listing. Check the repository for anything that may have changed since.*

## The comparison

| | Biscotti | Routine Meeting |
|---|---|---|
| Price | Free, no account, no usage limits stated | Free, no account, no limits on recordings, minutes or meetings |
| macOS | 15 or later, Apple Silicon (M1+), 16 GB RAM recommended | 14.2 or later, Apple Silicon |
| Bot | None | None |
| Transcription | On your Mac, Whisper V3 Turbo, 99 languages | On your Mac, Parakeet v3, Whisper in Settings |
| Summaries | Local Gemma models | A local model, or your own API key for Gemini, Claude, ChatGPT or Perplexity |
| Speaker labels | Separates speakers, matches voiceprints against past meetings, infers names | You versus everyone else, not individual names |
| How recording starts | Detects active audio apps and suggests recording; nothing records until you click record | Detects meetings from mic and system audio; since 1.14 it asks before recording, and a setting makes it automatic |
| Source code | Public on GitHub under PolyForm Perimeter 1.0.1 (source-available) | Closed; signed and notarized by Apple |

## What the differences mean

**Speaker names.** This is Biscotti's clearest advantage. If you need to know which colleague said what, Routine Meeting does not do that today.

**macOS version.** Biscotti asks for macOS 15. If your Mac is on 14.x, Routine Meeting is the one of the two that runs.

**Cloud or local summaries.** Biscotti runs its own local models. Routine Meeting can do that too, and also lets you send transcript text, never audio, to your own API key if you prefer a stronger model.

**Source code.** You can read Biscotti's code. Routine Meeting is closed, so you cannot audit it; the [verify page](/routine-meeting/verify/) shows how to check what it sends from your own Mac.

## What I did not test

I did not run Biscotti. I did not compare transcript accuracy, speed or memory use between the two. Biscotti's current macOS requirement and release status come from its README and releases page as read through a stored copy, which may be out of date.

## Sources

- Biscotti README: [github.com/scosman/Biscotti](https://github.com/scosman/Biscotti) (stored copy retrieved 2026-10-12)
- Biscotti releases: [github.com/scosman/Biscotti/releases](https://github.com/scosman/Biscotti/releases) (stored copy retrieved 2026-12-07; shows v1.0.0 and a v1.1.0 pre-release)
- AlternativeTo listing: [alternativeto.net/software/biscotti](https://alternativeto.net/software/biscotti/) (read 2026-12-07; lists it as free and source available)
- Routine Meeting: [homepage specs](/routine-meeting/#specs) and [verify page](/routine-meeting/verify/)

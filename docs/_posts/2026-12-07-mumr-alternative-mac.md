---
title: "Mumr alternative for Mac: engines, summaries and what to compare"
seo_title: "Mumr alternatives for Mac (2026)"
categories: [blog]
description: "Mumr is an on-device Mac meeting recorder with three transcription engines and no bot. What its own page says about price, macOS and summaries, and which alternatives to compare."
date: 2026-12-07
faq:
  - q: "Does Mumr use a meeting bot?"
    a: "No. Per mumr.app on 2026-12-07 it records the microphone and the Mac's system audio."
  - q: "What macOS does Mumr need?"
    a: "macOS 15 or later, with Apple Silicon recommended, per its page."
  - q: "Is Mumr open source?"
    a: "Not yet. Its page says the team is considering it."
---

**Short answer:** Mumr is a good fit if you are on **macOS 15 or later** and want a choice of transcription engines. Look at alternatives if you are on macOS 14, need a stated price, or want open source. Close options are [Routine Meeting](/routine-meeting/), [Nootle](/routine-meeting/blog/nootle-alternative-mac/) and [HyNote](/routine-meeting/blog/hynote-alternative-mac/).

*Disclosure: I build Routine Meeting, one of the options below, and it is in public beta. Facts about Mumr come from mumr.app (read 2026-12-07). Facts about Routine Meeting come from its own docs. If something has changed, tell me and I will fix it.*

## What Mumr says it does

Per mumr.app on 2026-12-07:

- **Mac price:** not stated. The page says only that it is on the Mac App Store.
- **Requirements:** macOS 15 or later, Apple Silicon recommended. Apple Intelligence summaries need Apple Silicon and macOS 26, and the local summary model needs macOS 26.4.
- **Transcription:** on-device and offline, with three engines: Apple Speech, WhisperKit and Parakeet.
- **Bot:** none. It records the microphone and system audio.
- **Speakers:** labels such as Speaker 1 and You on Apple Silicon, with a separate model of about 221 MB. The page advises checking suggested names.
- **Summaries:** the default picks sentences from the transcript. Options are Apple Intelligence, a local model, your own Anthropic or OpenAI key, or a local command-line tool. Cloud options send the transcript to that provider.
- **Account and servers:** the page says no Mumr account and no Mumr server. It sends anonymous usage analytics and crash reports with no meeting content.
- **Open source:** not yet, per the page.
- **Not stated on the page:** supported languages.

## Why look at alternatives

- **macOS 14 users.** Mumr needs macOS 15.
- **Price clarity.** The Mac price is not on its page.
- **Open source.** Not today.

## The alternatives

### Routine Meeting (free)

A menu-bar app that detects a call from your microphone plus audio from another app, so it does not depend on a list of supported apps. Since 1.14 it asks before recording by default; one Settings switch makes it record automatically.

- **Capture:** microphone and system audio, audio only, no bot.
- **Transcription:** on your Mac with Parakeet v3 (Whisper is an option). Your side is labeled "What you said" and everyone else's "What others said".
- **Summaries:** optional, with a local model or your own API key.
- **Price and account:** free, no account, no recording limit.
- **Requirements:** Apple Silicon, macOS 14.2 or later.
- **Limits:** closed source, no named speakers, no team sharing or integrations. See [how to verify what it does](/routine-meeting/verify/).

### Nootle

Free, MIT licensed, macOS 14 and Apple Silicon. See [Nootle alternatives](/routine-meeting/blog/nootle-alternative-mac/).

### HyNote

Free Mac app, macOS 14 or later, Intel and Apple Silicon. See [HyNote alternatives](/routine-meeting/blog/hynote-alternative-mac/).

## Choose Mumr if

You are on macOS 15 or later, want to pick the transcription engine, and are fine with an unstated price. Choose Routine Meeting if you are on macOS 14.2 or want no price question. The [full comparison](/routine-meeting/blog/best-free-no-bot-meeting-recorders-mac-2026/) covers more apps.

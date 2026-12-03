---
title: "Does Routine Meeting record system audio and the microphone? Yes, as two tracks"
seo_title: "Record system audio and mic on Mac: Routine Meeting"
categories: [blog]
description: "Yes. Routine Meeting for Mac records your microphone and the Mac's system audio as separate tracks, with no bot in the call. Permissions, requirements and limits."
date: 2026-12-03
faq:
  - q: "Does Routine Meeting record system audio and the microphone?"
    a: "Yes. It records your microphone and the Mac's system audio as separate tracks, so the transcript can tell you apart from everyone else."
  - q: "Does it record the screen?"
    a: "No. The screen and system audio recording permission is used only to hear the other participants' audio."
---

**Yes. Routine Meeting records your microphone and your Mac's system audio, as two separate tracks.** Your voice comes from the microphone and the other people come from the system audio, so no bot has to join the call. Routine Meeting is a free Mac app that I build.

## What you need

- A Mac with Apple Silicon and macOS 14.2 or later.
- Microphone permission, for your side.
- Screen and system audio recording permission, for the other side. The app takes audio only, not video or screen content. macOS shows its recording indicator while it captures.

## How a recording starts

The app detects calls in any app, including Zoom, Google Meet, Microsoft Teams, Slack huddles, Discord and FaceTime. Since version 1.14, a small prompt asks first and nothing records until you tap Record. A switch in Settings turns the prompt off so it records automatically.

## Where the audio goes

Audio never leaves your Mac, and transcription runs on it. With a local model for summaries, the transcript stays there too. If you choose a cloud AI provider with your own key, the transcript text goes to that provider. By default, raw audio is deleted 7 days after it is transcribed, and you can change that.

## Limits

- Speaker labels are you versus everyone else, not individual names.
- There is no video recording, and no Windows or mobile version.
- Parakeet, the default transcription model, can drift between languages in calls that mix Spanish, Portuguese and English.
- Laws on recording differ by place, and many require everyone's consent. Tell the people on the call.

[Download the latest release](https://github.com/mathguimaraes/routine-meeting/releases/latest) or read [how to check its network behavior yourself](/routine-meeting/verify/).

---
layout: post
title: "v1.14: Ask Claude, Codex and other AI apps about your meetings"
description: "Connect the AI apps you already use, one by one, so they can look up your summaries, action items and transcripts. Off until you turn each one on."
categories: [updates]
date: 2026-12-01
version: "1.14.0"
---

Routine Meeting 1.14 lets the AI apps you already use read your meetings, when you ask them to.

**Connect AI apps, one at a time**

In Settings, under "Connect to AI apps", Routine Meeting lists the supported apps it finds on your Mac: Claude Desktop, Claude Code, Codex, Cursor, Windsurf, Gemini CLI and LM Studio. Each has its own switch, and all are off until you turn them on. Switching one on adds a small entry to that app's own settings file; switching it off removes it. Restart the AI app once after connecting it.

Then ask it things like "What were the action items from my last meeting?" or "Find where we talked about pricing". The app can list your meetings, read a summary, read a transcript and search across all of them.

**How it stays private**

The connection is a small read-only helper that runs on your Mac and has no network access of its own. Routine Meeting sends nothing. What the AI app does with the text it receives is covered by that app's own privacy policy, which is why every app is off by default. The [privacy policy](/routine-meeting/privacy/) explains this in full.

ChatGPT and other apps that only connect to servers hosted online can't use this. They have no way to reach a helper on your Mac.

**Save meetings as Markdown files**

Optionally, each finished meeting can be saved as a Markdown file (summary, action items and transcript) in a folder you choose, and updated when the summary finishes. Point an Obsidian vault or a project folder at it to pick meetings up automatically. It is off by default.

**Also in this version**

- Meetings with no transcript are skipped when an AI app asks for your latest meeting.
- **Ask before recording.** When a call is detected, a small prompt now asks whether to record it. Nothing is recorded until you tap Record. You can turn this off in Settings, under meeting detection, to go back to recording automatically.
- **Fixed meetings staying untitled.** If automatic summaries were on, an on-device summary could wait for its own meeting to finish and never run, and every later summary queued behind it. Summaries now run once the transcript is done.
- **No lookups for models you already have.** Once a transcription or summary model is on your Mac, the app loads it from disk instead of checking the model host first.
- **Your data folder has a new name.** The folder in Application Support is now called "Routine Meeting" instead of "MeetingMind". The first launch of 1.14 moves it for you, along with your meetings and recordings.

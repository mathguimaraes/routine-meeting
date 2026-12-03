---
title: "Is Routine Meeting open source? No. What you can check instead"
seo_title: "Is Routine Meeting for Mac open source?"
categories: [blog]
description: "No. Routine Meeting is a free Mac meeting recorder with closed source. What the license allows, what the GitHub repository holds, how to check the app yourself, and open-source options."
date: 2026-12-03
faq:
  - q: "Is Routine Meeting open source?"
    a: "No. Routine Meeting is free to use, but its source code is closed by the author's choice and is not distributed."
  - q: "Why is there a GitHub repository then?"
    a: "The repository holds release downloads, the update feed, the website and documentation, and the Claude plugin. It does not contain the app's source code."
---

**No. Routine Meeting is not open source.** It is a free Mac meeting recorder with no meeting bot, and its source code is closed by the author's choice. I build it.

## What the GitHub repository contains

[The public repository](https://github.com/mathguimaraes/routine-meeting) holds release downloads, the update feed, this website, documentation and a Claude plugin. It does not contain the app's source code.

## What the license allows

The [license](https://github.com/mathguimaraes/routine-meeting/blob/main/LICENSE) lets you download and use the app free of charge, for personal or commercial use. You may not redistribute, sell, modify, repackage or reverse engineer it, except where the law says that restriction cannot apply.

## What you can check without the source

- **Signing and notarization.** The app is signed and notarized by Apple. That is a malware check, not a review of what the app does.
- **Network connections.** You can watch what the app connects to with Terminal, Activity Monitor or a firewall such as LuLu or Little Snitch.
- **What it sends and when.** Audio never leaves your Mac. With local summaries your transcripts do not either. The app does make a few other network calls, such as an update check and an anonymous daily ping you can turn off.

[The verify page](/routine-meeting/verify/) gives the commands and the full list of calls. None of these checks is the same as reading the code.

## If you need open source

Choose an app that publishes its code. These three each showed an MIT license on their own page when I read it on **2026-11-30**. I have not installed or tested them.

- [Nootle](https://nootle.ai/)
- [Amanu](https://github.com/gsamat/amanu)
- [Transcripted](https://github.com/r3dbars/transcripted)

[The full comparison](/routine-meeting/blog/best-free-no-bot-meeting-recorders-mac-2026/) lists their macOS requirements and price limits.

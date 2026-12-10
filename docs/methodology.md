---
layout: default
title: How we research and correct our comparisons
seo_title: Methodology and corrections
description: How the comparison posts on this site are researched, what counts as a source, what we do not test, and a public log of corrections.
permalink: /methodology/
---

<article class="post" markdown="1">
<div class="section-inner post-inner" markdown="1">
<div class="post-body" markdown="1">

# How we research and correct our comparisons

*Last updated 2026-12-04.*

Routine Meeting is a free Mac meeting recorder, and I build it. The comparison posts on this site compare it with other apps, including paid ones that do some things better. This page says how those posts are made, so you can judge how far to trust them, and it keeps a public log of mistakes.

## Who writes the posts

I build Routine Meeting, and every comparison post says so in its first lines. Where a competitor is better for a job, the post says that too, and each post lists what Routine Meeting does not do.

## What counts as a source

- **Facts about another app** come from that app's own pages: its website, pricing page, security page, documentation and GitHub repository. Each post ends with a list of those sources and the dates they were read.
- **Facts about Routine Meeting** come from its own behavior and design, which I know first-hand.
- **News and legal claims** are attributed to the outlet that reported them and described as allegations when they are allegations. I do not read court filings unless a post says I did.
- **Search results** (for example, which pages appear for a query) are dated when they are cited.

## What we do not do

- **We do not install and test competing apps.** Statements such as "starts automatically" or "labels speakers" are what the vendor's own pages say. When a page is unclear, the post says "not stated" or "not checked" instead of guessing. A table cell reading "Not checked" means exactly that.
- **We do not take paid placement.** No one pays to be listed or ranked in these posts.
- **We do not rank ourselves first by default.** Recommendations are written per situation ("you want open source: Meetily or Muesli"), and the lists include the cases where another app is the better choice.

## Dates and changes

Prices, platforms and features change. Each post carries a "checked" date next to its sources, and a fact is only as current as that date. When a vendor changes something, the post is updated and the change is recorded below.

## Screenshots

Screenshots of other companies' websites are dated, credited as the property of their owners and used only for comparison. Diagrams are drawn from the same dated sources as the text.

## Recording and consent

Recording laws depend on where you and the others are, and many places require everyone's consent. The posts say this because it applies to every tool they compare, including ours. None of it is legal advice.

## Report a mistake

If something about your app or about Routine Meeting is wrong, tell me through [GitHub issues](https://github.com/mathguimaraes/routine-meeting/issues), with a link to the source if you have one. I will check it against the vendor's own page, fix the post and add a line to the log below, crediting you if you want to be named.

## Corrections log

| Date | Page | What was wrong | What changed |
|---|---|---|---|
| 2026-10-21 | Homepage | The "what it does not do" list said the app has no cross-meeting search and offers only a daily rollup. Keyword search across meetings shipped in v1.8 (2026-08-10). | The line now says team sharing is missing and that keyword search across your own meetings is built in. |
| 2026-11-16 | Homepage, READMEs and comparison posts | Several pages said Routine Meeting needs macOS 13 or later. The app has required macOS 14.2 since 1.12.3. | The requirement now reads macOS 14.2 or later. |
| 2026-11-16 | Comparison posts and glossary | The posts said Routine Meeting transcribes with WhisperKit, that its main window shows a "What you're discussing" home page, and (in one post) that it has no dictation. Version 1.13 (2026-11-16) switched meeting transcription to Parakeet v3, kept Whisper as an option, retired that home page and added a beta dictation mode. | Each statement about Routine Meeting now matches version 1.13. Statements about other apps are unchanged. The glossary has new Parakeet and Dictation entries. |
| 2026-11-16 | Comparison posts, glossary and READMEs | Posts said system audio is captured through ScreenCaptureKit, that recording starts after about ten seconds, that the app has no Dock icon, that search covers insights, and that it writes a daily recap and Insights. System audio uses a Core Audio tap (macOS 14.2+), the start delay defaults to 5 seconds once audio from another app is heard, a Dock icon shows while a window is open, search covers title, attendees, summary and transcript, and Insights and the daily report are gone since 1.11. | Each statement now matches the app. Release posts for 1.7, 1.8 and 1.10 carry an update note. |
| 2026-11-16 | Local AI post | The post implied an 8 GB Mac simply runs one model at a time. | It now says summaries wait for spare memory and can be slower on 8 GB. |
| 2026-11-19 | Privacy page | The page still said the app keeps insights and daily recaps and sends a notification when a daily recap is ready. Both features were retired in 1.11. | The page now says summaries and action items, and it describes connecting AI apps and Markdown copies. |
| 2026-12-01 | Comparison posts and glossary | Some pages said Routine Meeting makes no network calls with local summaries, or works offline. It makes a few small calls (update check, anonymous daily ping, model downloads), and fully offline use is untested. | The pages now say audio never leaves the Mac, local summaries keep the transcript on it, and a few network calls exist. |
| 2026-12-03 | README and security policy | Two lines still said nothing but an opted-in transcript could leave the Mac. | Both now mention the other network calls and link to the privacy page. |
| 2026-12-01 | Privacy page | The page said model downloads happen when you choose or first use a transcription model. The app also downloads the on-device summary model, and it contacted the model host to check files each time a model loaded, even when the files were already on the Mac. | The page now names the summary model. The app loads models that are already on disk without contacting the model host, and the page says so. |
| 2026-12-02 | Homepage, README and comparison posts | Pages said recording starts by itself. Since version 1.14 the app asks before recording by default. | The pages now say so and mention the setting that restores automatic recording. |
| 2026-12-04 | Comparison posts, glossary, README and homepage | Several pages named Gemini as the only cloud option for summaries; Claude, ChatGPT and Perplexity are also supported. One homepage card still said local mode makes no cloud calls at all. The Granola post's page title said "7 free" options when four are free. | The pages now name all four providers, the card says transcripts stay on your Mac, and the title says 7 local, 4 free. |
| 2026-12-07 | Translated homepages (es, pt-BR, de, fr, ja, ko, zh-CN) | The translations still said "no server" in the heading and description, and "nothing leaves your device" in the first comparison row. The app makes a few small network calls, so those claims were too broad. | The headings now say no bot, no account, and your audio stays on your Mac, and the row says your audio never leaves your Mac. |
| 2026-12-08 | Talat and Meetily posts and one figure | The side-by-side tables and the Talat figure still said Routine Meeting runs on macOS 13, although the 2026-11-16 correction said this was fixed. It needs macOS 14.2 or later. | Tables and figure now say 14.2. The Meetily post no longer says Meetily describes diarization as planned. |
| 2026-12-08 | Zoom, how-to, one-on-one, Otter, private, Talat and Meetily posts and one figure | Some lines still said recording starts by itself, which the 2026-12-02 correction should have covered. | They now say the app asks before recording by default. |
| 2026-12-10 | Translated READMEs (de, es, fr, ja, ko, pt-BR, zh-CN) | The feature bullet still said the app starts recording by itself and that there is no button to remember. Since version 1.14 it asks before recording by default. | The bullet now says it detects meetings in any app and that a prompt asks first, with a Settings switch for automatic recording. |

This log lists every correction since the comparison posts started on 2026-10-06, including small ones.

</div>
</div>
</article>

---
layout: default
title: Privacy Policy
description: What Routine Meeting stores, what it sends, and how to turn it off.
permalink: /privacy/
---

<article class="post" markdown="1">
<div class="section-inner post-inner" markdown="1">
<div class="post-body" markdown="1">

# Privacy Policy

Last updated: December 3, 2026

Routine Meeting is a Mac app that records and transcribes your meetings on
your own computer. This page explains what stays on your Mac, what the app
sends over the internet, and how to turn it off.

## The short version

- Your audio and transcripts stay on your Mac.
- No account is needed to use the app.
- Audio is never uploaded anywhere.
- Text leaves your Mac only if you turn on a cloud AI provider with your own
  key, and then only the transcript text goes to that provider.
- The AI Tools on a meeting are manual: clicking one copies a prompt with the
  transcript and opens the AI assistant you chose in your browser. That text
  leaves your Mac only when you click.
- If you connect an AI app (Settings, Connect to AI apps), that app can read
  the meetings you ask it about. Routine Meeting itself sends nothing, and the
  AI app's own privacy policy covers what it does with the text. Every app is
  off until you turn it on.
- The app sends one small anonymous ping per day. You can turn it off.

## What stays on your Mac

- Recordings (microphone and system audio), transcripts, summaries, action
  items and any Markdown copies you choose to save.
- Your settings and any API keys you enter.
- Dictation is transcribed on your Mac and its temporary recording is deleted right after. A debug switch in Settings can keep your last 20 dictation recordings on your Mac; it is off by default.
- By default, the raw audio of a meeting is deleted 7 days after it has been
  transcribed. You can change this in Settings, or delete meetings yourself.
  Transcripts and summaries are kept until you delete them.

The app does not capture video or screen content. Screen and system audio
recording permission is used only to hear the other participants' audio.

## Permissions the app asks for

| Permission | Why |
|---|---|
| Microphone | To detect and record your side of a meeting. |
| Screen and system audio recording | To record the other participants' audio. Audio only. |
| Notifications | To tell you when a transcript or summary is ready. |
| Accessibility (optional) | To paste your meeting prompt into an AI assistant, to paste dictated text where your cursor is, and to notice when you move straight from one meeting into another. |
| Input Monitoring (optional) | To detect the Fn key for dictation. Asked for only when you set dictation up. |
| Automation for Google Chrome (optional) | To check whether your meeting tab is still open. |
| Calendar (optional, only if you turn it on in Settings) | To name meetings after the real event and identify attendees. |

## What the app sends over the internet

| What | When | What is sent |
|---|---|---|
| Anonymous usage ping | Once a day, on by default | A random ID created on your Mac and the app version. No meeting content, name or email. As with any web request, the server can see your IP address. |
| Update check | Periodically | A request to GitHub for the update file. The app does not send your data. |
| Model downloads | When you first use a model: a transcription model (Whisper or Parakeet) or the on-device summary model | A download of the model files from the model host (Hugging Face). Once a model is on your Mac, the app loads it from disk and does not contact the model host. A model that is missing or damaged is downloaded again. |
| Model file checks (version 1.13 and earlier) | Every time a Whisper or local summary model loaded and your Mac was online | The software the app uses asked the model host (Hugging Face) which files exist. No audio or transcript was sent. Version 1.14 no longer does this for models already on your Mac. |
| Cloud AI provider (optional) | Only if you turn it on | The transcript text is sent to the provider you choose (Gemini, Claude, ChatGPT or Perplexity) using your own API key. This also applies to daily reports and weekly reviews. Their privacy policy applies to that text. Audio is never sent. |
| AI Tools on a meeting (optional) | Only when you click one | A prompt that includes the transcript is copied, and the AI assistant you chose is opened in your browser. The text goes to that assistant, and its privacy policy applies. |
| Connected AI app (optional) | Only if you connect one | The AI app reads your meetings on your Mac. What that app then sends to its own cloud is covered by its own privacy policy. |
| Team sign-in (optional) | Only if you click "Sign in with Google" in Settings | Your Google sign-in with the sign-in service used for the Team feature. This feature is not finished. |

If you use a local model for summaries, no transcript text leaves your Mac. Dictation and its optional AI polish also run on your Mac.

## Connecting AI apps (optional)

In Settings, Connect to AI apps lists the AI apps found on your Mac (for
example Claude Desktop, Claude Code, Codex, Gemini CLI, LM Studio). Each one has
its own switch, and all are off until you turn them on.

- Turning an app on adds one small entry named "routine-meeting" to that app's
  own settings file, which points to a helper program inside Routine Meeting.
  Turning it off removes the entry. Nothing else in that file is changed, and
  a backup of the original is kept next to it.
- The helper is read-only and runs on your Mac. It has no network access of
  its own. It returns summaries, action items and transcripts only when the AI
  app asks for them.
- What the AI app does with the text it receives is up to that app. For
  example, a cloud assistant sends it to its provider so it can answer you.
  Its privacy policy applies, not this one.
- You can also save each meeting as a Markdown file in a folder you choose
  (off by default). If that folder is synced by iCloud Drive, Dropbox or
  similar, that service syncs the files.

## This website

This section is about the website you are reading, not the app. The Mac app
does not contain Google Analytics.

- **Google Analytics, only if you accept it.** If you click Accept in the cookie
  banner, the site loads Google Tag Manager and Google Analytics. They set
  cookies and tell Google which pages you view, where you came from, how you use
  the page (such as scrolling, link clicks and downloads), your browser and
  device type, and your approximate location. We use this to see which pages are
  useful. [Google's privacy policy](https://policies.google.com/privacy) covers
  how Google handles it.
- **If you decline or ignore the banner**, Google Tag Manager and Google
  Analytics are not loaded.
- **Changing your mind.** Click "Cookie settings" at the bottom of any page.
  Declining there also deletes the analytics cookies.
- **Other requests.** The site is hosted on GitHub Pages and loads a font from
  Google Fonts. The home page also loads badge images from the directories that
  list the app. As with any web request, those servers can see your IP address.
- Your banner choice is saved in your browser.

## How to turn things off

- Website analytics: click "Cookie settings" at the bottom of any page and
  decline.
- Anonymous ping: Settings, Privacy, turn off the anonymous daily usage ping.
  Nothing else in the app changes.
- Cloud AI: leave it off, or remove your API key in Settings.
- AI app connections: switch each app off in Settings, Connect to AI apps.
- Markdown copies: switch off "Save each meeting as a Markdown file".
- Delete data: delete a meeting in the app, or delete the app's data folder
  in your Mac's Application Support folder.

## What we do not do

- We do not sell or share your data. The one exception is this website's
  analytics, which go to Google if you accept them.
- We do not show ads.
- We do not read your meetings. They are on your computer, not ours.

## Recording consent

Laws about recording conversations differ by country and state, and many
require the consent of everyone on the call. You are responsible for
telling participants and following the rules where you and they are.

## Changes and contact

If this policy changes, the date at the top will change. Questions or
requests: open an issue at
<https://github.com/mathguimaraes/routine-meeting/issues>.

</div>
</div>
</article>

---
layout: default
title: How to verify what Routine Meeting does on your Mac
seo_title: Verify Routine Meeting yourself
description: "Check that Routine Meeting is signed and notarized, see its network calls on your own Mac, and read exactly what it sends and when."
permalink: /verify/
---

<article class="post" markdown="1">
<div class="section-inner post-inner" markdown="1">
<div class="post-body" markdown="1">

# How to verify what Routine Meeting does on your Mac

Routine Meeting is closed source by the author's choice, so you cannot read its code. You can check its behavior on your own Mac instead. Last updated: November 30, 2026.

**The accurate claim:** audio never leaves your Mac, and with local summaries your transcripts do not either. The app does make a few other network calls, listed below, so "no network calls" would be wrong.

## 1. Check that the app is signed and notarized

Open Terminal and run:

```
spctl -a -vv "/Applications/Routine Meeting.app"
```

You should see `accepted` and `source=Notarized Developer ID`. That means Apple checked the app for known malware at the time it was notarized. It does not tell you what the app does.

## 2. Watch the app's network connections

While a meeting is recording, run this in Terminal:

```
lsof -i -n -P | grep -i routine
```

It lists the network connections that the app has open at that moment. You can also open Activity Monitor, choose the Network tab and look at the Sent Bytes column for Routine Meeting. If a free firewall such as LuLu or a paid one such as Little Snitch is installed, it will ask before the app connects anywhere new.

Recording a meeting should not show your audio being sent anywhere. If you see something you do not expect, open an issue at [github.com/mathguimaraes/routine-meeting/issues](https://github.com/mathguimaraes/routine-meeting/issues).

## 3. What the app can send, and when

This list comes from the author reading the app's code on 2026-11-30. It was not confirmed by capturing live network traffic, which is why steps 1 and 2 above exist.

| Network call | When | What goes out |
|---|---|---|
| Update check (Sparkle, from GitHub) | On a timer, so possibly during a meeting | A request for the update file. No meeting data. |
| Anonymous daily ping | At launch, at most once a day, on by default | A random install ID and the app version. |
| First-time model download | When the transcription model is not on disk yet | A file download. |
| Model file checks (version 1.13 and earlier) | When Whisper or the local summary model loaded and your Mac was online | A check with Hugging Face for the model's files. No audio or transcript. Version 1.14 loads models already on your Mac from disk and skips this. |
| Cloud summaries (optional) | Only if you pick Gemini, Claude, ChatGPT or Perplexity and add your key | The transcript text, also for daily reports and weekly reviews. Never audio. |
| AI Tools (optional) | Only when you click one | A prompt with the transcript is copied and your chosen assistant opens in your browser. |
| Team sign-in (optional) | Only if you click "Sign in with Google" | Your sign-in with the sign-in service. The feature is not finished. |
| Connected AI app (optional) | Only if you connect one | The AI app reads your meetings on your Mac. What it sends to its own cloud follows its own policy. |

Once the Parakeet model files are on disk, the app skips the download. From version 1.14 the same goes for the summary model and Whisper. With a local model for summaries, no transcript text leaves your Mac.

## 4. Turn things off

- **Anonymous ping:** Settings, Privacy.
- **Cloud AI:** leave it off or remove your API key in Settings.
- **Data:** delete a meeting in the app, or delete the app's folder in Application Support. By default, raw audio is deleted 7 days after it is transcribed.

The full list of what the app stores and sends is on the [privacy page](/routine-meeting/privacy/).

</div>
</div>
</article>

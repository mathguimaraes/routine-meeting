# Routine Meeting plugin for Claude

Ask Claude about the meetings you record with [Routine Meeting](https://mathguimaraes.github.io/routine-meeting/).

## Requirements

- A Mac with Routine Meeting 1.14 or later in Applications, opened at least once.
- Claude Code, or a Cowork session running on your Mac. It does not work on claude.ai in the browser.

## Install (Claude Code)

```bash
claude plugin marketplace add mathguimaraes/routine-meeting
```

```bash
claude plugin install routine-meeting@routine-meeting
```

## What you get

- `/routine-meeting:recap`: what happened and what was decided
- `/routine-meeting:action-items`: what you and others still owe
- `/routine-meeting:follow-up`: a draft follow-up message
- Tools to list, search and read meetings and transcripts

## Privacy

Installing this plugin lets Claude read your meetings. The server is the one inside the app: it is
read-only and makes no network connections. Whatever Claude reads is sent to Anthropic as part of
your conversation. Disable or uninstall the plugin to stop.

If you already switched Claude on in Routine Meeting's settings, switch it off to avoid a duplicate connection.

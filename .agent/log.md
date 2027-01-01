# Routine Meeting marketing log

(Kept outside docs/ so it is not published.)

## Open task list
1. Check Search Console indexing for all 33 sitemap URLs (needs owner; I cannot access GSC). Ask owner for the Pages/indexing report.
2. Draft replies (not post) for public threads asking for Granola/Otter/MacWhisper alternatives; find threads first.
3. Referring domains: prepare submissions for directories / alternativeto.net listing (owner must submit; AlternativeTo shows Granola alternatives pages that list competitors).
4. Add comparison pages not yet covered (Fireflies/Fathom/tl;dv bot-free alternative, Krisp, Apple Notes/Voice Memos transcription).
5. Hosting limit: site is a GitHub project page, so robots.txt at domain root is not controllable; consider custom domain (owner decision).
6. Product fact conflict: run prompt says macOS 13+, repo/site/README say 14.2+ (commit 496b5a7, 2026-11-16). Site left at 14.2+.
7. PRIORITY (owner research 2026-11-30): write a comparison/list page that answers 'best free no bot meeting recorder for Mac' directly, and test a more descriptive homepage title/H1 ('Free no-bot meeting recorder for Mac'). See 2026-11-30 owner research entry.
8. 'Verify it yourself' page: how a reader can confirm no audio leaves the Mac (network monitor steps, spctl notarization check, permissions list). Reason: we are closed source, and both LLM self-explanations (owner, 2026-11-30) rank technical verifiability and independent corroboration highly. Use only facts the owner confirms.
9. Structure audit of the 20+ posts: direct answer paragraph at the top, comparison table, H2/H3 per question, visible 'Last updated' date matching dateModified in JSON-LD. Report which posts lack each.
10. Independent corroboration (owner submits): AlternativeTo, directories, genuine Reddit/GitHub discussion. Prepare, never post.
11. PRIORITY (owner live audits, 2026-11-30): title the new list page like the cited ones: 'Best free no-bot meeting recorders for Mac (2026)'. Open with one literal sentence ('Free Mac meeting recorder. No bot joins the call. Transcription stays on your Mac.'), state free-tier limits plainly (caps, OS, languages), and add the year to titles of comparison posts. Owner confirmed on 2026-11-30: no limits on recordings, minutes or meetings, so the page may say 'no caps'.
12. 'Verify it yourself' page (task 8) now has owner facts, see the 2026-11-30 network entry. Claim to use: 'Audio never leaves your Mac, and with local summaries your transcripts do not either.' Never write 'no network calls'.
13. Audit all posts and translated pages for overclaims ('no server', 'nothing leaves your device', 'no cloud calls at all', 'offline'); fix to the accurate wording. Owner code reading, not live traffic capture.
14. 'Specs and limits' section (homepage plus README): free, no caps, macOS 14.2+, Apple Silicon, supported languages (include the Parakeet language-drift caveat from the v1.13 release notes), speaker labels (you vs others), summary options, what it lacks. Completeness is a selection filter (Gemini skipped pages for unclear caps). Facts only from README, release notes and owner.
15. Question pages for likely sub-queries (ChatGPT added 'open source', 'GitHub', 'local transcription', 'system audio microphone'): short pages that answer one question each in the first sentence (Does it record system audio and microphone? Is it open source? Does it work with Google Meet and Zoom?). Open-source answer must be honest: source closed by owner's choice.
16. Entity disambiguation: 'Routine Meeting' is a generic name (ChatGPT once described a different product called Routine). Use 'Routine Meeting for Mac' plus one fixed tagline everywhere (site, README, repo description, directory listings).
17. GitHub discovery (owner applies via the repo's About editor; API writes are blocked): topics such as no-bot, meeting-transcription, local-first, parakeet; license field currently unrecognized; README opening, spec table and FAQ, since README pages are cited (Transcripted, Amanu).
18. Bing and other index checks: prepare Bing Webmaster Tools and IndexNow steps for the owner. Which index each AI engine uses is unverified; do not assert it.
19. Monthly measurement set: fixed list of 12 queries, 3 runs each, logged-out sessions, results appended to a CSV in .agent/ (query, engine, date, cited URLs, whether we appear). Owner supplies engine outputs.

## 2026-11-25 (first run, no earlier log)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues (GitHub API, 2026-11-25). Latest release v1.13.0 published 2026-11-16 (GitHub releases).
- Sitemap lists 33 URLs; lastmod values were stale (homepage 2026-09-19 though edited 2026-11-16).
- Live-site fetch from this sandbox failed (curl returned 000, proxy), so site health unverified this run.
- WebSearch "site:mathguimaraes.github.io/routine-meeting" returned unrelated results; this tool is not Google, so indexing is unknown.
- Query "Routine Meeting Mac meeting recorder no bot on-device" (WebSearch, 2026-11-25): Routine Meeting not in results; results were Wispr Flow, Narada, Trace, Summit, HyNote, etc. Granola-alternative query: not present either; TechCrunch (2026-03-24) covered Talat.
- BlogPosting schema was absent from post layout.
Did: refreshed sitemap lastmod from git history; added BlogPosting JSON-LD to docs/_layouts/post.html (all posts).
Why: freshness signal and article entity data for AI/search crawlers. Inference: modest effect, low risk.
Not done: robots.txt (project page path would be ignored by crawlers).
Next: task 1 and 2; look for live "alternative" threads to draft replies.

## 2026-11-26
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues, no issues ever filed (GitHub API, 2026-11-26). Latest release still v1.13.0 (2026-11-16). No new commits since 2026-11-25.
- Live site fetch from sandbox: curl returned 000 again (2026-11-26); site health UNVERIFIED. No Google access; indexing unknown.
- Attempted to read Fireflies, tl;dv and Fathom pricing pages for task 4 via web-fetch agent: all three failed (permission timeout). No vendor facts obtained. Search-result snippets from third-party "alternatives" sites are not primary sources, so I did not use them.
Did: skipped task 4 (writing it without primary sources would risk false claims). Instead prepared task 3: .agent/submissions.md (copy for AlternativeTo, Product Hunt, Show HN, MacUpdate; nothing submitted).
Inference: comparison page can be written once pricing pages are readable or owner pastes their text.
Next: retry vendor pages next run (or draft the Fireflies/Fathom/tl;dv page from owner-provided text); find live "Granola/Otter alternative" threads for task 2.
Decisions needed from owner (open): GSC indexing report (task 1); submit the kit (task 3); custom domain (task 5).

## 2026-11-27
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; latest release v1.13.0 (2026-11-16); last push 2026-11-26 (GitHub API, 2026-11-27).
- Live site fetch from sandbox: curl 000 again (3rd run); site health UNVERIFIED. No Google access; indexing unknown.
- WebSearch (not Google) "Routine Meeting Mac meeting recorder mathguimaraes" and Granola-alternative query: Routine Meeting absent from results (2026-11-27). Results included AlternativeTo Granola alternatives pages, Wispr Flow, Fireflies and Circleback comparison pages. WebSearch returns titles/URLs only, no thread content, so no Reddit threads found for task 2.
- Apple's Voice Memos support page was readable via the web-fetch agent (2026-11-27); Fireflies/Fathom/tl;dv pages were not retried.
Did: new post docs/_posts/2026-11-27-voice-memos-transcription-vs-meeting-recorder-mac.md (task 4, Apple Notes/Voice Memos part), using only facts read from Apple's page; unknowns (on-device vs cloud, languages, system audio) are stated as "not said". Added to sitemap.
Why: covers a "does Mac already transcribe?" query class with a primary source. Inference: small, low-risk; effect on citation unknown.
Next: retry Fireflies/Fathom/tl;dv pages via web-fetch; Krisp page; find live threads (needs a search tool that returns Reddit content).
Decisions needed from owner (open, unchanged): GSC indexing report (task 1); submit the kit in .agent/submissions.md (task 3); custom domain (task 5).

## 2026-11-30 (Monday, includes weekly review)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; latest release v1.13.0 (2026-11-16); last push 2026-11-27 (GitHub API, 2026-11-30). README still says macOS 14.2+.
- Live site fetch from sandbox: curl 000 (4th run); site health UNVERIFIED. No Google access; indexing unknown.
- Fathom, Fireflies, tl;dv and Krisp pages: all failed in web-fetch (PROVENANCE_REQUIRED, permission timeout) for the 2nd run. No vendor facts obtained; task 4 vendor pages remain blocked.
Did: added docs/llms.txt (permalink /llms.txt under the project path; summary and link list built only from README and existing pages). Why: cheap, machine-readable entity summary for AI crawlers. Inference: no evidence any AI engine reads llms.txt; effect likely small. Not added to sitemap.
Next: task 4 only if owner pastes vendor text; otherwise find live threads (task 2) and internal-link audit.
Weekly review: Goals vs results — (1) AI/Google citation: Routine Meeting absent from WebSearch results on 2026-11-25 and 2026-11-27 (not Google; unverified). (2) Indexing: unknown, GSC needed. (3) Referring domains: none known; submission kit ready, unsubmitted. Worked: 11 comparison/guide posts, schema, kit. Didn't: any measurement. Top 3 for week: (a) get owner to submit kit/GSC report, (b) internal-link audit and README/site fact check, (c) vendor comparison page if text supplied.
Decisions needed from owner (open, unchanged): GSC indexing report (task 1); submit kit (task 3); custom domain (task 5). New blocker: WebFetch permission for vendor pages is unanswered.

## 2026-11-30 owner research (added by owner's assistant, not a daily run)
Observed (facts; one query, one pass, supplied by owner on 2026-11-30):
Query: "best free no bot meeting recording app for mac".
- Gemini cited 6 distinct pages: meetily.ai (vendor home), getweeve.io/blog/best-free-meeting-recorder-apps (cited twice), echo99.app/best-bot-free-meeting-recorders-mac (vendor's own list page), owll.ai/blog/ai-meeting-recorder-free (vendor blog), reline.so/blog/best-ai-notetaker-for-mac-2026 (vendor blog), mumr.app/ai-note-taker-without-bot (vendor landing page).
- ChatGPT cited 3 pages, all vendor homepages: mumr.app, nootle.ai, openparrot.app.
- Routine Meeting was cited by neither.
- Pattern: every cited page is vendor-owned. Gemini favoured list/comparison pages whose titles match the query words (best, free, no bot, Mac); ChatGPT favoured product homepages. echo99 and mumr appeared in earlier research too (2026-10-27).
Our current state (GitHub, 2026-11-30): homepage title is "Routine Meeting: Automatic On-Device Meeting Recorder for Mac"; meta description says "Free Mac app ... No bot, no account"; H1 is a slogan ("Meetings happen. Notes shouldn't require you to take them."); no post titled around "best free" or "no bot".
Inference (not proven): pages that put the query words in title and H1 are easier for the engines to match; we have neither a list page nor a descriptive homepage headline for this query.
Next: (a) draft the list page with primary-source facts only, our product listed honestly alongside others, with a methodology note; (b) propose the homepage title/H1 change to the owner as a test (homepage change = report to owner); (c) recheck the same query in both engines after indexing.

## 2026-11-30 owner research, part 2: LLM self-explanations of source choice
Observed (facts, owner pasted 2026-11-30):
- One model (reply with a source hierarchy) said it prefers first-party pages, public source code, independent corroboration, recency and specific evidence; it also admitted its first answer leaned too much on first-party sources and said it used no weighted score.
- The other model (RAG description) said it picks pages that are crawlable, have clear headings, lists and tables, dense specific facts, fresh dateModified, and third-party consensus; it also said its earlier recommendations came from training, not live search.
Inference: self-explanations are plausible reconstructions, not logs of what the system retrieved. The real evidence is the citation list (2026-11-30 entry above): all cited pages were vendor-owned, which does not match the 'third-party consensus' claim. Treat the criteria as hypotheses to test, not rules.
Gap vs our site (GitHub, 2026-11-30): closed source (weak on 'technical transparency'), few independent mentions, no visible updated dates on posts.

## 2026-11-30 owner research, part 3: live search audits (Gemini and ChatGPT, same query)
Observed (facts, owner pasted 2026-11-30; each model reported its own queries and passages):
- Gemini ran 3 queries ('best free no bot meeting recording app mac', 'macOS audio recorder transcription app local open source', 'best meeting recorder mac no bot free tier'). Cited: meetily.ai/blog/best-free-meeting-recorder-2026 (vendor list page), echo99.app/best-bot-free-meeting-recorders-mac (vendor list page), github.com/r3dbars/transcripted. Skipped getweeve (free plan capped at 10 recordings), meetlens.ai (free plan capped at 180 min/month, only Zoom/Teams on desktop), metawhisp (dictation focus, intent mismatch).
- ChatGPT ran 3 queries (added '2026' and 'audio video alternatives'). Opened and cited 6 pages, all vendor homepages or GitHub: mumr.app, github.com/gsamat/amanu, nootle.ai, hynote.ai/mac, sanka.com/flow/recorder, getnarada.app. Quoted passages were single hero or FAQ sentences, for example 'No bot joins the call.'
- Overlap between the two engines' cited products: none. ChatGPT's shortlist also differed from its own fresh search earlier the same day (Biscotti, Yogurt, Vauta absent; HyNote, Narada new). Routine Meeting appeared in none of them.
- Pattern: the cited list pages carry '2026' in the title (meetily, echo99, getweeve, reline, metawhisp). None of our 21 post titles contains 'best', 'free no bot' or a year (repo check, 2026-11-30). Titles are long (see earlier length check).
- Gemini rejected pages for stated free-tier caps and platform limits, so free-plan terms act as a filter.
Inference (not proven): year-in-title, a literal 'free, no bot, Mac' sentence and explicit limits make a page easier to select. Single runs vary, so repeat each query 3 times on different days before drawing firm conclusions.

## 2026-11-30 network behavior (owner read the code; no live traffic capture) and homepage change
Observed/owner facts:
- Update check (Sparkle, GitHub) on a timer, so possibly during a meeting; no meeting data.
- Daily anonymous ping, on by default, at launch, at most once a day: random install ID and app version.
- First-time model download if not on disk. Parakeet skips download once files exist.
- Model file checks with Hugging Face when Whisper or the local summary model loads and the Mac is online (confident for the summary model, inferred for Whisper). No transcript sent.
- Cloud summaries can use Gemini, Claude, ChatGPT or Perplexity; with a cloud provider the transcript text also goes out for daily reports and weekly reviews. Local mode sends none.
- Opt-in or user-triggered: AI Tools (browser), Team sign-in, a connected AI app.
- Accurate claim: audio never leaves the Mac; with local summaries transcripts do not either. 'No network calls' is wrong.
Did (owner approved, 2026-11-30): homepage title now 'Free No-Bot Meeting Recorder for Mac (No Limits) | Routine Meeting'; plain sentence above the intro; README same sentence; removed 'no server' and 'no cloud calls at all' claims from the homepage and JSON-LD; privacy page now lists model file checks, all four cloud providers and the connected AI app; sitemap lastmod for home and privacy set to 2026-11-30.
Not done: repo description (API write blocked by proxy; current text is already literal); translated homepages and READMEs not changed; app change to load cached models offline is the owner's call (recommended).

## 2026-11-30 tasks 11, 12, 14, 17 done by the owner's assistant (owner asked)
Did: new post 'Best free no-bot meeting recorders for Mac (2026)' (docs/_posts/2026-11-30-...); new page /verify/; homepage Specs and limits section and footer link; README specs table, FAQ and corrected 'nothing leaves your device' and 'no cloud calls' wording; llms.txt and sitemap updated.
Competitor facts come only from each project's own page, read 2026-11-30 (mumr.app, nootle.ai, github.com/gsamat/amanu, getnarada.app, github.com/r3dbars/transcripted, echo99.app list page). Amanu price, Narada and echo99 source license were not stated on the pages read, so the post says so. Nothing was installed or tested.
Not verified: live render of the new pages (no local Jekyll build available); Search Console indexing.
Open for owner: repo topics via the About editor (no-bot, meeting-transcription, local-first, parakeet); task 1 Search Console resubmit; ask list authors (Weeve, Reline, echo99, Meetily) to include us (owner approval).
Next run: re-read the live pages, fix any render or front matter problem, then tasks 13 (overclaim audit of older posts and translations), 15, 16.

## 2026-11-30 task 17 finished (owner signed in; assistant used the GitHub About editor)
Did: repo topics added: no-bot, meeting-transcription, local-first, parakeet (now 12 topics). Repo description now: 'Free Mac meeting recorder. No bot joins the call. Your audio stays on your Mac. Auto-detects calls in any app and transcribes on-device.' Verified on the repo page after saving.
Verified live (2026-11-30): homepage title and Specs section, /verify/, and the list post all render.
Next run: tasks 13, 15, 16; re-check Pages builds; do not repeat decisions already open (Search Console resubmit, list-author outreach).

## 2026-11-30 task 1 (owner approved; done by the owner's assistant in the owner's Chrome, Search Console account /u/1)
Observed (Search Console, 2026-11-30): sitemap '/sitemap.xml' was listed as 'Couldn't fetch' with 0 pages since 2026-10-23. The file at https://mathguimaraes.github.io/routine-meeting/sitemap.xml is valid (36 URLs, application/xml, read in Chrome).
Did: resubmitted sitemap.xml under the property (submit confirmed; status still showed 'Couldn't fetch' right after submitting, so recheck on 2026-12-01). Requested indexing, each confirmed with 'Indexing requested': best-free-no-bot list post, /verify/, meetily-alternative-mac, talat-alternative-mac, /glossary/. Inspection of each showed 'URL is unknown to Google' before the request.
Not requested (rely on the sitemap): slack-facetime-discord post, methodology, updates, voice-memos post. Manual requests are limited to about 10 a day.
Inference: the old 'Couldn't fetch' may come from a path mistake at first submission; unproven.
Next: owner or run rechecks sitemap status and URL inspection for these pages on 2026-12-01 and 2026-12-03 (needs the owner's Chrome).


## 2026-12-01 (Tuesday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; latest release v1.13.0 (2026-11-16); last push 2026-11-30 (GitHub API, 2026-12-01). README still says macOS 14.2+.
- Live site fetch from sandbox: curl 000 for home, sitemap.xml and /verify/ (5th run); site health UNVERIFIED. Search Console sitemap status and URL inspection need the owner's Chrome; not checked this run, so the 2026-12-01 recheck is still OPEN.
- Repo grep (2026-12-01): 9 files still claimed 'no network call' for local summaries, 'works without a connection' / 'works offline' for Routine Meeting, or 'nothing leaves the machine'. Translated pages and READMEs contain only keyword meta, no such claims.
Did (task 13): rewrote those claims in 8 posts and the glossary to the owner-confirmed wording: audio never leaves the Mac; local summaries keep the transcript on the Mac; a few small network calls exist (update check, anonymous daily ping, model file checks); fully offline use is untested and not claimed. Links to /verify/.
Why: the 2026-11-30 owner code reading contradicts 'no network call'; a false claim on a closed-source product hurts the trust signals the engines seem to weigh (inference).
Next: task 16 (fixed tagline and 'Routine Meeting for Mac' across site/README), then 15 (question pages), then task 9 audit. Sitemap lastmod not touched this run.
Decisions open for owner (unchanged): recheck Search Console sitemap status (needs his Chrome); submit kit in .agent/submissions.md; list-author outreach approval; custom domain. Recommended app change: load cached models without a network check, so an offline claim becomes true.

## 2026-12-01 Search Console indexing recheck (read-only)
- Homepage, /verify/, /glossary/, talat-alternative-mac, meetily-alternative-mac: URL Inspection says "URL is on Google" (indexed).
- Best-free-no-bot-meeting-recorders-mac-2026 post: NOT indexed, "URL is unknown to Google", no sitemap referral. Needs a fresh indexing request (owner OK).
- Sitemap /sitemap.xml: still "Couldn't fetch", 0 discovered pages (read 11/30). Pages report summary still shows 12 indexed (last update 11/26, lags).
- Next: recheck sitemap 2026-12-03; if still failing, delete old entry and resubmit full URL (owner OK).
- 2026-12-01: indexing requested for the list post (owner OK). Confirmed "added to priority crawl queue". Recheck it 2026-12-03.

## 2026-12-01 schema, titles, dates (tasks 3, 4, 5 of owner list; commit b656440)
- Post layout now emits BreadcrumbList on all posts; FAQPage from front matter `faq:` on 5 posts (local-ai, private, granola, how-to-transcribe, macwhisper); ItemList from `itemlist:` on the list post.
- seo_title added to otter (60 chars), macwhisper (42), private (53), slack (64).
- Visible "Updated <date>" shown in post meta when last_modified_at differs from date.
- Verified live in Chrome: granola = BlogPosting+BreadcrumbList+FAQPage; list post = +ItemList; otter shows "Updated October 8, 2026" and the short title.
- Note: FAQ answers in `faq:` are copies of the body text; edit both if an FAQ changes.
- Not done: owner list task 11 (Biscotti / "free meeting recorder mac" page).

## 2026-12-01 Google check (google.com, gl=us, pws=0, owner Chrome, read-only)
- Query "best free no bot meeting recording app for mac": 8 organic results read, Routine Meeting NOT among them. Order: wave.co, getweeve.io, read.ai/desktop, Reddit Biscotti thread, tldv.io, scribbl.co, App Store Minutes, meetily.ai list.
- site: query: home, glossary, fr, verify, talat, otter, meetily, granola, private, macwhisper listed (first 10 shown). List post not shown in first 10.
- Caveat: schema/title/date changes pushed same day (b656440), not yet recrawled, so this is a baseline, not an effect. Rerun about 2026-12-07 with the same query.

## 2026-12-01 AI engine check (1 run each, owner Chrome SIGNED IN, so personalization possible; query "best free no bot meeting recording app for mac")
- Gemini (gemini.google.com): table of Meetily, Anarlog (Hyprnote), Granola, OBS Studio; cites Weeve, ParrotNotes, Granola, Meetily. Routine Meeting NOT mentioned.
- ChatGPT (chatgpt.com, free account, no visible web citations beyond mumr.app +3): Mumr, Sanka Recorder, HyNote, Overheard. Routine Meeting NOT mentioned. Ad shown for Tactiq.
- Product lists differ between engines and from the 2026-11-30 audits (Mumr, Sanka, Overheard new for ChatGPT). Confirms high variance; single run is a baseline only.
- Pre-change baseline: schema/title/date edits pushed same day, pages not recrawled. Rerun about 2026-12-07, 3 runs, logged out.

## 2026-12-01 "Read our URL" test (owner Chrome, signed in; same prompt on both engines)
Prompt: "Read https://mathguimaraes.github.io/routine-meeting/ and tell me what this app is, what it costs, and what limits it has. Then say whether it fits the query 'best free no bot meeting recording app for mac' and which page text you based that on."
- Both engines returned a correct, favorable summary and said it fits the query (free, no bot, Mac, no account, macOS 14.2+, Apple Silicon, closed source, daily ping, optional Gemini key).
- BOTH quoted STALE homepage text that is no longer in the repo: "No bot. No server. Everything on your Mac." and "Audio never leaves your Mac unless you explicitly turn on cloud summaries." Neither mentioned the new sub line, the specs table or "no limits on recordings, minutes or meetings". ChatGPT said the page does not state recording or meeting limits. Inference: both read a cached copy from before the 2026-11-30 edit (not proven).
- Consequence: the old "No server" overclaim is still what AI engines read. Fix is time (recrawl); Search Console request indexing for the homepage is an option (needs owner OK).
- Both engines recognize the product when pointed at the URL, so the gap is discovery and ranking, not comprehension.

## 2026-12-02 (Wednesday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; pushed 2026-12-02T10:58Z; latest release v1.14.0 published 2026-12-02 (GitHub API, 2026-12-02). README still says macOS 14.2+.
- v1.14.0 release notes (GitHub, 2026-12-02): detected calls now trigger a prompt, nothing records until you tap Record, Settings switch restores automatic recording; read-only connections to Claude Desktop, Claude Code, Codex, Cursor, Windsurf, Gemini CLI, LM Studio; models already on the Mac load without contacting the model host; data folder renamed from MeetingMind.
- Live site fetch from sandbox: curl 000 (6th run); site health UNVERIFIED. No Google or Search Console access this run; the 2026-12-03 sitemap/indexing recheck is still OPEN (needs owner's Chrome).
- Our site said "starts by itself", "you press nothing", "Automatic" in 13 posts, the README, the homepage and 2 SVG figures. That is no longer the default. The MacWhisper comparison's main differentiator (they click, we don't) was stale.
Did: reworded those claims to: detects calls in any app; since 1.14 asks before recording by default; a Settings switch restores automatic start. MacWhisper post retitled in description/short answer/table/FAQ/figure to the smaller difference, with MacWhisper facts still dated 2026-10-11. Added v1.14.0 to the updates page, the v1.14 post to sitemap and llms.txt; sitemap lastmod 2026-12-02 for touched pages.
Why: a false default behavior on a closed-source product undercuts the trust signals engines appear to weigh (inference); the 2026-12-01 URL-read test showed engines quote stale text.
Not done: translated READMEs/pages not checked for "starts automatically" wording (non-English search needed); live render unverified; Updated-date front matter not set on edited posts.
Inference: the "no click" selling point is weaker now. Positioning should shift to any-app detection, free with no limits, and verifiability. Owner may want automatic recording as the default again, or to say so; his call.
Next: task 16 (fixed tagline, 'Routine Meeting for Mac'), then 15 (question pages: open source? system audio and mic?), then 2026-12-03 Search Console recheck and the same-query Google/AI rerun on 2026-12-07.
Decisions open for owner (unchanged): Search Console sitemap recheck/resubmit; submit kit in .agent/submissions.md; list-author outreach; custom domain.

## 2026-12-02 rerun of main query (owner Chrome SIGNED IN, one run each; query "best free no bot meeting recording app for mac")
- Google (gl=us, pws=0): 8 organic results read, Routine Meeting absent. Order: wave.co, getweeve.io, tldv.io, read.ai/desktop, scribbl.co, metawhisp.com, App Store Minutes, blog.buildbetter.ai. site: query for the list post returns nothing (still not in Google's index a day after the request).
- Gemini: Mumr, Biscotti, Granola, Fathom, Meetily, MacWhisper, OBS. Routine Meeting absent.
- ChatGPT: main list HyNote, Mumr, Overheard, Sanka, Amanu (Routine Meeting not in the five). BUT it added an unprompted section "One more app worth considering: Routine Meeting" with the NEW wording (free, unlimited meetings and recording minutes, no bot, Parakeet, closed source, no team sharing) and called it "one of the strongest matches". First time we appear in a ChatGPT answer to this query.
- Caveat (important): signed-in free ChatGPT account whose chat history includes our earlier Routine Meeting questions (2026-12-01). The mention may come from account memory/history, not from general ranking. Needs the logged-out test (owner opens a clean window) before counting it.
- ChatGPT now reads the updated page text (unlimited wording), so the stale-cache issue seen 2026-12-01 looks resolved for ChatGPT. Gemini not re-asked.

- 2026-12-02 ChatGPT TEMPORARY chat (signed in; the banner says temporary chats can still reference memory, so not fully clean): main list HyNote, Mumr, Overheard, Sanka, Amanu, MacParakeet. Routine Meeting again appears as "One additional contender", cited from mathguimaraes.github.io (+1 source), describing the current page (automatic detection, local transcription, optional local summaries, no account). Not in the numbered list, so not a top pick, but the second run in a row where ChatGPT adds us unprompted. Still needs a logged-out run to rule out memory.

## 2026-12-03 (Thursday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues (GitHub API, 2026-12-03). Latest release v1.14.0 (2026-12-02): 3 DMG and 1 .mcpb downloads; v1.13.0 DMG 10 (GitHub releases API, 2026-12-03).
- Owner commit 2869604 (2026-12-03): Google Tag Manager behind a cookie banner, privacy page updated. Code reading: consent.js loads GTM only after Accept. Not tested in a browser; tags inside GTM not visible to me.
- Live site: curl refused by the sandbox proxy (HTTP 403, host not allowed); site health UNVERIFIED. This is the sandbox's network setting, not evidence of a site fault.
- WebSearch (not Google), query '"Routine Meeting" Mac meeting recorder no bot', 2026-12-03: our GitHub repo and homepage were the first two results, two of our posts followed. On 2026-11-25 a similar query did not show us. Brand query only; says nothing about generic queries or Google.
- Same tool, open-source/system-audio query: we did not appear.
- Homepage has "Listed on" badges for neeed.directory, findly.tools and startuptrusted. Listing pages UNVERIFIED (WebFetch permission unanswered, so content and link type unknown).
- AlternativeTo has a similarly named app, "MeetingRecorder" (read 2026-12-03); it does not mention us.
- Search Console recheck due today: NOT done (cloud run, no owner Chrome).
Did (task 15, commit 3c0a3ca): two question pages, /blog/is-routine-meeting-open-source/ and /blog/record-system-audio-and-microphone-mac/; sitemap, llms.txt, README FAQ and list-post links. Fixed two remaining overclaims (README "Local-first" line, SECURITY.md) and added them and the 12-01 fixes to the methodology corrections log, which claims to list every correction. Updated the unsubmitted kit in .agent/submissions.md to v1.14 behavior (it still said recording starts by itself).
Why: ChatGPT's sub-queries included open source and system audio/microphone (owner research 2026-11-30). Inference: a page answering in its first sentence is easier to quote; effect unproven.
Verified: remote main matched 3c0a3ca; GitHub Pages build and deploy succeeded. Live render not checked (no local Jekyll: gem install failed).
Task 16 only partly done (new pages use "Routine Meeting for Mac"); fixed tagline across site/README still open. Task 15 remaining: Meet/Zoom question page (Zoom post and README FAQ may already cover it).
Next: Search Console recheck and indexing requests for the two new pages (needs owner's Chrome); 2026-12-07 same-query Google and AI rerun, 3 runs logged out, plus weekly review; then task 9 audit.
Decisions open for owner: unchanged. Reminded about Search Console only, because it blocks the indexing goal.

## 2026-12-04 (Friday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues, no issue activity since 2026-12-03 (GitHub API, 2026-12-04). v1.14.0 downloads: 4 DMG, 1 .mcpb; v1.13.0 DMG 14 (GitHub releases API, 2026-12-04; includes any automated or owner downloads, which I cannot separate).
- WebSearch (extended mode, not Google), "Granola alternative Mac no bot meeting recorder December 2026", 2026-12-04: our Granola post appeared in the returned links (7th of 10 listed). Earlier Granola queries in this tool (2026-11-25, 11-27) did not show us. Different wording and mode, so not a like-for-like comparison; says nothing about Google.
- WebSearch '"Routine Meeting" Mac meeting recorder' (standard mode), 2026-12-04: we did not appear. 2026-12-03 a similar query showed us first. Inference: this tool is too variable to track rank.
- WebFetch read the live Granola post (reachable once its URL came from a search result; it may be a cached copy): title as in repo, date October 8, no Updated date. The two 12-03 pages could not be fetched (permission request unanswered). curl still refused (HTTP 403 tunnel). Pages build status API refused by the proxy.
- Repo audit: posts, glossary and README named Gemini as the only cloud summary option, while privacy/verify/specs name four (owner code reading 2026-11-30). One homepage card still said "no cloud calls at all". Granola seo_title said "7 free" though three of the seven cost money. Posts edited 12-01/12-02 had no or old last_modified_at.
- Granola's own blog posts (Feb 2026), read 2026-12-04: Basic $0 with 30-day history, Business $14, Enterprise $35. Matches our post.
Did: fixed all of the above; last_modified_at and sitemap lastmod updated for edited posts; corrections log has entries for 12-02 and 12-04; Granola seo_title now "Granola alternatives for Mac (2026): 7 local, 4 free" (title change, reported to owner).
Why: the Granola post is surfacing in a search tool, so its accuracy and dates matter now; false statements weaken trust on a closed-source product (inference).
Not verified: live render of today's edits. Search Console recheck (due 12-03) still not done: no owner Chrome in cloud runs.
Next: 2026-12-07 weekly review and same-query Google/AI rerun (needs owner Chrome, 3 runs logged out); task 16 tagline; remaining task 9 (release posts and 11-27/11-30 posts lack faq front matter; 11-30 list post has no visible FAQ). Setup-wizard lines (README step 3, homepage) still say "Gemini key": confirm what the wizard actually offers before changing.
Decisions open for owner: unchanged.

## 2026-12-07 (Monday, includes weekly review)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; last push 2026-12-04; latest release v1.14.0 (2026-12-02): 5 DMG, 1 .mcpb downloads; v1.13.0 DMG 14 (GitHub API, 2026-12-07). README still says macOS 14.2+.
- Live site: curl 000 (sandbox, 7th run); site health UNVERIFIED. No Google or Search Console access this run (cloud, no owner Chrome); the 12-03 Search Console recheck and the Google/AI rerun of the main query remain OPEN.
- WebSearch (not Google, standard mode, 2026-12-07): '"Routine Meeting" Mac meeting recorder no bot', 'best free no bot meeting recorder for Mac Granola alternative' and a mention query: Routine Meeting absent from all three. Results were Wispr Flow, tl;dv, Fireflies, ScreenApp, BuildBetter, AlternativeTo "Meetings Recorder" pages. No third-party mention of the app found. Tool is variable (12-03 showed us on a brand query), so this is not a rank reading.
- Structure audit (task 9, repo, 2026-12-07), 25 posts: FAQ front matter on 7 (local-ai, private, granola, how-to-transcribe, macwhisper, open-source, system-audio); none on otter, meetily, talat, one-on-one, bot-vs-no-bot, zoom, slack, voice-memos or the 5 release posts. No comparison table on the 5 release posts, voice-memos, slack, open-source, system-audio (fine for question pages). Release posts lack last_modified_at and H2s. The 12-03 question pages lack last_modified_at.
Did: added a visible "Quick answers" section and matching FAQ schema (4 Q&A: free/no limits, no bot, requirements, open source) to the list post 'best free no-bot meeting recorders', Updated date and sitemap lastmod set to 2026-12-07. Facts only from README/owner statements already in this log. Not verified live (no render check).
Why: this is the page aimed at the priority query; Gemini rejected pages with unclear limits, so stating them in quotable Q&A form is cheap. Inference only; effect unproven.
Weekly review: Goals vs results — (1) citation: ChatGPT added us unprompted on 12-02 in two signed-in runs (memory not ruled out); absent from Google and Gemini on 12-02; absent from WebSearch today. (2) Indexing: on 12-01 home, verify, glossary, talat, meetily indexed; list post unknown to Google then, still not shown 12-02; newer pages unchecked. (3) Referring domains: none known; kit unsubmitted. Worked: accuracy fixes, question pages, ChatGPT now reads new text. Didn't: any submission, any logged-out run. Top 3 for week: (a) owner Chrome session: Search Console sitemap status + indexing for list post and 12-03 pages, and 3 logged-out runs of the main query; (b) FAQ front matter on otter/meetily/talat/zoom posts; (c) tagline consistency (task 16) and confirm what the setup wizard offers before changing 'Gemini key' lines.
Next: (b) above.
Decisions open for owner: unchanged (Search Console recheck, submission kit, list-author outreach, custom domain).

## 2026-12-07 incognito check (owner report + my temporary chat)
- Owner ran "best no bot meeting recorder app for mac" in a REAL incognito Chrome tab on ChatGPT: Routine Meeting does NOT appear.
- My run in ChatGPT temporary chat (signed in, 2026-12-07, query "best no bot meeting recorder app for mac"): list MacWhisper, Granola, Meetily, Superwhisper, Jamie, then "One more option worth considering: Routine Meeting" (cited mathguimaraes.github.io, +1), and the recommendation said "I'd put Routine Meeting first". Follow-up (leading question, so likely sycophantic): it said it opened our page and read: asks before recording by default, raw audio deleted after 7 days.
- Conclusion: my signed-in and temporary-chat appearances (2026-12-02 and 2026-12-07) are contaminated by account memory and history, since temporary chats can still reference memory. The clean (incognito) result is the real one: we are NOT in the answer for a stranger. Do not count signed-in appearances as ranking.
- ChatGPT's own account of the page mentions "asks before recording by default" and "7-day raw audio deletion": check that the homepage wording matches the app (owner to confirm).
- Interrupted before Gemini and Claude runs and the neutral follow-up on signals.

## 2026-12-07 engine runs in agent Chrome (query "best no bot meeting recorder app for mac"; ChatGPT temporary chat and Gemini temporary chat are signed in so memory may apply; Claude incognito has no memory)
Main query results:
- ChatGPT temp chat run 1 (earlier same day): MacWhisper, Granola, Meetily, Superwhisper, Jamie + "One more option: Routine Meeting" (said it would put us first). Run 2 (fresh temp chat): Nootle, MacWhisper, Granola, Notta, Corder; Routine Meeting ABSENT. Owner's real incognito ChatGPT: absent. So signed-in/temp appearances are unstable and likely memory-affected.
- Gemini temp chat: Granola, MacWhisper, Meetily/LUCI, Scribbl, Krisp; sources echo99, NoteOwl, Scribbl, Dictanta. ABSENT.
- Claude incognito (web search on): Granola, Fathom, Circleback, Superwhisper, Notion AI, Otter/Fireflies. ABSENT. Self-reported source mix: almost all vendor-authored comparison pages (Circleback, Wispr Flow, Superwhisper, Fireflies, Fathom, Granola), a Setapp roundup, Tactiq listicle, Airmeet post, App Store listing, one independent blog. No Reddit/HN, no G2/Capterra data, no tech press.
Follow-ups (neutral, gave our URL):
- All three read the page and said we belong (ChatGPT: rank 1 by its criteria; Gemini: alongside Meetily/echo99; Claude: niche pick next to Superwhisper, not above Granola/Fathom). So comprehension and fit are fine; the gap is retrieval (we are not in what their searches return) and third-party corroboration.
- Claude: search never surfaced our page; biggest gaps = independent mentions (Mac outlets, r/macapps, HN, Product Hunt, Setapp), presence on vendor roundup pages, a third-party network test of the privacy claim (closed source), review profiles (G2, Capterra, Mac App Store). Self-listed directory badges (neeed, Findly, StartupTrusted) count for little.
- Gemini guesses/unverified on page: audio retention default, remote-speaker naming, edge-case reliability. ChatGPT: weakness = no named remote speakers, language drift; unknown = accuracy, long-meeting performance, privacy vs network traffic.
- Page facts the engines quote that need owner check: "asks before recording by default (since 1.14)", "raw audio deleted after 7 days by default", directory badges in footer.
- Caveat: model self-explanations are unreliable (ChatGPT agreed with a leading question and invented a ranking). The stated source mix is the most trustworthy part because Claude listed the pages it saw.
Next: independent corroboration (tasks 6, 7, 8 on owner list), a third-party/own network-traffic write-up for /verify/, owner real-incognito reruns of the same query.

## 2026-12-07 Task 1 (owner OK "go ahead with task 1"), Search Console, read plus requested actions
- Sitemap: old "/sitemap.xml" entry still "Couldn't fetch", Last read 11/30, 0 pages. Removed it and resubmitted with the full property path (sitemap.xml) on 2026-12-07: "Sitemap submitted successfully", but the new row immediately shows "Couldn't fetch" again.
- Live Test on https://mathguimaraes.github.io/routine-meeting/sitemap.xml: "URL is available to Google, page can be indexed". So Google can fetch the file; the "Couldn't fetch" status is a Search Console reporting quirk or delay (inference, not proven). It often clears within days for new properties; recheck 2026-12-10.
- URL Inspection: list post still "URL is unknown to Google" 6 days after the 2026-12-01 request; Live Test says available to Google, 1 valid Breadcrumbs item detected (our new JSON-LD works). Not re-requested (Google says repeats do not change queue position).
- Slack/FaceTime/Discord post, /methodology/, /updates/: all "URL is unknown to Google". Indexing requested for all three on 2026-12-07 (confirmed "added to priority crawl queue"). Requests used today: 3 of about 10.
- Pattern: pages indexed earlier (home, glossary, verify, talat, meetily) were found by crawling; Google appears slow to discover newer URLs, which fits a low-authority project page with few inbound links (inference).
- Next: recheck 2026-12-10 (sitemap status and the 4 requested URLs). Internal links from the homepage to the list post and updates page could help discovery (check, needs owner OK for homepage edits).

## 2026-12-07 Task 11 (owner OK; research without the owner's Chrome, WebSearch and WebFetch only)
- Published docs/_posts/2026-12-07-biscotti-alternative-mac.md (/blog/biscotti-alternative-mac/): Biscotti vs Routine Meeting, answer-first, table, FAQ schema, sources with retrieval dates, "What I did not test". Added to sitemap.xml and llms.txt.
- I chose a Biscotti page, not a second "free meeting recorder mac" page, because the 2026-11-30 list post already targets that query and a twin page would compete with it.
- Biscotti facts are from a stored copy of its README (retrieved 2026-10-12 per the fetch tool) and releases page (retrieved 2026-12-07, undated, shows v1.0.0 and v1.1.0 pre-release), plus AlternativeTo snippet. GitHub API for the repo was not enabled in this session. Owner should be aware facts may be stale (macOS 15+, 16 GB RAM, PolyForm Perimeter 1.0.1).
- Google rank for "free meeting recorder mac" was NOT read (it needs the owner's Chrome or a non-Chrome browser I do not have this session).

## 2026-12-07 Task 11 test read (no Chrome, no browser available; WebSearch tool, NOT Google, so order is that tool's)
- The desktop built-in browser was not available in this session, so no Google SERP read was possible without the owner's Chrome.
- "free meeting recorder mac": results were mostly Mac App Store listings (Meeting-Rec, Narada, Recmo, Distavo, Proudfrog, Recordr, MPT Recorder), a Product Hunt page for Corder, AlternativeTo pages (Biscotti, Meetings Recorder, KediMeet), indie hackers (autorec), Notta, Setapp (Talat), Zight help, Wispr. No blog comparison page ranked in the top results of this tool.
- "Biscotti alternative mac meeting recorder": results were AlternativeTo "Biscotti Alternatives" pages (about 67 alternatives, paged), libhunt, sourceforge mirror. Whether Routine Meeting is on the AlternativeTo list was not visible.
- Reading (inference): both queries are served by listing and directory pages (App Store, AlternativeTo, Product Hunt), so a blog comparison page is a weak lever by itself; a directory presence (AlternativeTo listing, Mac App Store, Product Hunt) is the likely lever. Fits owner tasks 6 and 19.

## 2026-12-07 Task 11 Google read (owner OK: "go ahead"; read-only, google.com US, hl=en gl=us num=20, owner's Chrome, no sign-in actions)
- "free meeting recorder mac": Routine Meeting NOT on page 1 (about 10 organic results plus sponsored: Wispr Flow, Granola, Fireflies, MeetGeek). Organic: App Store Meeting Recorder, getweeve.io (Jul 2026), Fathom, echo99.app, BuildBetter blog (Mar 2026), App Store Minutes, HyNote, Epilude (Sep 2026), Owll (Nov 2026). Several are vendor roundups, same pattern as the AI-engine audit. Page 2 not read.
- "biscotti alternative mac": our Meetily post (/meetily-alternative-mac, dated Oct 23) IS on page 1, listing Biscotti among options; AlternativeTo, r/macapps Yogurt thread, VibeAlt, awesome-mac, LibHunt, SaaSHub, SourceForge also present. The new Biscotti post (published 12-07) did not appear yet (not indexed; indexing not requested).
- Reading (inference): an existing post can already catch Biscotti-name queries, so the new post may help only once indexed. For the generic query the page 1 is vendor roundups, so a roundup from us would need to out-rank them.

## 2026-12-07 Indexing requested for the Biscotti post (owner OK: "yes")
- URL Inspection before: "URL is not on Google", URL unknown, no referring sitemaps detected (the sitemap listing is still the "Couldn't fetch" one).
- Clicked Request Indexing for /blog/biscotti-alternative-mac/: "Indexing requested, URL was added to a priority crawl queue." Recheck on 2026-12-10 with the other requested URLs.

## 2026-12-07 Website tasks batch (owner: "go ahead with all the tasks related to website only")
- Task 20 + 25: homepage section #choose "Which Mac meeting recorder should I choose?" (links: list post, Biscotti post, open-source post, FAQ, verify, glossary, methodology); nav link "Choosing"; Biscotti and open-source posts added to the Guides list.
- Task 21: default layout now emits BreadcrumbList on non-home pages, FAQPage from `faq:` and DefinedTermSet from `defined_terms:`; glossary lists its 23 terms.
- Task 22: one hub page /faq/ (8 answer-first questions with FAQPage schema) instead of one page per question; footer link, sitemap and llms.txt entries. Reading: a hub is cheaper to keep accurate than 5 thin pages.
- Task 23: "Routine Meeting for Mac" added as alternateName in WebSite and SoftwareApplication JSON-LD and used in the homepage choosing section.
- Task 14: seven translated homepages: removed "no server" from heading and description, replaced "nothing leaves your device" with "your audio never leaves your Mac". Logged in methodology corrections.
- Not done: 18 (needs owner confirmation of defaults), 24 (alternative pages; needs vendor-page reads).
- Task 24 (partly): added alternative pages for Nootle, HyNote and Mumr from each vendor's own page (read 2026-12-07; WebFetch, may be stored copies). Not written: Superwhisper (page gives no minimum macOS, unclear pricing, meeting details thin) and Corder (no vendor page reached). Corrected the Nootle price in the list post (page now says $2.99 a month, $29.99 a year, $49.99 once; the list post said $5, $40, $99). Pages added to sitemap, llms.txt and the homepage Guides list.
- Live check (Chrome DOM read, 2026-12-07): homepage has #choose; /faq/ has BreadcrumbList + FAQPage; glossary BreadcrumbList + DefinedTermSet; verify BreadcrumbList; new alternative posts live. Found a bug: posts showed FAQPage twice (default layout block also fired). Fixed by limiting the default-layout FAQPage block to page.layout == 'default'.

## 2026-12-07 Indexing requested for five more URLs (owner OK: "go ahead")
- Search Console URL Inspection before: /faq/, the Nootle, HyNote and Mumr alternative posts were "URL is not on Google, unknown to Google, no referring sitemaps detected". The homepage was "URL is on Google, Page is indexed" (so Google had a version, not necessarily the new one).
- Request Indexing clicked for /faq/, /blog/nootle-alternative-mac/, /blog/hynote-alternative-mac/, /blog/mumr-alternative-mac/ and the homepage; each returned "Indexing requested, added to a priority crawl queue" (Nootle showed "Indexing requested" on the page after a live test).
- ChatGPT or other crawlers: not observable; no server logs on GitHub Pages.
- Recheck on 2026-12-10: sitemap status plus the 9 requested URLs (list post, Slack, methodology, updates, Biscotti, FAQ, Nootle, HyNote, Mumr) and homepage.

## 2026-12-08 (Tuesday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; latest release v1.14.0 (2026-12-02): 5 DMG, 1 .mcpb downloads; v1.13.0 DMG 14 (GitHub API, 2026-12-08). README still says macOS 14.2+.
- Live site: curl refused by the sandbox proxy (CONNECT 403); live render UNVERIFIED. No Google or Search Console access.
- WebSearch (extended, not Google, 2026-12-08): brand query returned our repo, releases, homepage (with the pre-11-30 title, so that tool's copy is old) and 3 posts. A "Granola alternative" query returned our Granola post 4th of 9 links. No third-party mention of the app seen. No Reddit threads returned (task 2 still blocked).
- Meetily README (WebFetch copy stored 2026-11-29): still MIT, speaker identification PRO, no minimum macOS stated; "diarization planned" not found. talat.app fetch failed (permission unanswered). Setapp's Talat page: macOS 15.0+, from $9/month there.
- Repo errors found: Talat and Meetily tables and the Talat figure still said Routine Meeting needs macOS 13 (the 11-16 correction had claimed this fixed). Several posts and one figure still said recording starts by itself (missed on 12-02).
Did (commit 4eadaf0): fixed both errors; two corrections-log rows; FAQ schema on Meetily, Talat, Otter and Zoom posts (copied from the visible FAQ; edit both together); links from the Meetily, Talat and Otter posts to the list post, and from Meetily to the Biscotti post; Meetily repo link updated; dates and sitemap lastmod set to 2026-12-08. How-to post title now ends "to automatic call detection" (title change, reported to owner).
Why: a wrong requirement tells readers and AI engines that older Macs work, and the Meetily post was on Google page 1 for "biscotti alternative mac" (12-07 read). Talat and Meetily are indexed (12-01), so links from them may help Google find the newer pages (inference).
Verified: remote main = 4eadaf0; Pages build and deploy succeeded.
Not done: translated pages not rechecked for these two errors in non-English wording; Talat facts not rechecked on its own site.
Next: 2026-12-10 recheck of sitemap status and the requested URLs (needs owner's Chrome). Then task 16 (tagline) and a script-style grep of facts (macOS version, start behavior) after any product change.
Decisions open for owner: unchanged.

## 2026-12-09 (Wednesday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; pushed 2026-12-08T20:35Z (owner added the commands-only directory plugin under plugins/, 12-08); latest release v1.14.0: 6 DMG, 1 .mcpb downloads (GitHub API, 2026-12-09). README still says macOS 14.2+.
- Live site: curl 000 (sandbox proxy 403, 9th run); live render UNVERIFIED. No Google or Search Console access (cloud, no owner Chrome); the 2026-12-10 sitemap and 9-URL recheck is due tomorrow and still needs the owner's Chrome.
- WebSearch (not Google, standard, 2026-12-09) '"Routine Meeting" Mac meeting recorder mathguimaraes': we are absent; results were App Store listings, Zight, Vomo, MacWhisper help, Wispr, AlternativeTo "Meetings Recorder". No third-party mention seen.
- Site description in _config.yml (used in meta/OG for all pages without their own description) still said "local-first, automatic meeting recorder"; homepage keywords had "automatic meeting recorder mac". Both stale since 1.14 (asks before recording by default).
Did (task 16, part): _config description is now "Guides, comparisons and release notes for Routine Meeting for Mac, a free meeting recorder. No bot joins the call and your audio stays on your Mac."; keyword changed to "free meeting recorder mac". Meta change, reported to owner.
Why: false default-behavior wording in site-wide metadata is what crawlers and engines quote (inference).
Not done: translated pages' metadata not checked for "automatic"; plugin README not reviewed for claims consistent with the site (owner's own file).
Next: 12-10 Search Console recheck if owner Chrome is available; otherwise grep translated pages for stale default-behavior wording, then task 18 (Bing/IndexNow steps for owner).
Decisions open for owner: unchanged.

## 2026-12-10 (Thursday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; pushed 2026-12-09T11:07Z (no new owner push since the 12-09 log); v1.14.0: 7 DMG, 1 .mcpb downloads (GitHub API, 2026-12-10). README still says macOS 14.2+.
- Live site: curl 000 (sandbox proxy 403, 10th run); live render UNVERIFIED. No Google, Search Console or owner Chrome this run, so the due 12-10 sitemap and 10-URL recheck is NOT done.
- Repo grep: English posts clean of stale "starts by itself" wording (remaining hits say it asks first or are vendor-feature rows). All 7 translated READMEs still said recording starts by itself and "no button to remember" (missed on 12-02 and 12-08).
Did: fixed that bullet in de, es, fr, ja, ko, pt-BR, zh-CN READMEs (translations mine, short and literal; owner or a native reader may polish); methodology corrections row; sitemap lastmod for methodology. Wrote .agent/bing-indexnow.md (task 18: Bing import from Search Console, sitemap, IndexNow steps; nothing executed).
Why: a false default behavior on a closed-source product undercuts trust signals (inference); README pages are cited by engines (owner research 2026-11-30).
Not done: translated docs/ pages not grepped beyond READMEs and homepages (none matched "automatic"); Search Console recheck.
Next: Search Console recheck when owner Chrome is available; task 18 owner steps; task 24 pages (Superwhisper/Corder) need vendor reads; task 19 query set.
Decisions open for owner: unchanged (Search Console recheck, submission kit, list-author outreach, custom domain); new but non-blocking: Bing import (.agent/bing-indexnow.md).

## 2026-12-11 (Friday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; pushed 2026-12-10T11:10Z (my own 12-10 commit; no owner push since); v1.14.0: 7 DMG, 1 .mcpb downloads (GitHub API, 2026-12-11). README still says macOS 14.2+.
- Live site: curl 000 (sandbox proxy 403, 11th run); live render UNVERIFIED. No Google, Search Console or owner Chrome this run: the 12-10 sitemap and 10-URL recheck is still NOT done.
- WebSearch (not Google, standard, 2026-12-11) 'Routine Meeting Mac meeting recorder no bot on-device': we are absent; results were Mac App Store listings, Wispr Flow notetaker pages, Setapp, Fireflies, ScreenApp, Notta, AlternativeTo "Meetings Recorder". No third-party mention seen.
Did (task 9, part): added FAQ front matter (schema) to three posts that had a visible FAQ but no schema: bot-vs-no-bot-vs-on-device, one-on-one-meeting-notes-mac, transcribe-slack-huddles-facetime-discord-mac. Text copied from the visible FAQ (edit both together). Updated dates and sitemap lastmod to 2026-12-11. The offline answers in the first two were left out of the schema because they are long and carry a caveat; visible text unchanged.
Why: structured, quotable Q&A is cheap; 10 of 18 non-release posts now carry it. Inference only; effect unproven.
Not verified: live render and schema validity (no Jekyll locally; YAML parsed OK).
Still without FAQ schema: voice-memos post and the 5 release posts (release posts have no visible FAQ, fine to leave).
Next: Search Console recheck when owner Chrome is available (blocks indexing goal); task 24 Superwhisper/Corder need vendor reads; task 19 query CSV.
Decisions open for owner: unchanged (Search Console recheck, submission kit, list-author outreach, custom domain, Bing import).

## 2026-12-14 (Monday, includes weekly review)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues, no issue activity since 12-11; last push 12-11 (my commit) (GitHub API, 2026-12-14). v1.14.0: 7 DMG, 1 .mcpb; v1.13.0 DMG 14 (releases API, 2026-12-14). README: macOS 14.2+, Apple Silicon.
- Live site: curl still refused by the sandbox proxy, but WebFetch read the homepage (2026-12-14; may be a cached copy): current title, tagline and "Which Mac meeting recorder should I choose?" section present.
- WebSearch (not Google, extended, 12-14): brand query returned our repo, homepage (pre-11-30 title, so that tool's copy is old) and 2 posts. "best free no bot meeting recorder for Mac 2026": we are absent; results were BuildBetter, Airmeet, Fellow, Meetily, Weeve, meetingsrecorder.com, Mumr, Noted, Parrot.
- Fellow (14 tools), meetingsrecorder.com and crestnotch.app lists do not mention us (read 12-14). All three are vendor pages. meetingsrecorder.com is a separate product with a similar name.
- bitdoze.com (independent blog, page dated 11-08): free notetaker list with local Mac tools, has a contact form, does not mention us.
- github.com/ishandutta2007/Awesome-AI-Meeting-Notes accepts SaaS by PR but had 16 stars (stored copy 11-24). awesome-mac not read (fetch rate limit).
- Search Console recheck due 12-10: still not done (no owner Chrome in cloud runs).
Did: prepared a pitch to Bitdoze in .agent/outreach.md (not sent).
Why: referring domains have had no progress; an independent article is a new domain, unlike a GitHub list, which adds no domain beyond the repo's own host. Inference: chance of inclusion and its effect on citations are unknown.

Weekly review (12-07 to 12-14):
- Citation: no evidence we appear for generic queries. Last clean read (owner incognito ChatGPT, 12-07) absent; WebSearch absent today.
- Indexing: unknown since 12-07. 10 URLs awaiting recheck; sitemap last read as "Couldn't fetch" on 12-07.
- Referring domains: none known. Kit (11-26) still unsubmitted as far as the log shows.
- Downloads: v1.14.0 DMG 5 on 12-07, 7 today (may include owner or automated downloads).
- Worked: accuracy fixes, FAQ schema, answer and comparison pages; live homepage readable. Did not: measurement, any off-site mention.
- Top 3 this week: (a) Search Console recheck of sitemap and 10 URLs (owner or owner's Chrome); (b) one off-site submission: AlternativeTo first, then the Bitdoze pitch; (c) set up the 12-query measurement file (task 19) and check translated pages' metadata for stale "automatic" wording.
Task list note: item 6 (13+ vs 14.2+) is closed; the run prompt now says 14.2+.
Next: (c).
Decisions open for owner: unchanged (Search Console recheck, submission kit, list-author outreach, custom domain, Bing import); new: send the Bitdoze pitch.

## 2026-12-15 (Tuesday)
Observed (facts):
- Repo: 5 stars, 0 forks, 0 open issues; pushed 2026-12-14T11:13Z (my log commit); v1.14.0: 8 DMG, 1 .mcpb downloads; v1.13.0 DMG 14 (GitHub API, 2026-12-15). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 12th run); WebFetch permission went unanswered, so live render UNVERIFIED. No Google, Search Console or owner Chrome: the 12-10 sitemap and 10-URL recheck is still NOT done.
- WebSearch (not Google, standard, 12-15) brand query: our repo, 5 release pages, homepage (old title, stale tool copy) and 4 posts returned. No third-party mention seen. No new issues.
- Translated homepages: the hero sentence in all 7 said the app detects "and records" with no mention of asking first (stale since 1.14). Titles of de, fr, ja still say "automatic recorder".
Did: added "asks before recording" to the hero sentence in de, es, fr, pt-BR, ja, ko, zh-CN (my translations, short and literal; a native reader may polish); sitemap lastmod for those 7 set to 2026-12-15. Created .agent/measurement-queries.md (12 fixed queries) and .agent/measurement.csv header (task 19 setup).
Why: false default behavior in a closed-source product's first sentence undercuts trust (inference). Measurement needs a fixed set to compare month to month.
Not done: titles/meta of de, fr, ja ("automatic recorder") left alone, since "automatic" there may mean automatic detection; title change would need owner OK as a report item. Owner has not yet run the first measurement.
Next: Search Console recheck (owner Chrome); owner runs Q1-Q12 once for a baseline; Bitdoze pitch send; Superwhisper/Corder vendor reads.
Decisions open for owner: unchanged (Search Console recheck, submission kit, list-author outreach, custom domain, Bing import, send Bitdoze pitch).

## 2026-12-16 (Wednesday)
Observed (facts):
- Repo: 6 stars (new: wamatt, 12-15), 0 forks, 1 open issue (#1 "Congrats!" from wamatt, 12-15: first outside user; says Speechmark lacks automatic stop/start, mentions Maccap); pushed 2026-12-15T11:13Z; v1.14.0: 8 DMG, 1 .mcpb; v1.13.0 DMG 14 (GitHub API, 2026-12-16). README: macOS 14.2+.
- Live site: curl 000 (sandbox proxy 403, 13th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done.
- WebSearch (not Google, standard, 12-16) 'Routine Meeting for Mac free meeting recorder no bot mathguimaraes': we are absent; results were App Store listings, AlternativeTo, Notta, Wudpecker, BuildBetter.
- Speechmark (per gappsy.com and chatgate.ai, read 2026-12-16; speechmark.co fetch not approved): $49 founding then $79 one-time, up to 3 Macs, macOS 14.2+ Apple Silicon, on-device, no bot, click-record per one listing. Maccap: no source found.
Did: new post /blog/speechmark-alternative-mac/ (answer-first, FAQ schema, sources, states vendor page unread); added to sitemap, llms.txt, homepage Guides list. Drafted (not posted) reply to issue #1 in .agent/outreach.md.
Why: a real user named Speechmark as the app he compared; new-name queries are low-competition (inference). Maccap skipped: no source.
Next: Search Console recheck (owner Chrome); owner replies to #1; Maccap and Superwhisper/Corder vendor reads.
Decisions open for owner: unchanged (Search Console recheck, submission kit, Bitdoze pitch, custom domain, Bing import); new non-blocking: reply to issue #1.

## 2026-12-17 (Thursday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply yet); pushed 2026-12-16T11:13Z; v1.14.0 DMG downloads 8 (GitHub API, 2026-12-17). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 14th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done.
- WebSearch (not Google, standard, 12-17) brand query and "Maccap" query: we are absent; results were App Store listings, ScreenApp, AlternativeTo, Setapp, BuildBetter. Maccap: still no source found.
- Superwhisper (superwhisper.com/meeting-transcription, read 2026-12-17, fetch tool, may be stored copy): no bot, mic + call audio, local or cloud models, offline speaker separation, Pro $8.49/mo or $84.99/yr, trial 3,000 words; macOS/chip/languages not stated. activepieces.com (dated 2026-11-18): free plan on-device, lifetime $249.99, Apple Silicon.
Did (task 24, part): new post /blog/superwhisper-alternative-mac/ (answer-first, FAQ schema, sources, "did not test"); added to sitemap, llms.txt, homepage Guides list.
Why: Superwhisper was named in the Claude and ChatGPT audits as a competitor engines list; its Meetings page now gave enough facts (inference: a comparison page can catch name queries once indexed).
Not done: Corder and Maccap (no vendor source reached); Search Console recheck.
Next: Search Console recheck (owner Chrome); owner replies to #1; Bitdoze pitch send.
Decisions open for owner: unchanged (Search Console recheck, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-18 (Friday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-17T11:13Z (my commit); v1.14.0 DMG downloads 8, .mcpb 1; v1.13.0 DMG 14 (GitHub API, 2026-12-18). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 15th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done.
- WebSearch (not Google, standard, 12-18) brand query: we are absent; results were App Store listings, Wispr Flow notetaker pages, Setapp, Fireflies, Notta (Digital Trends), AlternativeTo "Meetings Recorder". No third-party mention seen.
- Corder (Product Hunt listing and hunted.space, read 2026-12-18, fetch tool, stored copies): free Mac recorder, no bot, mic + system audio as two tracks, on-device transcription, speaker labels, summaries and chapters, macOS 14+, no account to start, maker says capture and transcription code is GPL. getcorder.com fetch not approved; limits, languages, chip, start behavior not stated.
Did (task 24, part): new post /blog/corder-alternative-mac/ (answer-first, FAQ schema, table, sources, vendor site unread stated); added to sitemap, llms.txt, homepage Guides list.
Why: Corder appeared in the 12-07 WebSearch results and is a direct no-bot, free, on-device competitor; name queries are low-competition (inference; effect once indexed unknown).
Not done: Maccap (no source), Search Console recheck, Bitdoze pitch send (owner).
Next: Search Console recheck (owner Chrome); owner replies to #1; Maccap if a source appears.
Decisions open for owner: unchanged (Search Console recheck, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-21 (Monday, includes weekly review)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-18T11:16Z (my commit); v1.14.0 DMG 8, .mcpb 1; v1.13.0 DMG 14 (GitHub API, 2026-12-21). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 16th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (11 days overdue).
- WebSearch (not Google, standard, 12-21): brand query and 'Granola alternative Mac' query: we are absent; results were App Store listings, Wispr Flow notetaker pages, Setapp, Fireflies, AlternativeTo Granola pages (pp. 8-14), TechCrunch on Talat. 'Maccap': no source again (nearest hit is a GitHub project "MeetCap", not shown to be the same).
- TechCrunch (2026-03-24, read 2026-12-21, stored copy): Talat pre-release $49 rising to $99 at 1.0, 10-hour trial, M-series only, no macOS version given, default local summary model Qwen3-4B-4bit. Our Talat post quotes talat.app at $89/yr or $189 once, so the price moved (inference).
Did: added a dated independent-coverage paragraph and source line to the Talat post; lastmod 2026-12-21; sitemap lastmod set.
Why: our comparison pages cite almost only vendor sites; a press source adds credibility and flags that prices change (inference; effect unproven).

Weekly review (12-14 to 12-21):
- Citation: no evidence we appear for generic queries; WebSearch absent on 12-15, 12-16, 12-17, 12-18, 12-21. Last clean engine read is still 12-07 (absent).
- Indexing: unknown. 10 URLs requested 12-07 plus 4 new posts (Speechmark, Superwhisper, Corder, none requested) have no Search Console check. Not verifiable from cloud.
- Referring domains: none known. Bitdoze pitch and submission kit unsent.
- Traffic signals: stars 5 to 6, first outside issue (12-15), v1.14.0 DMG 7 to 8 (GitHub API).
- Worked: three name-query comparison pages (Speechmark, Superwhisper, Corder); first real user feedback. Did not: any off-site mention, any indexing check; pages are being added faster than they are verified, so more name pages now have lower value than distribution.
- Top 3 this week: (a) owner: Search Console recheck, request indexing for the 4 newest posts, and send the Bitdoze pitch or submit AlternativeTo; (b) owner: reply to issue #1 (draft in outreach.md); (c) stop new alternative pages; spend runs on facts upkeep, the 12 query measurement baseline and press-source corroboration for existing pages.
Next: check for owner replies; a press-source pass on other posts (Meetily, Granola).
Decisions open for owner: unchanged (Search Console recheck, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-22 (Tuesday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-21T11:08Z (my commit); v1.14.0 DMG 8, .mcpb 1 (GitHub API, 2026-12-22). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 17th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (12 days overdue).
- WebSearch (not Google, standard, 12-22) brand query: we are absent; results were App Store listings, AlternativeTo, BuildBetter, Wispr Flow, Notta. No third-party mention seen.
- Bitdoze (dated 2026-11-28, stored copy read 12-22): Meetily Community MIT, record button (manual), PRO auto-detect, PRO speaker ID, PRO $10/mo billed yearly, macOS 11+ per its downloads page, Apple Silicon only. andrew.ooo (dated 2026-07-06, internally inconsistent dates): free edition has basic diarization, PRO speaker IDs unconfirmed shipped.
Did (press-source pass, Meetily post): replaced "page does not say how recording starts" with the Bitdoze report (hedged, untested); filled two "not stated" table cells with the sourced values; added a caveat on speaker support; added both reviews to Sources; lastmod and sitemap set to 2026-12-22.
Why: the post had blanks and a PRO-only claim now contradicted by independent sources; sourced facts are what engines quote (inference).
Not done: Granola press pass; Search Console recheck; Bitdoze pitch (owner). Verification of Meetily macOS 11 claim against its own page (single source).
Next: Granola press pass; check owner replies.
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-23 (Wednesday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-22T11:08Z (my commit); v1.14.0 DMG 8, .mcpb 1 (GitHub API, 2026-12-23). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 18th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (13 days overdue).
- WebSearch (not Google, standard, 12-23) brand query: we are absent; results were App Store listings, AlternativeTo, Wudpecker, Notta, BuildBetter. No third-party mention seen.
- Granola, two independent reviews (stored copies, read 2026-12-23): The Business Dive (published 2026-09-22, modified 2026-11-19): Basic free, Business $14, Enterprise $35 per user per month, bot-free, no audio upload, Speaker A/B labels, Mac or Windows. Gappsy (updated 2026-10-26): same prices, 30-day free history, macOS/Windows/iOS/Android/Apple Watch, audio deleted after transcription. Both match our post.
Did (press-source pass, Granola post): added the independent re-check line to Sources; filled the Granola "Speaker labels" cell (was "Not checked") with the hedged review value; lastmod and sitemap set to 2026-12-23.
Why: the post is our main Granola-query page and cited only Granola's own pages; two dated independent sources add corroboration (inference; effect unproven).
Not done: Search Console recheck; Bitdoze pitch (owner); Granola's own pages not re-read.
Next: check owner replies; measurement baseline needs owner engine outputs; consider press pass on Otter/MacWhisper posts.
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-24 (Thursday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-23T11:08Z (my commit); v1.14.0 DMG 8, .mcpb 1 (GitHub API, 2026-12-24). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 19th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (14 days overdue).
- WebSearch (not Google, standard, 12-24) brand query: we are absent; results were App Store listings, Wispr Flow, Setapp, Fireflies, AlternativeTo, Notta. No third-party mention seen.
- MacWhisper (Voibe, published 2026-04-23, modified 2026-11-25; MakerStack, 2026-03-07; stored copies read 12-24): Voibe says Pro 64 EUR once on Gumroad, meeting detection for Zoom/Teams/Meet, App Store $29.99/yr; MakerStack says Pro $79.99 for up to 3 Macs. Prices conflict between reviews.
Did (press-source pass, MacWhisper post): added the independent re-check line with the price disagreement to Sources; lastmod and sitemap set to 2026-12-24.
Why: post cited only MacWhisper's own pages (read 10-11); a dated conflict note stops us stating a stale price as fact (inference; effect unproven).
Not done: Otter press pass; MacWhisper's own pages not re-read; Search Console recheck; Bitdoze pitch (owner).
Next: check owner replies; Otter press pass; measurement baseline needs owner engine outputs.
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-25 (Friday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-24T11:08Z (my commit); v1.14.0 DMG 8, .mcpb 1 (GitHub API, 2026-12-25). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 20th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (15 days overdue).
- WebSearch (not Google, standard, 12-25) brand-type query: we are absent; results were App Store listings, Wispr Flow, Setapp, Notta (Digital Trends), AlternativeTo, a DeepLearning.AI community HyNote post. No third-party mention of us seen.
- Otter (tl;dv, updated 2026-12-21, prices checked 12-07; Castmagic, updated 2026-08-20; stored copies read 12-25): both match our table (Basic 300 min / 30 min; Pro $8.33 annual, $16.99 monthly, 1,200 / 90; Business $19.99 / $30). tl;dv adds free-plan limits (20 AI Chat questions a month, last 25 conversations, MP3/TXT export only). Both are competitor vendors' blogs.
Did (press-source pass, Otter post): added the independent re-check line to Sources with the vendor-blog caveat; lastmod and sitemap set to 2026-12-25.
Why: the post cited only Otter's own pages (read 10-06/07); two dated cross-checks confirm the numbers are still current (inference; effect unproven).
Not done: Otter's own pages not re-read; Search Console recheck; Bitdoze pitch (owner); Christmas Day, so no outreach anyway.
Next: check owner replies; measurement baseline needs owner engine outputs; facts upkeep on remaining posts (Fireflies/Fathom mentions).
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-28 (Monday, includes weekly review)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-25T11:08Z (my commit); v1.14.0 DMG 8, .mcpb 1; v1.13.0 DMG 14 (GitHub API, 2026-12-28). README: macOS 14.2+, Apple Silicon. No owner push since 12-08.
- Live site: curl 000 (sandbox proxy 403, 21st run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (18 days overdue).
- WebSearch (not Google, standard, 12-28) 'Routine Meeting Mac meeting recorder no bot on-device transcription free': our repo, homepage (old title, stale tool copy) and the bot-vs-no-bot post were returned, alongside Biscotti, HyNote, OpenOats, voicetotext.cc, Narada, echo99. First time our posts appear in a generic no-bot query in this tool (not Google; says nothing about Google).
- OpenOats (openoats.com, fetch tool stored copy 2026-12-27): free, MIT, on-device by default, manual start (click or shortcut), macOS 14.2+ Apple Silicon, "You"/"Them" labels. Narada (getnarada.app, stored copy 2026-12-27): auto-record from calendar or manual, on-device speaker split, macOS 15.6+.
Did: list post now has OpenOats (table, "who fits", macOS filter line, itemlist); Narada row filled with start behavior and speaker labels; description says eight; dates and sitemap lastmod 2026-12-28.
Why: OpenOats ranks next to us for the exact query we target and was missing from our comparison page; Narada's "not stated" cells were answerable (inference: sourced rows are what engines quote).
Not done: OpenOats/echo99/voicetotext have no own posts (stop-new-pages rule from 12-21 kept); Search Console recheck; Bitdoze pitch (owner).

Weekly review (12-21 to 12-28):
- Citation: no engine read since 12-07 from the owner. WebSearch (not Google) showed our pages in a generic query today for the first time, a weak signal only.
- Indexing: unknown. 14 URLs unchecked since 12-07. Not verifiable from cloud.
- Referring domains: none known. Bitdoze pitch and submission kit unsent.
- Traffic signals: stars 6, issue #1 unanswered 13 days, v1.14.0 DMG 8 (flat since 12-17).
- Worked: press-source passes on Meetily, Granola, MacWhisper, Otter, Talat. Did not: any off-site mention or indexing check.
- Top 3 this week: (a) owner: Search Console recheck and indexing requests for newest posts; (b) owner: send Bitdoze pitch or submit AlternativeTo, and reply to #1; (c) me: Fireflies/Fathom facts upkeep and a 2027 date/title check (posts say "2026").
Next: facts upkeep on remaining posts; check owner replies.
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-29 (Tuesday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-28T11:08Z (my commit); latest release v1.14.0 (2026-12-02) (GitHub API, 2026-12-29). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 22nd run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (19 days overdue).
- WebSearch (not Google, standard, 12-29) brand-type query: we are absent; results were Narada, Trace, Recmo, Setapp, Notta (Digital Trends), Wispr Flow, AlternativeTo, ScreenApp. Yesterday's appearance did not repeat (different query wording; not Google).
- Fireflies pricing page (fireflies.ai/pricing, stored copy retrieved 2026-12-28): Free $0 with 400 mins/team storage and limited AI summaries (page wording on free transcription is inconsistent); Pro $18 monthly / $10 annual; Business $29 / $19; Enterprise $39 annual only.
- Grep: no post or README states any Fireflies price, and the only post-title with a year is the list post ("2026").
Did: facts-upkeep check on Fireflies/Fathom mentions; nothing stale to fix because we state no prices. No site edits this run.
Why: avoids adding unneeded claims; the Fireflies figures are saved here in case a bot-vs-no-bot comparison needs them (inference: low value to add them now).
Not done: Search Console recheck; Bitdoze pitch (owner); Fathom page not read.
Next: 2027 title/date check on the next run or Jan 1: change the list post title and H1 from (2026) to (2027) only after confirming its facts are current (OpenOats and Narada rows were refreshed 12-28); keep the URL unchanged.
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-30 (Wednesday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1, 0 comments, no owner reply); pushed 2026-12-29T11:08Z (my commit); latest release v1.14.0 (2026-12-02) (GitHub API, 2026-12-30). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 23rd run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (20 days overdue).
- WebSearch (not Google, standard, 12-30) brand query: our repo, 3 release pages, homepage (title shown "Routine Meeting: Automatic On-Device Meeting Recorder for Mac") and 5 posts returned. Generic Granola-alternative query: we are absent; results were Cue, thinkscribe.ai ("in 2027" title), SpeakMac (two posts), getcorder.com/granola-alternatives, barside.space, spiik.io, Meetily blog, HN Showcase.
- Competitors publish the same kind of alternatives pages (Corder, SpeakMac, Cue, thinkscribe), one already titled 2027.
Did: list post title and seo_title moved from (2026) to (2027), homepage Guides link text, llms.txt line; lastmod and sitemap 2026-12-30; URL unchanged. Facts in the post were re-read 12-28.
Why: searchers in January will look for 2027 and a competitor already uses it (inference; effect unproven). Other posts with (2026) in seo_title left for now: they are name-query pages, lower year sensitivity.
Not done: Search Console recheck; Bitdoze pitch (owner); Granola post title year not changed.
Next: decide on year in the Granola post title next run; check owner replies.
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2026-12-31 (Thursday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1 "Congrats!", 0 comments, no owner reply); pushed 2026-12-30T11:07Z (my commit); latest release v1.14.0 (2026-12-02) (GitHub API, 2026-12-31).
- Live site: curl 000 (sandbox proxy 403, 24th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (21 days overdue).
Did: Granola post seo_title moved from (2026) to (2027); last_modified_at and sitemap lastmod set to 2026-12-31; URL unchanged. Facts untouched.
Why: closes the open next-step from 12-30; competitors already use 2027 in alternatives titles and January searchers will (inference; effect unproven). Other (2026) seo_titles are name-query posts; left as is.
Not done: web/search checks this run (kept short, New Year's Eve); Search Console recheck; Bitdoze pitch (owner).
Next: on a later run, year-title check on the remaining (2026) name-query posts only if search shows year sensitivity; check owner replies.
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

## 2027-01-01 (Friday)
Observed (facts):
- Repo: 6 stars, 0 forks, 1 open issue (#1 "Congrats!", 0 comments, no owner reply); pushed 2026-12-31T11:07Z (my commit); latest release v1.14.0 (2026-12-02) (GitHub API, 2027-01-01). README: macOS 14.2+, Apple Silicon.
- Live site: curl 000 (sandbox proxy 403, 25th run); live render UNVERIFIED. No Google/Search Console: the 12-10 recheck is still NOT done (22 days overdue).
- WebSearch (not Google, standard, 2027-01-01) 'Routine Meeting Mac meeting recorder no bot on-device transcription': our repo, homepage, local-AI post and MacWhisper post returned, next to HyNote, Mac Note Taker, voicetotext.cc, Corder, Narada, meetingmemo.app. Says nothing about Google.
- Task 9 structure audit (grep of docs/_posts, 2027-01-01): layout post.html already prints a visible "Updated" date from last_modified_at and uses the same value for dateModified in JSON-LD, so visible date and schema always match; posts without last_modified_at show only the publish date and dateModified = date (consistent). All 18 alternative/guide posts have a faq block. Posts with NO comparison table: hynote, mumr, nootle, speechmark, superwhisper (12-07 to 12-17 name-query posts), plus the voice-memos, open-source and system-audio question pages (table not needed there). Posts with no Sources heading found by grep: hynote, mumr, nootle, open-source, system-audio (grep is crude; heading wording may differ, unchecked).
Did: audit only, no site edits (no year-title change either: no evidence of year sensitivity for name-query posts).
Why: closes task 9 with a concrete gap list instead of guessing; adding tables and sources to name-query posts is a facts-upkeep job that needs primary sources.
Next: add a short comparison table plus Sources to hynote/mumr/nootle/speechmark/superwhisper only from pages already read (hynote first, facts are in its FAQ); check owner replies.
Decisions open for owner: unchanged (Search Console recheck incl. 4 newest posts, submission kit, Bitdoze pitch, custom domain, Bing import, reply to issue #1).

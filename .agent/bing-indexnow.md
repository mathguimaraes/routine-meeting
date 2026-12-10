# Bing Webmaster Tools and IndexNow: steps for the owner (task 18, prepared 2026-12-10)

Nothing here is done. Which index each AI engine uses is unverified; do not assert it. Bing coverage is a hypothesis, not a known lever.

## A. Bing Webmaster Tools (about 10 minutes, owner login)
1. Go to bing.com/webmasters and sign in. Choose "Import from Google Search Console" (reuses the verified property, no file upload). If that fails, add https://mathguimaraes.github.io/routine-meeting/ and verify by HTML meta tag (put the tag in docs/_layouts/default.html head; ask me and I will add it).
2. Sitemaps: submit https://mathguimaraes.github.io/routine-meeting/sitemap.xml.
3. URL Submission: submit the homepage, /blog/best-free-no-bot-meeting-recorders-mac-2026/, /faq/, /verify/, /blog/biscotti-alternative-mac/ (Bing allows a daily quota; the page shows the number).
4. Note: Bing may treat a project page under github.io as part of the github.io host; verification by Search Console import usually still works.

## B. IndexNow (optional)
IndexNow needs a key file served at the site root or in the path of the submitted URLs. On a GitHub project page, a key file at docs/<key>.txt is served under /routine-meeting/<key>.txt, so URLs under /routine-meeting/ qualify. Steps: generate a key at bing.com/indexnow, send me the key, I add docs/<key>.txt (content: the key), then submit URLs with a GET to https://api.indexnow.org/indexnow?url=<url>&key=<key>. I cannot call that host from the cloud sandbox (proxy allowlist), so the owner would run it, or a GitHub Action could (needs the owner's OK).

## C. What to record afterwards
Date, Bing "pages discovered" and "indexed" counts, and the same query in Bing (not Google) logged out. Count it as a Bing reading only.

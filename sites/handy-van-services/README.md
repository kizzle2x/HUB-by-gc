# Handy Van Services website

One fast static page (no framework, no build tools, no tracking) plus the Google Business Profile text.

| File | What it is |
| --- | --- |
| `details.json` | **The only file to edit.** Town, areas, WhatsApp, phone, hours, reply time (optional), dad's name/years, prices, deposit, insurance, real reviews. |
| `index.html` | The website. Generated: don't edit by hand. |
| `google-profile.md` | Copy-paste text for business.google.com. Generated. |

## Update the site
1. Fill in `details.json` (or send the details to Claude).
2. `python scripts/build_hvs_site.py` (run `--check` to list what's missing).
3. Open `index.html` in a browser. While anything is missing, a yellow **DRAFT** banner lists it.

## How the quote form works
It builds a WhatsApp message (service, name, date, postcodes, details) and opens a chat with the business number. Nothing is stored or sent anywhere else, so there's no database, privacy notice or spam to deal with.

## Rules
- Only add **real** reviews, with the customer's OK (first name + area).
- Only tick insurance or the waste carrier licence if they're actually held: the page advertises them.
- Publishing (a free host such as Netlify, Cloudflare Pages or GitHub Pages, plus a domain) is Kiz's decision and account.

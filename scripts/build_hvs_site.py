#!/usr/bin/env python3
"""Handy Van Services website generator (Kiz's standing rule: ONE Python generator script).

Reads   sites/handy-van-services/details.json   (the only file Kiz needs to edit)
Writes  sites/handy-van-services/index.html     (the whole website: one fast static page)
        sites/handy-van-services/google-profile.md  (copy-paste text for the Google Business Profile)

Usage:
    python scripts/build_hvs_site.py            # build from details.json (creates it on first run)
    python scripts/build_hvs_site.py --check    # list the details that are still missing

Anything missing from details.json shows on the page as a highlighted [placeholder] and a
"draft" banner, so the site can never go live looking finished when it is not. Reviews are
only shown if real ones are added to details.json: never invent reviews.
"""
import html
import json
import pathlib
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "sites" / "handy-van-services"
DETAILS = OUT / "details.json"

DEFAULT_DETAILS = {
    "_readme": "Fill these in, then run: python scripts/build_hvs_site.py. Leave a value empty/null if unknown: it shows as a highlighted placeholder and the page is marked DRAFT. Only add REAL reviews (with the customer's OK).",
    "businessName": "Handy Van Services",
    "town": "",
    "areas": [],
    "whatsapp": "",
    "phoneDisplay": "",
    "email": "",
    "hours": "",
    "dadName": "",
    "carpenterYears": None,
    "prices": {
        "removal": None,
        "singleItem": None,
        "collection": None,
        "flatpack": None,
        "handymanHour": None,
        "tipRun": None,
    },
    "deposit": "",
    "insurance": {"goodsInTransit": False, "publicLiability": False},
    "wasteCarrierLicence": False,
    "instagram": "",
    "googleReviewLink": "",
    "siteUrl": "",
    "reviews": [],
}

REQUIRED = [
    ("town", "Town you're based in"),
    ("areas", "Areas you cover"),
    ("whatsapp", "WhatsApp number"),
    ("phoneDisplay", "Phone number as shown on the site"),
    ("hours", "Working days and hours"),
    ("dadName", "Your dad's first name"),
    ("carpenterYears", "Years your dad has been a carpenter"),
    ("prices.removal", "Starting price: small removal"),
    ("prices.singleItem", "Starting price: single-item delivery"),
    ("prices.handymanHour", "Price: handyman per hour"),
    ("deposit", "Deposit to secure a booking"),
]


def esc(v):
    return html.escape(str(v), quote=True)


def get(d, dotted):
    cur = d
    for part in dotted.split("."):
        if not isinstance(cur, dict):
            return None
        cur = cur.get(part)
    return cur


def blank(v):
    return v is None or v == "" or v == [] or v is False


def todo(label):
    return f'<mark class="todo">[{esc(label)}]</mark>'


def val(d, key, label):
    v = get(d, key)
    return todo(label) if blank(v) else esc(v)


def price(d, key):
    v = get(d, "prices." + key)
    if blank(v):
        return '<span class="from">Price on request</span>'
    return f'<span class="from">From <b>£{esc(v)}</b></span>'


def missing(d):
    return [label for key, label in REQUIRED if blank(get(d, key))]


def wa_digits(d):
    raw = "".join(ch for ch in str(d.get("whatsapp") or "") if ch.isdigit())
    if raw.startswith("0"):
        raw = "44" + raw[1:]
    return raw


def years_phrase(d):
    """Only claim experience we can back up (marketingskills/copywriting: claims must be supportable)."""
    y = d.get("carpenterYears")
    return f", {y} years on the tools" if y else ""


def reply_note(d):
    rt = (d.get("replyTime") or "").strip()
    return f"We reply with a fixed price, usually {rt}." if rt else "We reply with a fixed price before anything is booked."


def services(d):
    town = d.get("town") or "your area"
    items = [
        ("Removals", "House and flat moves, students, office bits. Furniture blanket-wrapped and strapped, two people when you need them.", "removal", "🏠"),
        ("Single-item delivery", "One sofa, a wardrobe, a washing machine. Picked up and dropped where you want it, not at the kerb.", "singleItem", "📦"),
        ("Marketplace & shop collections", "Bought it on Facebook Marketplace, eBay, IKEA or Gumtree and it won't fit in the car? We collect and deliver it.", "collection", "🛒"),
        ("Flat-pack assembly", "We deliver it and build it. Wardrobes, beds, desks, drawers. No missing screws left behind.", "flatpack", "🔧"),
        ("Carpentry & handyman", f"Doors hung, shelves fitted, skirting, worktops, repairs. Done by our family carpenter{years_phrase(d)} around {town}.", "handymanHour", "🔨"),
    ]
    if d.get("wasteCarrierLicence"):
        items.append(("Tip runs", "Old furniture and household rubbish taken away and disposed of properly. Licensed waste carrier.", "tipRun", "♻️"))
    cards = []
    for title, text, key, icon in items:
        suffix = "/hr" if key == "handymanHour" and not blank(get(d, "prices.handymanHour")) else ""
        p = price(d, key)
        if suffix:
            p = p.replace("</b>", "</b>" + suffix, 1)
        cards.append(
            f'<article class="card"><div class="ic" aria-hidden="true">{icon}</div><h3>{esc(title)}</h3>'
            f'<p>{esc(text)}</p>{p}</article>'
        )
    return "\n".join(cards)


def trust(d):
    ins = d.get("insurance") or {}
    pills = ["Family-run, local", "Wrapped &amp; strapped, every time", "Same-day quotes", "Fixed prices, no surprises"]
    if ins.get("goodsInTransit") and ins.get("publicLiability"):
        pills.insert(1, "Fully insured")
    elif ins.get("goodsInTransit"):
        pills.insert(1, "Goods-in-transit insured")
    elif ins.get("publicLiability"):
        pills.insert(1, "Public liability insured")
    if d.get("wasteCarrierLicence"):
        pills.append("Licensed waste carrier")
    return "".join(f"<li>{p}</li>" for p in pills)


def areas(d):
    a = d.get("areas") or []
    if not a:
        return f"<li>{todo('Areas you cover')}</li>"
    return "".join(f"<li>{esc(x)}</li>" for x in a)


def reviews(d):
    rs = [r for r in (d.get("reviews") or []) if r.get("text")]
    if not rs:
        return ""
    cards = "".join(
        f'<figure class="review"><blockquote>“{esc(r["text"])}”</blockquote>'
        f'<figcaption>{esc(r.get("name", "Customer"))}{(", " + esc(r["area"])) if r.get("area") else ""}</figcaption></figure>'
        for r in rs
    )
    more = ""
    if d.get("googleReviewLink"):
        more = f'<p class="center"><a class="btn ghost" href="{esc(d["googleReviewLink"])}" rel="noopener">Read more reviews on Google</a></p>'
    return f'<section class="band" id="reviews"><div class="wrap"><h2>What customers say</h2><div class="reviews">{cards}</div>{more}</div></section>'


def jsonld(d):
    data = {
        "@context": "https://schema.org",
        "@type": ["MovingCompany", "HomeAndConstructionBusiness"],
        "name": d.get("businessName") or "Handy Van Services",
        "description": "Family-run man and van, removals, collections, flat-pack assembly and carpentry.",
    }
    if d.get("phoneDisplay"):
        data["telephone"] = d["phoneDisplay"]
    if d.get("email"):
        data["email"] = d["email"]
    if d.get("siteUrl"):
        data["url"] = d["siteUrl"]
    if d.get("town"):
        data["address"] = {"@type": "PostalAddress", "addressLocality": d["town"], "addressCountry": "GB"}
    if d.get("areas"):
        data["areaServed"] = d["areas"]
    if d.get("instagram"):
        data["sameAs"] = [d["instagram"]]
    return json.dumps(data, ensure_ascii=False).replace("</", "<\\/")


def build_html(d):
    name = d.get("businessName") or "Handy Van Services"
    town = d.get("town") or ""
    miss = missing(d)
    wa = wa_digits(d)
    phone = d.get("phoneDisplay") or ""
    tel = "".join(ch for ch in phone if ch.isdigit() or ch == "+")
    wa_hello = "https://wa.me/" + wa + "?text=" + urllib.parse.quote(f"Hi {name}, I'd like a quote please (from your website).") if wa else ""
    # Title: search query first, brand last, ~50-60 chars, matching the H1 (marketingskills/seo-audit).
    title = (f"Man and Van in {town} + Carpenter | {name}" if town else f"Man and Van, Removals & Carpentry | {name}")
    h1 = (f"Man and van in {esc(town)}, plus a carpenter to build it." if town
          else f"Man and van in {todo('Town')}, plus a carpenter to build it.")
    rt = (d.get("replyTime") or "").strip()
    desc = (
        f"Family-run man and van in {town or 'your area'}: removals, single-item delivery, marketplace collections, "
        "flat-pack assembly and carpentry. Send a photo and postcode on WhatsApp for a fixed price"
        + (f", usually {rt}." if rt else ".")
    )
    draft = ""
    if miss:
        lis = "".join(f"<li>{esc(m)}</li>" for m in miss)
        draft = (
            '<div class="draft" role="note"><b>DRAFT: not ready to publish.</b> Fill these in '
            "<code>sites/handy-van-services/details.json</code> and re-run "
            f"<code>python scripts/build_hvs_site.py</code>:<ul>{lis}</ul></div>"
        )
    call_btn = f'<a class="btn ghost" href="tel:{esc(tel)}">Call <span class="num">{esc(phone)}</span></a>' if tel else f'<span class="btn ghost disabled">Call {todo("phone")}</span>'
    wa_btn = f'<a class="btn wa" href="{esc(wa_hello)}" rel="noopener">WhatsApp us</a>' if wa else f'<span class="btn wa disabled">WhatsApp {todo("number")}</span>'
    dad = val(d, "dadName", "Dad's name")
    years = val(d, "carpenterYears", "X")
    deposit = val(d, "deposit", "deposit")
    hours = val(d, "hours", "working days and hours")
    insta = ""
    insta_proof = ""
    if d.get("instagram"):
        handle = "@" + d["instagram"].rstrip("/").split("/")[-1].lstrip("@")
        insta = f'<li><a href="{esc(d["instagram"])}" rel="noopener">Instagram {esc(handle)}</a></li>'
        insta_proof = f'<a class="insta" href="{esc(d["instagram"])}" rel="noopener">See our latest jobs on Instagram {esc(handle)}</a>'
    email = f'<li><a href="mailto:{esc(d["email"])}">{esc(d["email"])}</a></li>' if d.get("email") else ""
    canonical = f'<link rel="canonical" href="{esc(d["siteUrl"])}">' if d.get("siteUrl") else ""

    page = TEMPLATE
    for k, v in {
        "@@TITLE@@": esc(title),
        "@@H1@@": h1,
        "@@REPLY@@": esc(reply_note(d)),
        "@@REPLY_STEP@@": esc(f"Usually {rt}. " if rt else "") + "No hourly meter running, no surprises.",
        "@@LEAD_YEARS@@": esc(f" with {d['carpenterYears']} years' experience" if d.get("carpenterYears") else ""),
        "@@DESC@@": esc(desc),
        "@@CANONICAL@@": canonical,
        # Share apps need an absolute image URL; relative works until siteUrl is known.
        "@@OG_IMAGE@@": esc(((d.get("siteUrl") or "").rstrip("/") + "/share.png") if d.get("siteUrl") else "share.png"),
        "@@JSONLD@@": jsonld(d),
        "@@NAME@@": esc(name),
        "@@DRAFT@@": draft,
        "@@TOWN@@": val(d, "town", "Town"),
        "@@CALL@@": call_btn,
        "@@WA@@": wa_btn,
        "@@TRUST@@": trust(d),
        "@@SERVICES@@": services(d),
        "@@DAD@@": dad,
        "@@YEARS@@": years,
        "@@DEPOSIT@@": deposit,
        "@@HOURS@@": hours,
        "@@AREAS@@": areas(d),
        "@@REVIEWS@@": reviews(d),
        "@@WA_NUM@@": esc(wa),
        "@@BIZ_JS@@": json.dumps(name),
        "@@INSTA@@": insta,
        "@@INSTA_PROOF@@": insta_proof,
        "@@EMAIL@@": email,
        "@@TIPRUN_OPT@@": '<option>Tip run</option>' if d.get("wasteCarrierLicence") else "",
    }.items():
        page = page.replace(k, v)
    return page


TEMPLATE = r"""<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>@@TITLE@@</title>
<meta name="description" content="@@DESC@@">
<meta property="og:title" content="@@TITLE@@">
<meta property="og:description" content="@@DESC@@">
<meta property="og:type" content="website">
<meta property="og:image" content="@@OG_IMAGE@@">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#10202e">
@@CANONICAL@@
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2310202e'/%3E%3Cpath d='M10 40V24h26l8 8h10v8z' fill='%23ffb000'/%3E%3Ccircle cx='21' cy='42' r='5' fill='%23fff'/%3E%3Ccircle cx='46' cy='42' r='5' fill='%23fff'/%3E%3C/svg%3E">
<script type="application/ld+json">@@JSONLD@@</script>
<style>
:root{--navy:#10202e;--navy2:#1b3247;--amber:#ffb000;--ink:#14212d;--paper:#f7f4ee;--card:#fff;--mute:#5b6670;--line:#e3ddd2;--wa:#1faa59}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{margin:0;font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink);background:var(--paper);padding-bottom:76px}
@media(min-width:800px){body{padding-bottom:0}}
img{max-width:100%}
a{color:inherit}
h1,h2,h3{line-height:1.15;letter-spacing:-.01em;margin:0 0 .5em}
h1{font-size:clamp(34px,6vw,58px);font-weight:900}
h2{font-size:clamp(28px,4vw,40px);font-weight:850}
h3{font-size:20px;font-weight:800}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.band{padding:64px 0}
.center{text-align:center}
.draft{background:#fff3c4;border-bottom:3px solid #e0a100;padding:12px 20px;font-size:15px}
.draft ul{margin:6px 0 0;padding-left:20px;columns:2;column-gap:28px}
.draft code{background:#0001;padding:1px 5px;border-radius:4px}
mark.todo{background:#ffe48a;color:#5a3d00;padding:0 4px;border-radius:4px;font-weight:700}
/* header */
.top{position:sticky;top:0;z-index:20;background:var(--navy);color:#fff}
.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px}
.logo{display:flex;align-items:center;gap:10px;font-weight:900;font-size:19px;text-decoration:none;letter-spacing:-.01em}
.logo svg{width:38px;height:38px;flex:none}
.top nav{display:none;gap:22px;font-weight:600;font-size:15px}
.top nav a{text-decoration:none;opacity:.85}.top nav a:hover{opacity:1}
@media(min-width:900px){.top nav{display:flex}}
/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 22px;border-radius:12px;font-weight:800;text-decoration:none;border:2px solid transparent;font-size:17px;cursor:pointer}
.btn.primary{background:var(--amber);color:#1b1300}
.btn.primary:hover{filter:brightness(1.05)}
.btn.wa{background:var(--wa);color:#fff}
.btn.ghost{border-color:currentColor;background:transparent}
.btn.disabled{opacity:.7;cursor:not-allowed}
.btn:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--amber);outline-offset:2px}
/* hero */
.hero{background:linear-gradient(160deg,var(--navy) 0%,var(--navy2) 100%);color:#fff;overflow:hidden}
.hero .wrap{display:grid;gap:36px;padding-top:56px;padding-bottom:64px;align-items:center}
@media(min-width:900px){.hero .wrap{grid-template-columns:1.15fr .85fr}}
.kicker{display:inline-block;background:#ffffff14;border:1px solid #ffffff2a;padding:6px 12px;border-radius:999px;font-size:14px;font-weight:700;margin-bottom:16px}
.hero p.lead{font-size:20px;opacity:.9;max-width:34ch;margin:0 0 24px}
.hero .ctas{display:flex;flex-wrap:wrap;gap:12px}
.hero .ctas .ghost{color:#fff}
.hero .note{margin-top:14px;font-size:14px;opacity:.75}
a.insta{font-weight:700;text-decoration:underline;text-underline-offset:3px}
.hero a.insta{color:var(--amber)}
p:empty{display:none}
.vanart{width:100%;height:auto;filter:drop-shadow(0 20px 30px #0006)}
.trust{background:#0c1924;color:#fff}
.trust ul{list-style:none;margin:0;padding:14px 20px;display:flex;flex-wrap:wrap;gap:10px 26px;justify-content:center;font-weight:700;font-size:15px}
.trust li::before{content:"✓";color:var(--amber);margin-right:8px}
/* services */
.grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px;display:flex;flex-direction:column;gap:6px;box-shadow:0 1px 0 #0000000a}
.card p{margin:0;color:var(--mute);flex:1}
.card .ic{font-size:30px;line-height:1}
.from{margin-top:10px;font-size:15px;color:var(--mute)}
.from b{color:var(--ink);font-size:22px}
.prices-note{color:var(--mute);font-size:15px;margin-top:18px}
/* combo */
.combo{background:var(--amber);color:#1b1300}
.combo .wrap{display:grid;gap:20px;align-items:center}
@media(min-width:900px){.combo .wrap{grid-template-columns:1fr auto}}
.combo p{margin:0;font-size:18px;max-width:60ch}
.combo .btn{background:var(--navy);color:#fff}
/* steps */
.steps{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));counter-reset:s;list-style:none;padding:0;margin:0}
.steps li{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px 22px 22px 70px;position:relative}
.steps li::before{counter-increment:s;content:counter(s);position:absolute;left:20px;top:20px;width:36px;height:36px;border-radius:50%;background:var(--navy);color:var(--amber);display:grid;place-items:center;font-weight:900}
.steps b{display:block;font-size:18px}
.steps span{color:var(--mute)}
/* about */
.about{background:#fff}
.about .wrap{display:grid;gap:28px}
@media(min-width:900px){.about .wrap{grid-template-columns:1fr 1fr}}
.who{border:1px solid var(--line);border-radius:18px;padding:24px;background:var(--paper)}
.who p{margin:0}
/* reviews */
.reviews{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
.review{margin:0;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px}
.review blockquote{margin:0 0 10px;font-size:17px}
.review figcaption{color:var(--mute);font-weight:700;font-size:15px}
.review figcaption::before{content:"★★★★★ ";color:var(--amber);letter-spacing:2px}
/* areas */
.areas{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:10px}
.areas li{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:8px 16px;font-weight:700}
/* quote */
.quote{background:var(--navy);color:#fff}
.quote .wrap{display:grid;gap:32px}
@media(min-width:900px){.quote .wrap{grid-template-columns:.8fr 1.2fr}}
form{background:#fff;color:var(--ink);border-radius:20px;padding:22px;display:grid;gap:14px;grid-template-columns:1fr 1fr}
form .full{grid-column:1/-1}
@media(max-width:560px){form{grid-template-columns:1fr}}
label{font-weight:700;font-size:15px;display:grid;gap:6px}
[hidden]{display:none!important}
input,select,textarea{font:inherit;font-size:16px;padding:12px;border:2px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);width:100%}
textarea{min-height:96px;resize:vertical}
.formnote{font-size:14px;color:var(--mute);margin:0}
.quote .side p{opacity:.9}
.quote .side ul{padding-left:20px;opacity:.9}
/* faq */
details{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 20px;margin-bottom:10px}
summary{font-weight:800;cursor:pointer}
details p{margin:10px 0 0;color:var(--mute)}
/* footer */
footer{background:#0c1924;color:#cfd6dc;padding:40px 0 30px;font-size:15px}
footer .wrap{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
footer h3{color:#fff;font-size:17px}
footer ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
footer .fine{grid-column:1/-1;border-top:1px solid #ffffff1a;padding-top:16px;color:#8d99a3}
/* sticky mobile bar */
.bar{position:fixed;left:0;right:0;bottom:0;z-index:30;display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#10202ef2;backdrop-filter:blur(8px)}
.bar .btn{min-height:52px;padding:0 10px;white-space:nowrap}
.bar .num{display:none}
.top .btn{min-height:42px;padding:0 14px;font-size:15px;white-space:nowrap}
@media(max-width:420px){.logo{font-size:16px}.logo svg{width:32px;height:32px}}
.bar .ghost{color:#fff}
@media(min-width:800px){.bar{display:none}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>
@@DRAFT@@
<header class="top">
  <div class="wrap">
    <a class="logo" href="#top" aria-label="@@NAME@@ home">
      <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#ffb000"/><path d="M9 41V22h27l9 9h10v10z" fill="#10202e"/><path d="M39 25l5 6h-5z" fill="#ffb000"/><circle cx="20" cy="43" r="6" fill="#10202e" stroke="#ffb000" stroke-width="3"/><circle cx="46" cy="43" r="6" fill="#10202e" stroke="#ffb000" stroke-width="3"/></svg>
      <span>@@NAME@@</span>
    </a>
    <nav aria-label="Main"><a href="#services">Services</a><a href="#how">How it works</a><a href="#about">About us</a><a href="#areas">Areas</a><a href="#faq">FAQ</a></nav>
    <a class="btn primary" href="#quote">Get a price</a>
  </div>
</header>

<main id="top">
<section class="hero">
  <div class="wrap">
    <div>
      <span class="kicker">Man &amp; van + carpenter · @@TOWN@@</span>
      <h1>@@H1@@</h1>
      <p class="lead">Removals, single-item deliveries and marketplace collections, and a family carpenter@@LEAD_YEARS@@ to build, fit or fix it when it arrives. One message, one fixed price.</p>
      <div class="ctas">
        <a class="btn primary" href="#quote">Get my fixed price</a>
        @@WA@@
      </div>
      <p class="note">Send a photo and your postcode. @@REPLY@@</p>
      <p class="note">@@INSTA_PROOF@@</p>
    </div>
    <svg class="vanart" viewBox="0 0 420 260" role="img" aria-label="Illustration of a white van">
      <ellipse cx="210" cy="232" rx="190" ry="14" fill="#00000040"/>
      <path d="M30 190V86q0-14 14-14h196q10 0 16 7l62 70q8 9 26 11l34 4q12 2 12 14v12q0 10-10 10H40q-10 0-10-10z" fill="#f4f6f8"/>
      <path d="M262 84l52 60h-52z" fill="#9fc4e0"/>
      <rect x="44" y="96" width="196" height="64" rx="8" fill="#e6eaee"/>
      <text x="142" y="136" text-anchor="middle" font-family="system-ui,Arial" font-weight="900" font-size="25" fill="#10202e">HANDY VAN</text>
      <rect x="44" y="164" width="356" height="10" fill="#ffb000"/>
      <circle cx="102" cy="200" r="30" fill="#10202e"/><circle cx="102" cy="200" r="13" fill="#9aa5ad"/>
      <circle cx="330" cy="200" r="30" fill="#10202e"/><circle cx="330" cy="200" r="13" fill="#9aa5ad"/>
      <rect x="380" y="176" width="22" height="10" rx="3" fill="#ffb000"/>
    </svg>
  </div>
</section>
<div class="trust"><ul>@@TRUST@@</ul></div>

<section class="band" id="services">
  <div class="wrap">
    <h2>What we do</h2>
    <p>Not sure if we do it? Ask. If it fits in a van or needs fixing with wood, we probably do.</p>
    <div class="grid">
@@SERVICES@@
    </div>
    <p class="prices-note">"From" prices are a guide. You always get a fixed price before we book, based on your photos, distance, stairs and how many people the job needs. A @@DEPOSIT@@ deposit secures your slot.</p>
  </div>
</section>

<section class="combo band">
  <div class="wrap">
    <div>
      <h2>Moving? We'll build it too.</h2>
      <p>Most firms drop your flat-pack in the hallway and leave. We deliver it, build it and put the shelves up, in one booking with one price.</p>
    </div>
    <a class="btn" href="#quote">Price a move + build</a>
  </div>
</section>

<section class="band" id="how">
  <div class="wrap">
    <h2>How it works</h2>
    <ol class="steps">
      <li><b>Send photos + postcode</b><span>Use the form or WhatsApp. Pickup and drop-off postcodes and your date.</span></li>
      <li><b>Get a fixed price</b><span>@@REPLY_STEP@@</span></li>
      <li><b>We turn up on time</b><span>Wrapped, strapped, delivered, and built or fixed if you need it.</span></li>
    </ol>
  </div>
</section>

<section class="band about" id="about">
  <div class="wrap">
    <div>
      <h2>The family behind the van</h2>
      <p>We're a family team. One of us handles the van: removals, deliveries and collections. The other is a carpenter who can fit, fix or build pretty much anything. Book one, get both.</p>
      <p>We treat your things like our own: blankets, straps and a tidy van on every job.</p>
      <p>@@INSTA_PROOF@@</p>
    </div>
    <div class="who">
      <h3>Meet the carpenter</h3>
      <p>@@DAD@@ has been a carpenter for @@YEARS@@ years. Doors, shelves, skirting, worktops, flat-pack and small repairs: if it's wood, he's on it.</p>
    </div>
  </div>
</section>

@@REVIEWS@@

<section class="band" id="areas">
  <div class="wrap">
    <h2>Areas we cover</h2>
    <p>Based in @@TOWN@@. Further afield? Ask, we often do longer runs.</p>
    <ul class="areas">@@AREAS@@</ul>
  </div>
</section>

<section class="band quote" id="quote">
  <div class="wrap">
    <div class="side">
      <h2>Get a fixed price</h2>
      <p>Fill this in and it opens WhatsApp with your details ready to send. Then attach a few photos of the items or the job.</p>
      <ul><li>Working hours: @@HOURS@@</li><li>Deposit: @@DEPOSIT@@ to secure the date</li></ul>
      <div class="ctas">@@CALL@@</div>
    </div>
    <form id="qf" novalidate>
      <label class="full">What do you need?
        <select name="service" required>
          <option value="">Choose a service</option>
          <option>Removal / house or flat move</option>
          <option>Single-item delivery</option>
          <option>Marketplace or shop collection</option>
          <option>Flat-pack assembly</option>
          <option>Carpentry / handyman job</option>
          <option>Move + build (van and carpenter)</option>
          @@TIPRUN_OPT@@
        </select>
      </label>
      <label>Your first name<input name="name" autocomplete="given-name" autocapitalize="words" required></label>
      <label id="lfrom">Postcode<input name="from" autocomplete="postal-code" autocapitalize="characters" placeholder="e.g. AB1 2CD"></label>
      <label id="lto" class="full" hidden>Drop-off postcode (optional)<input name="to" autocapitalize="characters" placeholder="e.g. AB3 4EF"></label>
      <label class="full">Tell us about the job (optional)<textarea name="details" rows="3" placeholder="e.g. 2-seater sofa, 2nd floor, no lift, next Saturday"></textarea></label>
      <button class="btn primary full" type="submit">Get my price on WhatsApp</button>
      <p class="formnote full" id="qmsg">Opens WhatsApp with this filled in: add photos and press send. Nothing is stored on this website.</p>
    </form>
  </div>
</section>

<section class="band" id="faq">
  <div class="wrap">
    <h2>Questions</h2>
    <details><summary>How do you price a job?</summary><p>From your photos, the postcodes, stairs or lifts and how long it takes. You get one fixed price before booking, so the clock never matters.</p></details>
    <details><summary>Do you bring two people?</summary><p>For removals and heavy items, yes, when the job needs it. Just say in your message and it's included in the price.</p></details>
    <details><summary>Can you collect something I bought online?</summary><p>Yes. Facebook Marketplace, eBay, Gumtree, IKEA and shops. Send the listing or photo and both postcodes.</p></details>
    <details><summary>Will you build the furniture as well?</summary><p>Yes. That's the point of a van and a carpenter in one family: we deliver it and build it, or fit it to the wall.</p></details>
    <details><summary>How do I secure a date?</summary><p>A @@DEPOSIT@@ deposit secures your slot, and the rest is paid on the day.</p></details>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <div><h3>@@NAME@@</h3><p>Man &amp; van, removals, collections, flat-pack assembly and carpentry in @@TOWN@@ and nearby.</p></div>
    <div><h3>Contact</h3><ul><li>@@CALL@@</li><li>@@WA@@</li>@@EMAIL@@@@INSTA@@</ul></div>
    <div><h3>Hours</h3><p>@@HOURS@@</p></div>
    <p class="fine">© @@NAME@@. Prices are a guide; your fixed quote is confirmed before booking.</p>
  </div>
</footer>

<div class="bar">@@CALL@@@@WA@@</div>

<script>
(function(){
  var WA = "@@WA_NUM@@", BIZ = @@BIZ_JS@@;
  var f = document.getElementById("qf"), msg = document.getElementById("qmsg");
  var lto = document.getElementById("lto"), lfrom = document.getElementById("lfrom");
  // Only ask for a second postcode when the job actually moves something (fewer fields = more enquiries).
  f.service.addEventListener("change", function(){
    var moving = /Removal|delivery|collection|Move \+|Tip/.test(f.service.value);
    lto.hidden = !moving;
    lfrom.firstChild.nodeValue = moving ? "Pickup postcode" : "Postcode";
  });
  f.addEventListener("submit", function(e){
    e.preventDefault();
    var d = new FormData(f), service = d.get("service"), name = (d.get("name")||"").trim();
    if(!service || !name){ msg.textContent = "Please choose a service and add your first name."; msg.style.color = "#b42318"; return; }
    if(!WA){ msg.textContent = "WhatsApp number not set up yet: this page is still a draft."; msg.style.color = "#b42318"; return; }
    // "(from your website)" lets Kiz log the source as Website in the HUB Jobs tracker.
    var lines = ["Hi " + BIZ + ", I'd like a quote please (from your website).", "Service: " + service, "Name: " + name];
    var to = lto.hidden ? "" : d.get("to");
    if(d.get("from")) lines.push((to ? "Pickup: " : "Postcode: ") + d.get("from").toUpperCase());
    if(to) lines.push("Drop-off: " + to.toUpperCase());
    if(d.get("details")) lines.push("Details: " + d.get("details"));
    lines.push("(I'll send photos next.)");
    window.location.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n"));
  });
})();
</script>
</body>
</html>
"""


def build_profile(d):
    name = d.get("businessName") or "Handy Van Services"
    town = d.get("town") or "[Town]"
    areas = ", ".join(d.get("areas") or []) or "[areas you cover]"
    dad = d.get("dadName") or "[Dad's name]"
    years = d.get("carpenterYears") or "[X]"
    review_link = d.get("googleReviewLink") or "[your Google review link]"
    phone = d.get("phoneDisplay") or "[business number]"
    deposit = d.get("deposit") or "[deposit]"
    return f"""# Google Business Profile — copy and paste

Generated by `scripts/build_hvs_site.py` from `details.json`. Re-run after filling in details.
Set up at business.google.com (Kiz does this: it's his account and his verification).

## Business name
{name}
(Use your real trading name only. Adding keywords to the name breaks Google's rules and can get the profile suspended.)

## Categories
Pick the closest matches Google offers in the dropdown, for example:
- Primary: **Moving company** (or "Removals company" / "Man with a van" if offered)
- Secondary: **Carpenter**, **Handyman**, **Furniture assembly service**, **Delivery service**

## Service area
Choose "I deliver goods and services to my customers" and hide the home address. Add: {areas}.

## Description (under 750 characters)
{name} is a family-run man and van and carpentry business covering {town} and nearby. One of us handles removals, single-item deliveries and Facebook Marketplace, eBay and IKEA collections, with furniture blanket-wrapped and strapped every time. The other is {dad}, a carpenter with {years} years' experience, who builds flat-pack and fits doors, shelves, skirting and worktops. Book a move and we can build it too, in one booking with one fixed price. Send a photo and your postcode on WhatsApp for a same-day quote.

## Services (add each with a short description)
- Removals: House and flat moves, wrapped and strapped, two people when needed.
- Single-item delivery: Sofas, wardrobes, appliances, placed where you want them.
- Marketplace & shop collections: We collect what won't fit in your car.
- Flat-pack assembly: Delivered and built in one booking.
- Carpentry & handyman: Doors, shelves, skirting, worktops and repairs.

## Q&A (post these yourself as the owner)
- **How do you price jobs?** From photos and postcodes. You get one fixed price before booking.
- **Can you collect from Facebook Marketplace?** Yes, and we can build it when it arrives.
- **Do you work weekends?** [answer with your hours]

## Photos to upload first (daylight, phone held upright)
1. The van, clean, with the logo. 2. You and your dad by the van. 3. A wrapped sofa or neat load.
4. Your dad's best before-and-after. 5. A built flat-pack wardrobe. Add new photos weekly: active profiles rank better.

## First 4 posts (one a week)
1. "Bought something on Marketplace that won't fit in the car? We collect and deliver across {town}, and we can build it too."
2. Before-and-after of a carpentry job, with the area and how long it took.
3. "Moving in January? Book early for weekend slots. Send a photo and postcode for a fixed price."
4. A thank-you to a customer (first name only, with their OK).

## Review request (send the same day as the job, to every customer)
Thanks again today! Would you mind leaving a quick Google review? Honest feedback really helps a small family business: {review_link}

(Google's rules: ask every customer the same way, never offer a discount for a review, never ask for 5 stars. Reply to every review, good or bad.)

# WhatsApp Business setup (free, 15 minutes, on the business SIM)
Install **WhatsApp Business** (not normal WhatsApp) on the phone with {phone}. Then in Settings → Business tools:

- **Business profile:** category "Moving company", description from the top of this file, hours, website, Instagram.
- **Greeting message** (new chats):
  > Hi, thanks for messaging {name}! Send a photo of the item or job, both postcodes and your date, and we'll come back with a fixed price.
- **Away message** (outside hours, or set it while you're on a job):
  > Thanks for your message! We're out on a job right now. Send photos + postcodes and we'll reply with a fixed price as soon as we're back.
- **Quick replies** (type / to use them):
  - `/price`: "Thanks! For a fixed price please send: a photo, pickup and drop-off postcodes, floors/stairs, and the date."
  - `/deposit`: "Great, that's booked in pencil. A {deposit} deposit secures the date, and the rest is paid on the day."
  - `/chase`: "Hi, just checking you got our price? Happy to hold the date for you if you'd like it."
  - `/review`: the review request above.
- **Labels:** New enquiry, Quoted, Booked, Done. They match the stages in the HUB Jobs tracker.

Log every enquiry in the HUB (type `job <name> <notes>` in the command bar). Messages from the website start with "(from your website)", so mark those as source **Website**.
"""


def build_share_image(d, path):
    """1200x630 preview card for WhatsApp / Instagram / Facebook link shares (they ignore SVG).
    Needs Pillow; skipped quietly if it is missing so the generator still runs anywhere."""
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        print("Pillow not installed: skipped share.png (pip install pillow)")
        return False
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), "#10202e")
    g = ImageDraw.Draw(img)

    def font(names, size):
        for n in names:
            for base in ("C:/Windows/Fonts/", "/usr/share/fonts/truetype/dejavu/", "/Library/Fonts/"):
                try:
                    return ImageFont.truetype(base + n, size)
                except OSError:
                    continue
        return ImageFont.load_default()

    bold = ["segoeuib.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf", "Arial Bold.ttf"]
    reg = ["segoeui.ttf", "arial.ttf", "DejaVuSans.ttf", "Arial.ttf"]
    name = d.get("businessName") or "Handy Van Services"
    town = d.get("town") or ""
    # amber stripe + van (same art as the page)
    g.rectangle([0, H - 22, W, H], fill="#ffb000")
    vx, vy = 700, 250
    g.rounded_rectangle([vx, vy, vx + 400, vy + 170], 22, fill="#f4f6f8")
    g.polygon([(vx + 290, vy), (vx + 400, vy + 110), (vx + 290, vy + 110)], fill="#9fc4e0")
    g.rectangle([vx, vy + 140, vx + 400, vy + 156], fill="#ffb000")
    g.text((vx + 140, vy + 70), "HANDY VAN", font=font(bold, 34), fill="#10202e", anchor="mm")
    for cx in (vx + 80, vx + 320):
        g.ellipse([cx - 40, vy + 140, cx + 40, vy + 220], fill="#0b1620")
        g.ellipse([cx - 17, vy + 163, cx + 17, vy + 197], fill="#9aa5ad")
    # text block
    g.text((70, 90), "Man & van + carpenter" + (f" · {town}" if town else ""), font=font(bold, 34), fill="#ffb000")
    g.text((70, 150), name, font=font(bold, 72), fill="#ffffff")
    y = 270
    for line in ("Removals · Deliveries", "Marketplace collections", "Flat-pack & carpentry"):
        g.text((70, y), line, font=font(reg, 40), fill="#d7dee5")
        y += 58
    if d.get("phoneDisplay"):
        g.rounded_rectangle([70, 480, 560, 560], 40, fill="#25d366")
        g.text((315, 520), "WhatsApp " + d["phoneDisplay"], font=font(bold, 34), fill="#0b1620", anchor="mm")
    img.save(path, optimize=True)
    return True


def build_seo_files(d):
    """robots.txt + sitemap.xml, only once the live address is known."""
    url = (d.get("siteUrl") or "").rstrip("/")
    if not url:
        return
    (OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {url}/sitemap.xml\n", encoding="utf-8", newline="\n")
    (OUT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
        f"<url><loc>{esc(url)}/</loc></url></urlset>\n", encoding="utf-8", newline="\n")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    if not DETAILS.exists():
        DETAILS.write_text(json.dumps(DEFAULT_DETAILS, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print("created", DETAILS.relative_to(ROOT))
    d = {**DEFAULT_DETAILS, **json.loads(DETAILS.read_text(encoding="utf-8"))}
    miss = missing(d)
    if "--check" in sys.argv:
        print("Missing:" if miss else "All required details are filled in.")
        for m in miss:
            print(" -", m)
        return
    (OUT / "index.html").write_text(build_html(d), encoding="utf-8", newline="\n")
    (OUT / "google-profile.md").write_text(build_profile(d), encoding="utf-8", newline="\n")
    print("wrote", (OUT / "index.html").relative_to(ROOT), "and google-profile.md")
    if build_share_image(d, OUT / "share.png"):
        print("wrote share.png (link preview for WhatsApp / Instagram / Facebook)")
    build_seo_files(d)
    print(f"{len(miss)} detail(s) missing -> page marked DRAFT" if miss else "complete: ready to publish")


if __name__ == "__main__":
    main()

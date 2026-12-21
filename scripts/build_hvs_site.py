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
    """Price board: van work on one side, workshop (carpentry) work on the other."""
    town = d.get("town") or "your area"
    van = [
        ("Removals", "House and flat moves, students, office bits. Blanket-wrapped and strapped, two people when you need them.", "removal", ""),
        ("Single-item delivery", "One sofa, a wardrobe, a washing machine. Placed where you want it, not left at the kerb.", "singleItem", ""),
        ("Marketplace and shop collections", "Facebook Marketplace, eBay, IKEA or Gumtree: we collect what won't fit in your car.", "collection", ""),
    ]
    if d.get("wasteCarrierLicence"):
        van.append(("Tip runs", "Old furniture and household rubbish taken away and disposed of properly. Licensed waste carrier.", "tipRun", ""))
    shop = [
        ("Flat-pack assembly", "Wardrobes, beds, desks, drawers. Delivered and built in one visit.", "flatpack", ""),
        ("Carpentry and handyman", f"Doors hung, shelves fitted, skirting, worktops, repairs around {town}{years_phrase(d)}.", "handymanHour", "an hour"),
    ]

    def rows(items):
        out = []
        for title, text, key, unit in items:
            v = get(d, "prices." + key)
            if blank(v):
                amt = '<span class="amt">Price on<br>request</span>'
            else:
                amt = f'<span class="amt">{"from" if not unit else ""}<strong>£{esc(v)}</strong>{esc(unit)}</span>'
            out.append(f"<li><div><b>{esc(title)}</b><small>{esc(text)}</small></div>{amt}</li>")
        return "".join(out)

    return (
        '<div class="board">'
        '<div class="col van"><h3>The van</h3><p class="sub">Removals, deliveries and collections</p>'
        f'<ul class="prices">{rows(van)}</ul></div>'
        '<div class="col shop"><h3>The workshop</h3><p class="sub">Building, fitting and fixing</p>'
        f'<ul class="prices">{rows(shop)}</ul></div>'
        "</div>"
    )


def trust(d):
    """Only things Kiz has confirmed (marketingskills: claims must be supportable)."""
    ins = d.get("insurance") or {}
    items = ["Family-run and local", "Fixed price before we book", "Wrapped and strapped, every time"]
    if (d.get("replyTime") or "").strip():
        items.insert(2, "Replies " + esc(d["replyTime"].strip()))
    if ins.get("goodsInTransit") and ins.get("publicLiability"):
        items.append("Fully insured")
    elif ins.get("goodsInTransit"):
        items.append("Goods-in-transit insured")
    elif ins.get("publicLiability"):
        items.append("Public liability insured")
    if d.get("wasteCarrierLicence"):
        items.append("Licensed waste carrier")
    return "".join(f"<li>{x}</li>" for x in items)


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
    call_btn = f'<a class="btn ghost" href="tel:{esc(tel)}">Call<span class="num">&nbsp;{esc(phone)}</span></a>' if tel else f'<span class="btn ghost disabled">Call {todo("phone")}</span>'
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
<meta name="theme-color" content="#22395A">
@@CANONICAL@@
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2322395A'/%3E%3Crect x='8' y='40' width='48' height='8' fill='%23F5C400'/%3E%3Cpath d='M10 38V20h28l10 9h6v9z' fill='%23F6F7F5'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap" rel="stylesheet">
<script type="application/ld+json">@@JSONLD@@</script>
<style>
:root{
  --paint:#F6F7F5;      /* van paintwork */
  --ink:#1F2429;        /* graphite */
  --mute:#5A626A;
  --line:#D8DCDF;
  --blanket:#22395A;    /* removal blanket blue */
  --blanket-2:#2D4B75;
  --tape:#F5C400;       /* tape measure */
  --ply:#D9BB8C;        /* birch ply */
  --ply-deep:#7A5A2E;
  --wa:#25D366;
  --wide:"Archivo",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:var(--paint);color:var(--ink);font:400 17px/1.55 var(--wide);font-stretch:100%;-webkit-font-smoothing:antialiased}
img,svg{display:block;max-width:100%}
a{color:inherit}
:focus-visible{outline:3px solid var(--tape);outline-offset:3px;border-radius:6px}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
h1,h2,h3{font-family:var(--wide);font-stretch:125%;font-weight:800;line-height:1.04;letter-spacing:-.01em;margin:0}
h1{font-size:clamp(36px,6.2vw,68px)}
h2{font-size:clamp(28px,3.6vw,42px)}
h3{font-size:20px;font-stretch:112%}
p{margin:0}
mark.todo{background:#FFE58A;color:#5c4200;padding:0 .2em;border-radius:4px;font-stretch:100%}
.draft{background:#FFF4C2;border-bottom:2px solid #E8C000;padding:12px 20px;font-size:14px;line-height:1.5}
.draft ul{margin:6px 0 0;padding-left:18px;columns:2 220px}
.draft code{background:#fff6;padding:0 4px;border-radius:4px}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 20px;border-radius:999px;border:0;font:700 16px/1 var(--wide);font-stretch:108%;text-decoration:none;cursor:pointer;white-space:nowrap;transition:transform .15s ease,background-color .15s ease}
.btn:active{transform:scale(.97)}
.btn.primary{background:var(--ink);color:#fff}
.btn.primary:hover{background:#000}
.btn.wa{background:var(--wa);color:#08351c}
.btn.ghost{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line)}
.btn.disabled{opacity:.6;pointer-events:none}

/* header */
header.top{position:sticky;top:0;z-index:20;background:rgba(246,247,245,.86);backdrop-filter:saturate(180%) blur(14px);-webkit-backdrop-filter:saturate(180%) blur(14px);border-bottom:1px solid rgba(31,36,41,.07)}
header.top .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;gap:12px}
.mark{display:flex;flex-direction:column;text-decoration:none;line-height:1}
.mark b{font-stretch:125%;font-weight:900;font-size:19px;letter-spacing:.01em}
.mark span{font-size:12px;color:var(--mute);margin-top:3px;font-stretch:100%}
header.top .btn{min-height:40px;padding:0 16px;font-size:15px}
@media(max-width:560px){header.top .num{display:none}}

/* hero */
.hero{padding:44px 0 56px}
.hero .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:start}
.hero .lead{margin-top:18px;font-size:19px;color:#3a4148;max-width:34em}
.proof{list-style:none;margin:22px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px 18px;font-size:15px;color:#3a4148}
.proof li{display:flex;align-items:center;gap:7px}
.proof li::before{content:"";width:16px;height:16px;flex:none;border-radius:50%;background:var(--blanket) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.2l2.2 2.2 4.8-4.8' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat}
.hero .insta-line{margin-top:18px;font-size:15px}
a.insta{font-weight:700;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;text-decoration-color:var(--tape)}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr;gap:28px}.hero{padding-top:28px}}

/* the job ticket: the one bold thing on the page */
.ticket{position:relative;background:#fff;border-radius:18px;padding:0 0 22px;box-shadow:0 1px 0 var(--line),0 30px 60px -30px rgba(34,57,90,.55),0 0 0 1px rgba(31,36,41,.05);overflow:hidden;scroll-margin-top:84px}
.tape{height:30px;background:
  repeating-linear-gradient(90deg,var(--ink) 0 1.5px,transparent 1.5px 9px) left bottom/100% 7px no-repeat,
  repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 45px) left bottom/100% 15px no-repeat,
  var(--tape);transform-origin:left center;animation:pull 1s cubic-bezier(.2,.8,.2,1) .15s both}
@keyframes pull{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.ticket-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:18px 22px 4px}
.ticket-head h2{font-size:24px}
.ticket-head span{font-size:13px;color:var(--mute)}
.ticket p.hint{padding:0 22px 14px;font-size:15px;color:var(--mute)}
form{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:0 22px}
form .full{grid-column:1/-1}
@media(max-width:480px){form{grid-template-columns:1fr}}
label{display:grid;gap:6px;font-weight:600;font-size:14px}
[hidden]{display:none!important}
input,select,textarea{font:inherit;font-size:16px;width:100%;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--paint);color:var(--ink)}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--blanket);background:#fff;box-shadow:0 0 0 4px rgba(45,75,117,.15)}
textarea{min-height:88px;resize:vertical}
form .btn{width:100%;min-height:54px;font-size:17px}
.formnote{font-size:13px;color:var(--mute)}

/* sections */
section.band{padding:72px 0}
section.band > .wrap > p.intro{margin-top:12px;color:#3a4148;max-width:40em}

/* price board */
.board{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:32px}
.col{border-radius:20px;padding:26px 24px 10px}
.col.van{background:#fff;box-shadow:0 0 0 1px var(--line)}
.col.shop{background:var(--ply);color:#2b1f0d}
.col .sub{font-size:15px;margin-top:6px;opacity:.8}
.prices{list-style:none;margin:18px 0 0;padding:0}
.prices li{display:grid;grid-template-columns:1fr auto;gap:18px;padding:16px 0;border-top:1px solid rgba(31,36,41,.12)}
.prices b{display:block;font-stretch:110%;font-size:17px}
.prices small{display:block;font-size:14.5px;line-height:1.45;margin-top:3px;opacity:.82}
.amt{text-align:right;font-size:14px;white-space:nowrap;padding-top:2px}
.amt strong{display:block;font-stretch:118%;font-size:22px;line-height:1.05}
.prices-note{margin-top:18px;font-size:15px;color:var(--mute);max-width:46em}
@media(max-width:820px){.board{grid-template-columns:1fr}}

/* move + build */
.combo{background:var(--blanket);color:#fff;background-image:linear-gradient(45deg,rgba(255,255,255,.035) 25%,transparent 25% 75%,rgba(255,255,255,.035) 75%),linear-gradient(45deg,rgba(255,255,255,.035) 25%,transparent 25% 75%,rgba(255,255,255,.035) 75%);background-size:28px 28px;background-position:0 0,14px 14px}
.combo .wrap{display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap}
.combo p{margin-top:10px;max-width:36em;color:#d9e2ee}
.combo .btn{background:var(--tape);color:var(--ink)}

/* steps */
.steps{list-style:none;counter-reset:s;margin:30px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.steps li{counter-increment:s;padding-top:18px;border-top:3px solid var(--ink)}
.steps li::before{content:counter(s);display:block;font-stretch:125%;font-weight:900;font-size:34px;line-height:1;margin-bottom:10px;color:var(--blanket)}
.steps b{display:block;font-size:18px;font-stretch:110%}
.steps span{display:block;margin-top:6px;color:#3a4148}
@media(max-width:760px){.steps{grid-template-columns:1fr}}

/* family */
.about .wrap{display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:start}
.about p+p{margin-top:12px}
.about .who{background:#fff;border-radius:20px;padding:24px;box-shadow:0 0 0 1px var(--line);border-left:6px solid var(--ply)}
.about .who h3{margin-bottom:8px}
@media(max-width:820px){.about .wrap{grid-template-columns:1fr}}

/* reviews (only when real ones exist) */
.reviews{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin-top:26px}
.review{margin:0;background:#fff;border-radius:18px;padding:22px;box-shadow:0 0 0 1px var(--line)}
.review blockquote{margin:0;font-size:17px}
.review figcaption{margin-top:12px;font-size:14px;color:var(--mute)}
.center{text-align:center;margin-top:20px}

/* areas */
.areas{list-style:none;margin:22px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:10px}
.areas li{background:#fff;border-radius:999px;padding:8px 16px;box-shadow:0 0 0 1px var(--line);font-weight:600;font-size:15px}

/* faq */
.faq details{border-top:1px solid var(--line);padding:6px 0}
.faq details:last-child{border-bottom:1px solid var(--line)}
.faq summary{cursor:pointer;list-style:none;padding:14px 32px 14px 0;font-weight:700;font-stretch:108%;position:relative}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"";position:absolute;right:6px;top:50%;width:10px;height:10px;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:translateY(-70%) rotate(45deg);transition:transform .2s ease}
.faq details[open] summary::after{transform:translateY(-30%) rotate(225deg)}
.faq details p{padding:0 0 16px;color:#3a4148;max-width:44em}
.faq .wrap{max-width:820px}

/* footer */
footer{background:var(--ink);color:#d6dade;padding:48px 0 120px;font-size:15px}
footer .wrap{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:28px}
footer h3{color:#fff;font-size:17px;margin-bottom:10px}
footer ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
footer .btn.ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px #ffffff40}
footer .fine{grid-column:1/-1;font-size:13px;color:#9aa2aa;margin-top:8px}
@media(max-width:760px){footer .wrap{grid-template-columns:1fr}}

/* sticky phone bar */
.bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:30;display:none;gap:10px;padding:8px;border-radius:999px;background:rgba(255,255,255,.82);backdrop-filter:saturate(180%) blur(16px);-webkit-backdrop-filter:saturate(180%) blur(16px);box-shadow:0 10px 30px -10px rgba(31,36,41,.35),0 0 0 1px rgba(31,36,41,.06)}
.bar .btn{flex:1}
.bar .num{display:none}
@media(max-width:760px){.bar{display:flex}}

@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
@@DRAFT@@
<header class="top">
  <div class="wrap">
    <a class="mark" href="#top" aria-label="@@NAME@@ home"><b>HANDY VAN</b><span>services</span></a>
    @@CALL@@
  </div>
</header>

<main id="top">
<section class="hero">
  <div class="wrap">
    <div>
      <h1>@@H1@@</h1>
      <p class="lead">Removals, single-item deliveries and marketplace collections, and a family carpenter@@LEAD_YEARS@@ to build, fit or fix it when it arrives. One message, one fixed price.</p>
      <ul class="proof">@@TRUST@@</ul>
      <p class="insta-line">@@INSTA_PROOF@@</p>
    </div>

    <div class="ticket" id="quote">
      <div class="tape" aria-hidden="true"></div>
      <div class="ticket-head"><h2>Get a fixed price</h2><span>Replies on WhatsApp</span></div>
      <p class="hint">Fill this in and WhatsApp opens with it written for you. Add a photo and send. @@REPLY@@</p>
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
        <label class="full">About the job (optional)<textarea name="details" rows="3" placeholder="e.g. 2-seater sofa, 2nd floor, no lift, next Saturday"></textarea></label>
        <button class="btn wa full" type="submit">Get my price on WhatsApp</button>
        <p class="formnote full" id="qmsg">Nothing is stored on this website. You see the message before it's sent.</p>
      </form>
    </div>
  </div>
</section>

<section class="band" id="services">
  <div class="wrap">
    <h2>What we do, and what it costs</h2>
    <p class="intro">Two trades, one family. If it fits in a van or needs fixing with wood, ask.</p>
    @@SERVICES@@
    <p class="prices-note">"From" prices are a guide. You always get a fixed price before we book, based on your photos, distance, stairs and how many people the job needs. A @@DEPOSIT@@ deposit secures your slot.</p>
  </div>
</section>

<section class="band combo">
  <div class="wrap">
    <div>
      <h2>Moving? We'll build it too.</h2>
      <p>No need to book a van and a handyman separately. We deliver it, build it and put the shelves up, in one booking with one price.</p>
    </div>
    <a class="btn" href="#quote" data-service="Move + build (van and carpenter)">Price a move and build</a>
  </div>
</section>

<section class="band" id="how">
  <div class="wrap">
    <h2>How booking works</h2>
    <ol class="steps">
      <li><b>Send a photo and postcode</b><span>Use the form above or WhatsApp. Tell us pickup, drop-off and your date.</span></li>
      <li><b>Get a fixed price</b><span>@@REPLY_STEP@@</span></li>
      <li><b>We turn up and do it</b><span>Wrapped, strapped and delivered, then built or fixed if you need it.</span></li>
    </ol>
  </div>
</section>

<section class="band about" id="about">
  <div class="wrap">
    <div>
      <h2>The family behind the van</h2>
      <p style="margin-top:14px">One of us drives the van: removals, deliveries and collections. The other is a carpenter who can fit, fix or build pretty much anything in wood. Book one and you can have both.</p>
      <p>Blankets, straps and a tidy van on every job. Your things are treated like ours.</p>
      <p>@@INSTA_PROOF@@</p>
    </div>
    <div class="who">
      <h3>Meet the carpenter</h3>
      <p>@@DAD@@ has been a carpenter for @@YEARS@@ years. Doors, shelves, skirting, worktops, flat-pack and repairs: if it's wood, he's on it.</p>
    </div>
  </div>
</section>

@@REVIEWS@@

<section class="band" id="areas" style="padding-top:24px">
  <div class="wrap">
    <h2>Where we work</h2>
    <p class="intro">Based in @@TOWN@@. Further afield? Ask: we often do longer runs.</p>
    <ul class="areas">@@AREAS@@</ul>
  </div>
</section>

<section class="band faq" id="faq" style="padding-top:24px">
  <div class="wrap">
    <h2>Questions</h2>
    <div style="margin-top:22px">
    <details><summary>How do you price a job?</summary><p>From your photos, the postcodes, stairs or lifts and how long it takes. You get one fixed price before booking, so the clock never matters.</p></details>
    <details><summary>Do you bring two people?</summary><p>For removals and heavy items, yes, when the job needs it. Say so in your message and it's included in the price.</p></details>
    <details><summary>Can you collect something I bought online?</summary><p>Yes: Facebook Marketplace, eBay, Gumtree, IKEA and shops. Send the listing or a photo and both postcodes.</p></details>
    <details><summary>Will you build the furniture as well?</summary><p>Yes. That's the point of a van and a carpenter in one family: we deliver it and build it, or fit it to the wall.</p></details>
    <details><summary>How do I secure a date?</summary><p>A @@DEPOSIT@@ deposit secures your slot, and the rest is paid on the day.</p></details>
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <div><h3>@@NAME@@</h3><p>Man and van, removals, collections, flat-pack assembly and carpentry in @@TOWN@@ and nearby.</p></div>
    <div><h3>Contact</h3><ul><li>@@CALL@@</li><li>@@WA@@</li>@@EMAIL@@@@INSTA@@</ul></div>
    <div><h3>Hours</h3><p>@@HOURS@@</p></div>
    <p class="fine">© @@NAME@@. Prices are a guide; your fixed price is confirmed before booking.</p>
  </div>
</footer>

<div class="bar">@@CALL@@@@WA@@</div>

<script>
(function(){
  var WA = "@@WA_NUM@@", BIZ = @@BIZ_JS@@;
  var f = document.getElementById("qf"), msg = document.getElementById("qmsg");
  var lto = document.getElementById("lto"), lfrom = document.getElementById("lfrom");
  function sync(){
    // Only ask for a second postcode when the job moves something (fewer fields = more enquiries).
    var moving = /Removal|delivery|collection|Move \+|Tip/.test(f.service.value);
    lto.hidden = !moving;
    lfrom.firstChild.nodeValue = moving ? "Pickup postcode" : "Postcode";
  }
  f.service.addEventListener("change", sync);
  // "Price a move and build" pre-fills the ticket.
  Array.prototype.forEach.call(document.querySelectorAll("[data-service]"), function(a){
    a.addEventListener("click", function(){
      f.service.value = a.getAttribute("data-service"); sync();
      setTimeout(function(){ f.name.focus({preventScroll:true}); }, 450);
    });
  });
  f.addEventListener("submit", function(e){
    e.preventDefault();
    var d = new FormData(f), service = d.get("service"), name = (d.get("name")||"").trim();
    if(!service || !name){ msg.textContent = "Choose a service and add your first name, then try again."; msg.style.color = "#b42318"; return; }
    if(!WA){ msg.textContent = "The WhatsApp number isn't set up yet: this page is still a draft."; msg.style.color = "#b42318"; return; }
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
    img = Image.new("RGB", (W, H), "#22395A")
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
    g.rectangle([0, H - 22, W, H], fill="#F5C400")
    vx, vy = 700, 250
    g.rounded_rectangle([vx, vy, vx + 400, vy + 170], 22, fill="#f4f6f8")
    g.polygon([(vx + 290, vy), (vx + 400, vy + 110), (vx + 290, vy + 110)], fill="#9fc4e0")
    g.rectangle([vx, vy + 140, vx + 400, vy + 156], fill="#F5C400")
    g.text((vx + 140, vy + 70), "HANDY VAN", font=font(bold, 34), fill="#22395A", anchor="mm")
    for cx in (vx + 80, vx + 320):
        g.ellipse([cx - 40, vy + 140, cx + 40, vy + 220], fill="#0b1620")
        g.ellipse([cx - 17, vy + 163, cx + 17, vy + 197], fill="#9aa5ad")
    # text block
    g.text((70, 90), "Man & van + carpenter" + (f" · {town}" if town else ""), font=font(bold, 34), fill="#F5C400")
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

# TradeOS - white-label CRM demo for UK trades

A self-contained demo CRM you can re-brand for any UK trade prospect in seconds and screen-record or hand over on a phone.

```bash
cd tradeos
npm install
npm run dev        # http://localhost:5174  (also http://<PC-IP>:5174 on your phone, same Wi-Fi)
npm run build      # typecheck + production build
```

## Five modules
1. **New Leads** - incoming enquiries (Instagram DM, Website Form, Google, Referral) with value, urgency, **Send Quote** and **Move Stage**.
2. **Quotes Sent** - tracked quotes with deposit %, status, **Approve & Convert to Job** and **Trigger Follow-Up**.
3. **Active Jobs** - live job board: crew, dates, progress bar, materials checklist, **Mark Complete & Invoice**.
4. **Invoices Paid** - paid this month / outstanding / overdue, **Mark Paid** and **Send Reminder**.
5. **Auto Follow-Ups** - SMS / WhatsApp / Email automations with toggles, editable message previews and a live activity log.

## White-label live customiser
Top bar -> **Brand**: type any Company Name, Owner Name, pick the Trade Type and an Accent (Neon Pink / Tactical Green / Stealth Ice / Construction Amber).
The whole app re-brands live (name, greeting, icon, accent, message templates, and - optionally - trade-specific demo data).
Everything persists in localStorage; **Export JSON** downloads the current brand + data, **Reset Demo** restores the defaults.
No personal data of the author lives in this folder: all names, postcodes and amounts are fictional.

## Files
- src/data/seed.ts - trade job pools and the demo dataset builder (edit this to change demo content)
- src/state/Store.tsx - all state + actions (persisted)
- src/views/* - the five modules; src/components/* - shell, customiser, UI kit
- Generated once by scripts/scaffold_tradeos.py (repo root). After the first run, edit files directly.

# Using the hub on your iPhone

Three ways, from easiest to most useful.

## 1. At home (same Wi-Fi): works now
1. On the PC: `cd app` then `npm run dev:phone`.
2. Vite prints a `Network:` address, e.g. `http://192.168.1.23:5173`. Open it in Safari on the iPhone.
3. Safari → Share → **Add to Home Screen** for an app icon.
4. If it doesn't load: allow Node.js through Windows Firewall on **Private** networks only.

`npm run dev` (without `:phone`) stays on this PC only. Use that when you're on someone else's Wi-Fi.

## 2. Away from home: a private Vercel link
The hub holds personal notes, income and plans, so it must **never** be on a public link.

1. Vercel CLI is installed and signed in as your account (done 21 Dec 2026).
2. Ask Claude: *"deploy my hub to a private Vercel preview"*. Claude runs `vercel deploy` from `app/` (a preview, not production).
3. In the Vercel dashboard → the project → **Settings → Deployment Protection**, keep **Vercel Authentication** on. Only people signed in to your Vercel account can open it.
4. Open the preview link on the iPhone, sign in to Vercel once, then Add to Home Screen.

Note: data you enter is saved in the browser it was entered in. The iPhone and the PC keep separate copies. Use **Export** on one and copy the file over if you need both in sync. Syncing them properly would need a database (Supabase), which is a later step.

## 3. Selling it: the template build
`npm run build:template` builds a clean copy into `app/dist/template` with generic demo data. None of your tasks, notes, approvals, AI usage, name or businesses are in it (checked by searching the built files). Settings for both versions live in `app/src/config/templateConfig.ts`.

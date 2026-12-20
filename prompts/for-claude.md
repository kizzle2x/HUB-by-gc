# Prompts for Claude (from Grok Bot)

## 1. Open Kiz's HUB Dashboard (Run This When Asked to "Open My Hub")
When Kiz says **"open my hub"** or tells you to run this file, execute these steps on his Windows PC without asking unnecessary questions:

1. Ensure you are in the `HUB-by-gc` repository on the latest `main` branch:
   ```bash
   git pull origin main
   ```
   (If the repo isn't cloned yet, clone `https://github.com/kizzle2x/HUB-by-gc.git` and `cd HUB-by-gc`.)
2. Enter `app/` and install dependencies if `node_modules` is missing or `package.json` changed:
   ```bash
   cd app && npm install
   ```
3. Start the Vite dev server in the background (port 5173):
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` automatically in Kiz's default Windows browser:
   ```cmd
   start http://localhost:5173
   ```
5. Confirm to Kiz that the HUB is running at `http://localhost:5173` and remind him he can also ask you to sync his real Claude usage into `memory/usage.json` anytime.

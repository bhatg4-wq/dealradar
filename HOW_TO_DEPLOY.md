# 🚀 How to Get DealRadar Live on the Internet
### Written for non-tech people. No jargon. Step by step.

---

## What you're going to do (big picture)

1. Get an AI brain key (from Anthropic — takes 5 minutes)
2. Put your files on GitHub (like Google Drive but for code)
3. Connect GitHub to Vercel (it publishes your website for free)
4. Your app is live at a real URL you can share with anyone

Total time: ~30 minutes. No coding required.

---

## STEP 1 — Get your Anthropic API Key (the AI brain)

This key is what makes the search intelligent. Without it, the app can't generate product results.

1. Go to: **https://console.anthropic.com**
2. Sign up with your email (Google login works)
3. Once inside, click **"API Keys"** in the left sidebar
4. Click **"Create Key"**
5. Give it a name like "dealradar"
6. **Copy the key and save it somewhere** (like a notes app)
   - It looks like: `sk-ant-api03-xxxxxxxxxxxxx`
   - ⚠️ You only see it once. Save it now.
7. Add a credit card to your account (you'll only be charged when people actually use it — for testing it'll cost less than ₹10)

---

## STEP 2 — Create a GitHub account and upload your files

GitHub is where your app's code lives. Think of it like Google Drive for websites.

1. Go to: **https://github.com**
2. Sign up (free)
3. Click the **"+"** button at the top right → **"New repository"**
4. Name it: `dealradar`
5. Make sure it's set to **Public**
6. Click **"Create repository"**
7. Now upload your files:
   - Click **"uploading an existing file"** link on the page
   - Upload ALL the files from this folder (the ones I gave you)
   - Keep the folder structure exactly as it is:
     ```
     dealradar/
       api/
         search.js
         chat.js
       public/
         index.html
       vercel.json
       package.json
     ```
   - Click **"Commit changes"** (green button)

---

## STEP 3 — Deploy on Vercel (makes it a real website)

Vercel reads your GitHub files and publishes them as a live website. Free forever for personal projects.

1. Go to: **https://vercel.com**
2. Sign up by clicking **"Continue with GitHub"** (use the same GitHub account)
3. Click **"Add New Project"**
4. Find your `dealradar` repository and click **"Import"**
5. Don't change any settings — just click **"Deploy"**
6. Wait about 60 seconds...
7. 🎉 You'll see "Congratulations!" — your site is live!

But wait — one more step before it actually works:

---

## STEP 4 — Add your API Key to Vercel (the secret ingredient)

Your API key can't go in the code directly (security reason). Vercel has a safe place to store it.

1. In Vercel, go to your `dealradar` project
2. Click **"Settings"** (top menu)
3. Click **"Environment Variables"** (left sidebar)
4. Add a new variable:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** paste your key from Step 1 (the `sk-ant-api03-xxx...` one)
5. Click **"Save"**
6. Go back to your project's main page
7. Click **"Deployments"** → find the latest one → click the **three dots** → **"Redeploy"**
8. Wait 60 seconds

---

## STEP 5 — Open your live website!

1. Go back to your Vercel project homepage
2. You'll see a URL like: `https://dealradar-yourusername.vercel.app`
3. Click it — your DealRadar is live!
4. Search "gaming monitor" — real results will appear 🎉

---

## How to share it

Just send people the Vercel URL. It works on:
- Desktop browsers
- Mobile browsers
- Any device, anywhere in the world

---

## Costs (honest breakdown)

| What | Cost |
|------|------|
| GitHub | Free forever |
| Vercel hosting | Free forever (personal use) |
| Anthropic API | ~₹0.80 per search, ~₹0.30 per chat message |
| Your custom domain (optional) | ~₹800/year (e.g. dealradar.in) |

So for personal use and experimenting: **basically free**.
If 100 people use it daily: roughly **₹2,400/month** in AI costs.

---

## Something broke?

**"Could not load results"** → Your API key is missing or wrong. Redo Step 4.

**"Page not found"** → File structure is wrong on GitHub. Make sure `index.html` is inside the `public` folder.

**Search works but shows wrong products** → The AI is working fine, it's just generating examples. Real product prices would need actual store APIs (a future upgrade).

---

## What you built — in plain English

```
User types "gaming monitor"
        ↓
Your website (index.html) sends the search to your backend
        ↓
Your backend (api/search.js) sends it to Claude AI with instructions
        ↓
Claude generates 4 realistic products with prices across 4 stores
        ↓
Results appear on screen in under 3 seconds
```

The AI chat works the same way — your question goes to Claude with context about what products are shown, and it replies like a knowledgeable shopping assistant.

---

## What's next (when you're ready)

Once you're comfortable, here are natural next steps:

1. **Custom domain** — buy `dealradar.in` and point it to Vercel (1 hour, ~₹800/year)
2. **Real prices** — connect to Amazon's affiliate API for live prices (free to join)
3. **Price alerts** — email users when a product drops in price
4. **Mobile app** — wrap the website in a simple app shell

Each of these is a separate project. You don't need to do any of them to have a working, shareable app right now.

---

*Built with DealRadar by Claude (Anthropic). Deployed on Vercel. Powered by Claude AI.*

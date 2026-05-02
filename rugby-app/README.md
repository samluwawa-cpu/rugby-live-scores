# 🏉 RugbyLive — Production Rugby Score App

Real-time rugby scores, fixtures, standings, and stats for **URC**, **Top 14**, and **International Rugby**.

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and powered by **API-Sports**.

---

## 📁 Project Structure

```
rugby-live-scores/
├── src/
│   ├── app/
│   │   ├── api/rugby/          # API routes (live, fixtures, standings, teams, search, match)
│   │   ├── match/[id]/         # Match detail page
│   │   ├── standings/          # League tables (URC + Top 14)
│   │   ├── teams/              # Teams listing + detail
│   │   ├── fixtures/           # Fixtures & results
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── layout/             # Navigation, Footer
│   │   └── ui/                 # MatchCard, SearchModal
│   ├── hooks/                  # useFavorites
│   ├── lib/                    # api.ts, utils.ts
│   └── types/                  # rugby.ts TypeScript types
├── public/
├── .env.example
├── .gitignore
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🔑 Step 1: Get Your Free API Key

1. Go to **https://api-sports.io**
2. Click **"Sign Up"** (free plan available)
3. After registration, go to **Dashboard → API Keys**
4. Copy your API key

The free plan includes **100 requests/day** — enough for development and light usage.

---

## 💻 Step 2: Local Development Setup

### Prerequisites
- **Node.js 18+** — Download from https://nodejs.org
- **Git** — Download from https://git-scm.com

### Install & Run

```bash
# 1. Navigate to project folder
cd rugby-live-scores

# 2. Install dependencies
npm install

# 3. Create your .env.local file
cp .env.example .env.local

# 4. Open .env.local and add your API key:
#    RUGBY_API_KEY=your_actual_key_here

# 5. Start development server
npm run dev

# 6. Open browser at http://localhost:3000
```

---

## 🐙 Step 3: Create a GitHub Repository

### A. Create the Repository on GitHub.com

1. Go to **https://github.com** and sign in (create account if needed)
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the form:
   - **Repository name**: `rugby-live-scores`
   - **Description**: `Real-time rugby scores app - URC, Top 14, International`
   - **Visibility**: Choose Public or Private
   - ⚠️ **DO NOT** check "Add a README file" (we already have one)
   - ⚠️ **DO NOT** check "Add .gitignore" (we already have one)
5. Click **"Create repository"**
6. **Copy the repository URL** — it will look like:
   `https://github.com/YOUR_USERNAME/rugby-live-scores.git`

---

### B. Push Your Code to GitHub

Open your terminal/command prompt in the project folder and run these commands **one at a time**:

```bash
# Step 1: Initialize Git (if not already done)
git init

# Step 2: Add all files
git add .

# Step 3: Create first commit
git commit -m "Initial commit: RugbyLive app"

# Step 4: Set main branch
git branch -M main

# Step 5: Connect to your GitHub repo (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/rugby-live-scores.git

# Step 6: Push code to GitHub
git push -u origin main
```

✅ Refresh your GitHub repository page — you should see all your files there!

---

## 🚀 Step 4: Deploy to Vercel

### A. Connect GitHub to Vercel

1. Go to **https://vercel.com** and sign in (use "Continue with GitHub")
2. Click **"Add New Project"**
3. Find your `rugby-live-scores` repository in the list
4. Click **"Import"**

---

### B. Configure Build Settings

Vercel usually auto-detects Next.js. Confirm these settings:

| Setting | Value |
|---------|-------|
| Framework Preset | **Next.js** |
| Root Directory | `.` (leave empty) |
| Build Command | `npm run build` |
| Output Directory | `.next` (auto-detected) |
| Install Command | `npm install` |

---

### C. Add Environment Variables ⚠️ CRITICAL

Before deploying, you MUST add your API key:

1. In the Vercel project setup, find **"Environment Variables"** section
2. Add the following variables:

| Name | Value |
|------|-------|
| `RUGBY_API_KEY` | `your_api_sports_key_here` |
| `RUGBY_API_BASE` | `https://v1.rugby.api-sports.io` |
| `NEXT_PUBLIC_APP_URL` | `https://your-app.vercel.app` (set after first deploy) |

3. Click **"Deploy"**

---

### D. After Deployment

1. Wait 2-3 minutes for build to complete
2. Click **"Visit"** to see your live app
3. Copy your Vercel URL (e.g. `https://rugby-live-scores.vercel.app`)
4. Go back to **Settings → Environment Variables**
5. Update `NEXT_PUBLIC_APP_URL` with your actual Vercel URL
6. Click **"Redeploy"** from the Deployments tab

---

## 🔄 Updating Your App

Every time you push code to GitHub, Vercel automatically rebuilds and deploys:

```bash
# Make your changes, then:
git add .
git commit -m "Your description of changes"
git push
```

Vercel will automatically detect the push and redeploy within 1-2 minutes.

---

## 🛠️ Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `RUGBY_API_KEY` | ✅ Yes | Your api-sports.io API key |
| `RUGBY_API_BASE` | ✅ Yes | `https://v1.rugby.api-sports.io` |
| `NEXT_PUBLIC_APP_URL` | Optional | Your app's public URL |
| `CACHE_DURATION_LIVE` | Optional | Live cache seconds (default: 60) |
| `CACHE_DURATION_FIXTURES` | Optional | Fixture cache seconds (default: 300) |

---

## 📊 Supported Competitions

| Competition | League ID | Coverage |
|-------------|-----------|----------|
| United Rugby Championship (URC) | 48 | Live, Fixtures, Standings |
| Top 14 (France) | 20 | Live, Fixtures, Standings |
| Six Nations | 31 | Fixtures, Results |
| Rugby Championship | 25 | Fixtures, Results |
| Autumn Nations Series | 32 | Fixtures, Results |
| Rugby World Cup | 1 | Fixtures, Results |

---

## ⚡ Performance

- Server-side rendering for fast initial load
- Incremental Static Regeneration (ISR) for standings/teams
- In-memory caching with configurable TTL per data type
- Automatic revalidation on deploy

---

## 🐛 Troubleshooting

**Build fails on Vercel?**
- Check that `RUGBY_API_KEY` is set in Vercel environment variables
- Ensure Node.js version is 18+ in Vercel settings

**No data showing?**
- Verify your API key at https://dashboard.api-sports.io
- Check you haven't exceeded the daily rate limit (100/day on free plan)
- Check browser network tab for API errors

**Images not loading?**
- Team logos come from `media.api-sports.io` — already configured in `next.config.js`

---

## 📝 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS Variables
- **Data**: api-sports.io Rugby API
- **Deployment**: Vercel
- **Icons**: Lucide React
- **Fonts**: Barlow Condensed + Inter (Google Fonts)

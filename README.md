# SiteCraft — AI-Powered Website Builder

Generate complete, professional business websites in seconds using Claude AI. Built with Next.js 14, Supabase, and Tailwind CSS.

---

## Features

- **AI Generation** — Describe your business in plain English; Claude generates a full multi-section website
- **Live Preview** — See your generated site render instantly in the editor
- **Section Editing** — Edit every word, color, and detail with the sidebar editor
- **Save & Manage** — All projects saved to Supabase; revisit and edit anytime
- **Export HTML** — Download a ready-to-deploy static HTML file
- **Publish Status** — Mark sites as draft or published
- **Admin Panel** — View all users, disable abusive accounts, see platform stats
- **Auth** — Supabase email/password authentication with protected routes

---

## Project Structure

```
sitecraft/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate/route.ts        # POST — AI generation endpoint
│   │   │   ├── projects/route.ts        # GET/POST — list & create projects
│   │   │   ├── projects/[id]/route.ts   # GET/PATCH/DELETE — single project
│   │   │   └── admin/users/             # Admin user management
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── callback/route.ts        # OAuth/email confirm callback
│   │   ├── dashboard/
│   │   │   ├── page.tsx                 # Main dashboard + generator
│   │   │   └── projects/page.tsx        # Full project list
│   │   ├── editor/[id]/page.tsx         # Full site editor
│   │   ├── preview/[id]/page.tsx        # Public preview
│   │   ├── admin/page.tsx               # Admin panel
│   │   └── page.tsx                     # Landing page
│   ├── components/
│   │   ├── layout/Sidebar.tsx
│   │   ├── dashboard/
│   │   │   ├── GeneratorWidget.tsx      # Main prompt input
│   │   │   ├── ProjectGrid.tsx          # Project cards
│   │   │   └── AdminUsersTable.tsx
│   │   ├── editor/
│   │   │   ├── SiteEditor.tsx           # Editor shell (toolbar + panels)
│   │   │   └── EditorPanel.tsx          # Section-by-section edit forms
│   │   └── preview/SitePreview.tsx      # iframe live preview
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts                # Browser Supabase client
│   │   │   └── server.ts                # Server Supabase client + admin
│   │   ├── ai.ts                        # Anthropic Claude integration
│   │   ├── export.ts                    # Static HTML generator
│   │   └── utils.ts                     # Shared utilities
│   ├── types/index.ts                   # TypeScript interfaces
│   └── middleware.ts                    # Auth session refresh + route guard
├── supabase/
│   └── migrations/001_initial_schema.sql
├── .env.example
├── vercel.json
└── README.md
```

---

## Local Development Setup

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) account (free tier works)
- An [Anthropic](https://console.anthropic.com) API key

### 1. Clone and install

```bash
git clone https://github.com/yourname/sitecraft.git
cd sitecraft
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com/dashboard)
2. Go to **SQL Editor** → **New Query**
3. Copy and paste the entire contents of `supabase/migrations/001_initial_schema.sql`
4. Click **Run**

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ANTHROPIC_API_KEY=sk-ant-your-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
ADMIN_EMAILS=your@email.com
```

**Finding your Supabase keys:** Dashboard → Settings → API

### 4. Set up admin account

1. Sign up at `http://localhost:3000/auth/signup`
2. Go to Supabase → SQL Editor and run:
   ```sql
   update public.profiles set is_admin = true where email = 'your@email.com';
   ```

### 5. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploying to Vercel

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourname/sitecraft)

### Manual deploy

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourname/sitecraft.git
   git push -u origin main
   ```

2. **Import to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Select **Next.js** as framework (auto-detected)

3. **Add Environment Variables** in Vercel project settings:
   | Key | Value |
   |-----|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
   | `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key |
   | `ANTHROPIC_API_KEY` | Your Anthropic API key |
   | `NEXT_PUBLIC_APP_URL` | `https://your-app.vercel.app` |
   | `ADMIN_EMAILS` | `admin@yourdomain.com` |

4. **Configure Supabase Auth redirect:**
   - Supabase Dashboard → Authentication → URL Configuration
   - Add to **Redirect URLs**: `https://your-app.vercel.app/auth/callback`
   - Set **Site URL**: `https://your-app.vercel.app`

5. **Deploy** — click the Deploy button and wait ~2 minutes.

---

## Free Plan Limits

- 5 AI generations per day
- Unlimited project edits and saves
- HTML export available

## Upgrade to Pro

Edit `src/app/api/generate/route.ts` to adjust limits, or integrate Stripe for billing.

---

## Making Someone an Admin

After they sign up:
```sql
update public.profiles
set is_admin = true
where email = 'user@example.com';
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript |
| Styling | Tailwind CSS, custom design system |
| Auth | Supabase Auth (email/password) |
| Database | Supabase (PostgreSQL) with Row Level Security |
| AI | Anthropic Claude (`claude-sonnet-4-20250514`) |
| Deployment | Vercel |

---

## License

MIT

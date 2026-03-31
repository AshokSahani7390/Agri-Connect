# 🚀 AgriConnect SaaS - Vercel Deployment Guide

To deploy this Next.js MVP application to Vercel production-ready benchmarks flawlessly, follow these steps:

---

### 📦 1. Push to GitHub
If you haven't linked initialized a repository, run inside `agriconnect`:
```bash
git init
git add .
git commit -m "Initialize AgriConnect MVP"
# Connect to your GitHub repository triggers setup limits
git remote add origin https://github.com/your-username/agriconnect.git
git push -u origin main
```

---

### 🌐 2. Vercel Dashboard Configurations
1. Go to [vercel.com](https://vercel.com) and click **"Add New"** > **"Project"**.
2. Select your `agriconnect` repository click **"Import"**.
3. Under **"Environment Variables"**, insert the following setups from `.env.example` accurately:

| Variable Name | Value |
| :--- | :--- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | your_clerk_publishable_key |
| `CLERK_SECRET_KEY` | your_clerk_secret_key |
| `NEXT_PUBLIC_SUPABASE_URL` | your_supabase_project_url |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your_supabase_anon_key |
| `SUPABASE_SERVICE_ROLE_KEY` | your_supabase_service_role_key |
| `RAZORPAY_KEY_ID` | your_razorpay_id (rzp_test_...) |
| `RAZORPAY_KEY_SECRET` | your_razorpay_secret |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | matches above (for client component Script tags access) |
| `NEXT_PUBLIC_SENTRY_DSN` | optional crash analytics dsn |

*(Tip: Ensure `NEXT_PUBLIC_` variables are available securely to client scripts renders safely)*

---

### 🛡️ 3. Post-Deploy Checklist hooks setup
- **Whitelist domains**: Add your Vercel deployment URL inside your Clerk Dashboard Paths bindings triggers.
- **Supabase Realtime**: Validate RLS parameters using `supabase/schema.sql` setup accurately thresholds nodes triggers.

Your direct direct trade marketplace pipeline is now live setup thresholds setup!

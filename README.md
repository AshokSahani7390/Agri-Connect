# 🌾 AgriConnect: The Future of Digital Agriculture

AgriConnect is a high-performance, production-ready SaaS platform built for the modern Indian agricultural ecosystem. It bridges the gap between farmers and buyers using cutting-edge AI, real-time analytics, and seamless transactional tools.

---

## 🚀 Key Features

- **🛡️ AI Crop Doctor**: Instantly diagnose plant diseases using Gemini 1.5 Vision. Just upload a photo, and get immediate treatment recommendations in Hindi/English.
- **🎙️ AI Voice Hub (AgriConnect Assist)**: A context-aware, Hindi-English hybrid voice assistant that helps farmers navigate the platform hands-free and get instant agricultural experts' advice.
- **💼 Smart Marketplace**: A high-speed trading floor for crops. Buyers can search for harvests by region, and Farmers get notified via professional email when an inquiry is made.
- **🏛️ Gov-Scheme AI**: Discover government subsidies (PM-KISAN, PMFBY) tailored to your state and crop type using our specialized AI scheme engine.
- **📈 Global Demand Heatmap**: A powerful dashboard for farmers showing real-time buyer search trends and upcoming harvest predictions for their region.
- **🌦️ Real-time Mandi & Weather**: Integrated OpenWeather and Gov-Data APIs to track local weather and Mandi prices daily.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router, Server Actions)
- **Authentication**: [Clerk](https://clerk.com/) (Secure, Role-based Farmer/Buyer onboarding)
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL with Row Level Security)
- **AI Engine**: [Google Gemini 1.5 Pro/Flash](https://deepmind.google/technologies/gemini/) (Multimodal Intelligence)
- **SaaS Ecosystem**:
  - **[PostHog]**: Advanced product analytics & session recordings.
  - **[Resend]**: Automated transactional email system for Marketplace inquiries.
  - **[Sentry]**: Real-time error monitoring and performance tracking.
- **Design**: [Tailwind CSS](https://tailwindcss.com/) with Framer Motion for premium, cinematic animations.

---

## 🌍 Environment Setup

Create a `.env.local` file in the root directory and add the following keys to enable full production functionality:

```env
# AI & Analytics
GEMINI_API_KEY=your_key_here
NEXT_PUBLIC_POSTHOG_KEY=your_key_here
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com

# SaaS & External APIs
RESEND_API_KEY=your_key_here
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_key_here
NEXT_PUBLIC_GOV_DATA_API_KEY=your_key_here

# Authentication (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key_here
CLERK_SECRET_KEY=your_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Database (Supabase)
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
SUPABASE_SERVICE_ROLE_KEY=your_key_here
```

---

## 🏗️ Installation & Running Locally

1. **Clone the Repo**
   ```bash
   git clone https://github.com/your-username/agriconnect.git
   cd agriconnect
   ```

2. **Install Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the platform.

---

## 📈 Roadmap (Beta Release)
- [x] Resend Email Integration for Inquiries.
- [x] AI Voice Assistant Hindi Support.
- [x] PostHog Analytics Integration.
- [ ] Razorpay Payment Gateway for marketplace escrow.
- [ ] WhatsApp API Integration for mobile notifications.

---

Built with ❤️ by the **AgriConnect Team** to empower the backbones of our nation. 🌾🇮🇳

-- AgriConnect initial schema setup with RLS policies representing Clerk + Supabase configurations nodes

-- ==========================================
-- 🛠️ 1. HELPER FUNCTIONS FOR CLERK AUTH
-- ==========================================

-- Extract Clerk User ID (sub) from Supabase request JWT headers framing
CREATE OR REPLACE FUNCTION auth.get_clerk_user_id()
RETURNS text AS $$
  SELECT NULLIF(current_setting('request.jwt.claims', true)::json->>'sub', '')::text;
$$ LANGUAGE sql STABLE;

-- ==========================================
-- 📊 2. TABLES CREATION
-- ==========================================

-- PROFILES
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clerk_user_id TEXT UNIQUE NOT NULL, -- Matched to auth.get_clerk_user_id()
    email TEXT UNIQUE NOT NULL,
    role TEXT CHECK (role IN ('farmer', 'buyer', 'admin')) NOT NULL DEFAULT 'farmer',
    full_name TEXT,
    phone TEXT,
    avatar_url TEXT,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- FARMER PROFILES
CREATE TABLE public.farmer_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    farm_name TEXT,
    location_state TEXT,
    location_district TEXT,
    village TEXT,
    land_size TEXT, 
    farming_type TEXT, 
    crops_grown TEXT[], -- Array of crops names
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- BUYER PROFILES
CREATE TABLE public.buyer_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    business_name TEXT,
    buyer_type TEXT CHECK (buyer_type IN ('trader', 'retailer', 'corporate', 'individual')),
    city TEXT,
    state TEXT,
    gst_number TEXT,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- CROP LISTINGS
CREATE TABLE public.crop_listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL, 
    title TEXT NOT NULL,
    crop_type TEXT NOT NULL,
    variety TEXT,
    quantity NUMERIC NOT NULL,
    unit TEXT NOT NULL DEFAULT 'Kg', 
    expected_price NUMERIC NOT NULL, 
    min_order_quantity NUMERIC DEFAULT 1,
    location TEXT NOT NULL, 
    harvest_date DATE,
    description TEXT,
    status TEXT CHECK (status IN ('active', 'sold', 'closed')) DEFAULT 'active',
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- LISTING IMAGES
CREATE TABLE public.listing_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID REFERENCES public.crop_listings(id) ON DELETE CASCADE NOT NULL,
    url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- INQUIRIES
CREATE TABLE public.inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    buyer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL, 
    listing_id UUID REFERENCES public.crop_listings(id) ON DELETE CASCADE NOT NULL,
    message TEXT NOT NULL,
    status TEXT CHECK (status IN ('pending', 'viewed', 'responded', 'accepted', 'rejected', 'closed')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- OFFERS (Negotiations History)
CREATE TABLE public.offers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    inquiry_id UUID REFERENCES public.inquiries(id) ON DELETE CASCADE NOT NULL,
    sender_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    offered_price NUMERIC NOT NULL,
    quantity NUMERIC NOT NULL,
    message TEXT,
    status TEXT CHECK (status IN ('pending', 'accepted', 'rejected', 'countered')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- FAVORITES
CREATE TABLE public.favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    listing_id UUID REFERENCES public.crop_listings(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(profile_id, listing_id)
);

-- TRANSPORT REQUESTS
CREATE TABLE public.transport_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    pickup_location TEXT NOT NULL,
    drop_location TEXT NOT NULL,
    vehicle_type TEXT,
    expected_date DATE,
    status TEXT CHECK (status IN ('pending', 'assigned', 'in_transit', 'completed', 'cancelled')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- SUPPORT TICKETS
CREATE TABLE public.support_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    subject TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT CHECK (status IN ('open', 'assigned', 'resolved', 'closed')) DEFAULT 'open',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- SUBSCRIPTIONS (SaaS Gate)
CREATE TABLE public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    plan_type TEXT CHECK (plan_type IN ('free', 'pro_farmer', 'pro_buyer')) DEFAULT 'free',
    status TEXT CHECK (status IN ('active', 'past_due', 'cancelled')) DEFAULT 'active',
    current_period_end TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- PAYMENTS LOGS
CREATE TABLE public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    amount NUMERIC NOT NULL,
    status TEXT NOT NULL, -- success, failure
    razorpay_payment_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- NOTIFICATIONS
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT false,
    type TEXT, 
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- WEATHER & PRICE CACHE
CREATE TABLE public.market_price_cache (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    crop TEXT NOT NULL,
    market TEXT NOT NULL,
    price NUMERIC NOT NULL,
    trend TEXT CHECK (trend IN ('up', 'down', 'stable')),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- 🔍 3. INDEXES FOR PERFORMANCE
-- ==========================================

CREATE INDEX idx_listings_profile ON public.crop_listings(profile_id);
CREATE INDEX idx_listings_crop_type ON public.crop_listings(crop_type);
CREATE INDEX idx_listings_location ON public.crop_listings(location);
CREATE INDEX idx_inquiries_buyer ON public.inquiries(buyer_id);
CREATE INDEX idx_offers_inquiry ON public.offers(inquiry_id);

-- ==========================================
-- 🔒 4. ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.farmer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buyer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crop_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- 🛡️ Profiles Policies:
CREATE POLICY "Public profiles are viewable by authenticated users" 
ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE USING (
    clerk_user_id = auth.get_clerk_user_id()
);

-- 🛡️ Farmer Profiles Policies:
CREATE POLICY "Farmer profiles viewable by everyone" 
ON public.farmer_profiles FOR SELECT USING (true);

CREATE POLICY "Farmers can manage own profile" 
ON public.farmer_profiles FOR ALL USING (
    profile_id IN (SELECT id FROM public.profiles WHERE clerk_user_id = auth.get_clerk_user_id())
);

-- 🛡️ Crop Listings Policies:
CREATE POLICY "Listings are viewable by everyone" 
ON public.crop_listings FOR SELECT USING (status = 'active');

CREATE POLICY "Farmers can manage own listings" 
ON public.crop_listings FOR ALL USING (
    profile_id IN (SELECT id FROM public.profiles WHERE clerk_user_id = auth.get_clerk_user_id())
);

-- 🛡️ Inquiries Policies:
CREATE POLICY "Inquiries viewable by sender and receiver" 
ON public.inquiries FOR SELECT USING (
    buyer_id IN (SELECT id FROM public.profiles WHERE clerk_user_id = auth.get_clerk_user_id()) OR
    listing_id IN (SELECT id FROM public.crop_listings WHERE profile_id IN (SELECT id FROM public.profiles WHERE clerk_user_id = auth.get_clerk_user_id()))
);

CREATE POLICY "Buyers can create inquiries" 
ON public.inquiries FOR INSERT WITH CHECK (
    buyer_id IN (SELECT id FROM public.profiles WHERE clerk_user_id = auth.get_clerk_user_id() AND role = 'buyer')
);

-- 🛡️ Offers Policies:
CREATE POLICY "Offers viewable by sender and receiver" 
ON public.offers FOR SELECT USING (
    sender_id IN (SELECT id FROM public.profiles WHERE clerk_user_id = auth.get_clerk_user_id()) OR
    inquiry_id IN (SELECT id FROM public.inquiries WHERE buyer_id IN (SELECT id FROM public.profiles WHERE clerk_user_id = auth.get_clerk_user_id()) OR listing_id IN (SELECT id FROM public.crop_listings WHERE profile_id IN (SELECT id FROM public.profiles WHERE clerk_user_id = auth.get_clerk_user_id())))
);

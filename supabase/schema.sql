-- Rashtriya Parivartan Party (Akhand Bharat) - Supabase PostgreSQL Schema
-- Run this entire script in Supabase Dashboard -> SQL Editor -> New Query

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS banners (
  id BIGSERIAL PRIMARY KEY,
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL,
  subtitle_en TEXT NOT NULL DEFAULT '',
  subtitle_hi TEXT NOT NULL DEFAULT '',
  cta_label_en TEXT NOT NULL DEFAULT '',
  cta_label_hi TEXT NOT NULL DEFAULT '',
  cta_href TEXT NOT NULL DEFAULT '/about',
  secondary_label_en TEXT NOT NULL DEFAULT '',
  secondary_label_hi TEXT NOT NULL DEFAULT '',
  secondary_href TEXT NOT NULL DEFAULT '/join',
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS leaders (
  id BIGSERIAL PRIMARY KEY,
  name_en TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  designation_en TEXT NOT NULL,
  designation_hi TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'national_office_bearer',
  level TEXT NOT NULL DEFAULT 'national',
  state_name TEXT NOT NULL DEFAULT '',
  district_name TEXT NOT NULL DEFAULT '',
  assembly_name TEXT NOT NULL DEFAULT '',
  bio_en TEXT NOT NULL DEFAULT '',
  bio_hi TEXT NOT NULL DEFAULT '',
  responsibilities_en TEXT NOT NULL DEFAULT '',
  responsibilities_hi TEXT NOT NULL DEFAULT '',
  previous_positions_en TEXT NOT NULL DEFAULT '',
  previous_positions_hi TEXT NOT NULL DEFAULT '',
  photo_url TEXT NOT NULL DEFAULT '/images/party-logo.png',
  is_verified INTEGER NOT NULL DEFAULT 1,
  is_published INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS states (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name_en TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  capital TEXT NOT NULL DEFAULT '',
  office_address TEXT NOT NULL DEFAULT '',
  contact_phone TEXT NOT NULL DEFAULT '',
  contact_email TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending_setup',
  districts_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS news (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL DEFAULT 'press_release',
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL,
  summary_en TEXT NOT NULL DEFAULT '',
  summary_hi TEXT NOT NULL DEFAULT '',
  content_en TEXT NOT NULL DEFAULT '',
  content_hi TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '/images/president-banner.jpeg',
  document_url TEXT NOT NULL DEFAULT '',
  published_date TEXT NOT NULL DEFAULT TO_CHAR(NOW(), 'YYYY-MM-DD'),
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS events (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL DEFAULT 'national_conference',
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL,
  description_en TEXT NOT NULL DEFAULT '',
  description_hi TEXT NOT NULL DEFAULT '',
  event_date TEXT NOT NULL DEFAULT '',
  event_time TEXT NOT NULL DEFAULT '',
  venue_en TEXT NOT NULL DEFAULT '',
  venue_hi TEXT NOT NULL DEFAULT '',
  cover_image TEXT NOT NULL DEFAULT '/images/president-banner.jpeg',
  registration_info_en TEXT NOT NULL DEFAULT '',
  registration_info_hi TEXT NOT NULL DEFAULT '',
  is_upcoming INTEGER NOT NULL DEFAULT 1,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gallery (
  id BIGSERIAL PRIMARY KEY,
  media_type TEXT NOT NULL DEFAULT 'photo',
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL,
  caption_en TEXT NOT NULL DEFAULT '',
  caption_hi TEXT NOT NULL DEFAULT '',
  media_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL DEFAULT '',
  event_date TEXT NOT NULL DEFAULT TO_CHAR(NOW(), 'YYYY-MM-DD'),
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS constitution_chapters (
  id BIGSERIAL PRIMARY KEY,
  chapter_number INTEGER NOT NULL,
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL,
  articles_json TEXT NOT NULL DEFAULT '[]',
  is_pending INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS membership_applications (
  id BIGSERIAL PRIMARY KEY,
  application_no TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  dob TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL,
  district TEXT NOT NULL,
  assembly_constituency TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'primary',
  fee_amount INTEGER NOT NULL DEFAULT 100,
  status TEXT NOT NULL DEFAULT 'pending',
  admin_notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pages (
  slug TEXT PRIMARY KEY,
  title_en TEXT NOT NULL,
  title_hi TEXT NOT NULL,
  content_en TEXT NOT NULL DEFAULT '',
  content_hi TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS activity_logs (
  id BIGSERIAL PRIMARY KEY,
  user_email TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create public storage bucket for uploaded party images & constitution PDFs
INSERT INTO storage.buckets (id, name, public)
VALUES ('rpp-media', 'rpp-media', true)
ON CONFLICT (id) DO NOTHING;

-- Lock all tables to backend-only access (Next.js uses SUPABASE_SERVICE_ROLE_KEY)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE leaders ENABLE ROW LEVEL SECURITY;
ALTER TABLE states ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE constitution_chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;


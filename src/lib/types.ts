export type Lang = "en" | "hi" | "pa";

export interface Banner {
  id: number;
  title_en: string;
  title_hi: string;
  subtitle_en: string;
  subtitle_hi: string;
  cta_label_en: string;
  cta_label_hi: string;
  cta_href: string;
  secondary_label_en: string;
  secondary_label_hi: string;
  secondary_href: string;
  image_url: string;
  sort_order: number;
  is_published: number;
}

export interface Leader {
  id: number;
  name_en: string;
  name_hi: string;
  designation_en: string;
  designation_hi: string;
  category:
    | "national_president"
    | "national_office_bearer"
    | "state_president"
    | "organizational_leader";
  level: "national" | "state" | "district" | "assembly" | "booth";
  state_name: string;
  district_name: string;
  assembly_name: string;
  bio_en: string;
  bio_hi: string;
  responsibilities_en: string;
  responsibilities_hi: string;
  previous_positions_en: string;
  previous_positions_hi: string;
  photo_url: string;
  is_verified: number;
  is_published: number;
  sort_order: number;
}

export interface StateOrg {
  id: number;
  slug: string;
  name_en: string;
  name_hi: string;
  capital: string;
  office_address: string;
  contact_phone: string;
  contact_email: string;
  status: "active" | "pending_setup";
  districts_count: number;
}

export interface NewsItem {
  id: number;
  slug: string;
  type:
    | "press_release"
    | "latest_news"
    | "announcement"
    | "speech"
    | "interview"
    | "media_coverage"
    | "publication"
    | "statement";
  title_en: string;
  title_hi: string;
  summary_en: string;
  summary_hi: string;
  content_en: string;
  content_hi: string;
  image_url: string;
  document_url: string;
  published_date: string;
  is_published: number;
}

export interface PartyEvent {
  id: number;
  slug: string;
  category:
    | "national_conference"
    | "state_meeting"
    | "district_meeting"
    | "public_programme"
    | "organizational_activity";
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
  event_date: string;
  event_time: string;
  venue_en: string;
  venue_hi: string;
  cover_image: string;
  registration_info_en: string;
  registration_info_hi: string;
  is_upcoming: number;
  is_published: number;
}

export interface GalleryItem {
  id: number;
  media_type: "photo" | "video";
  title_en: string;
  title_hi: string;
  caption_en: string;
  caption_hi: string;
  media_url: string;
  thumbnail_url: string;
  event_date: string;
  is_published: number;
}

export interface ConstitutionArticle {
  number: string;
  title_en: string;
  title_hi: string;
  text_en: string;
  text_hi: string;
}

export interface ConstitutionChapter {
  id: number;
  chapter_number: number;
  title_en: string;
  title_hi: string;
  articles_json: string;
  is_pending: number;
  sort_order: number;
}


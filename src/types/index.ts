// ============================================================
// Core TypeScript types for SiteCraft
// ============================================================

export type SiteSection = "hero" | "about" | "services" | "gallery" | "contact";

export interface HeroSection {
  headline: string;
  subheadline: string;
  ctaText: string;
  backgroundImage?: string;
}

export interface AboutSection {
  title: string;
  description: string;
  highlights: string[];
}

export interface Service {
  name: string;
  description: string;
  price?: string;
  icon?: string;
}

export interface ServicesSection {
  title: string;
  subtitle: string;
  items: Service[];
}

export interface GallerySection {
  title: string;
  subtitle: string;
  images: { url: string; caption: string }[];
}

export interface ContactSection {
  title: string;
  address?: string;
  phone?: string;
  email?: string;
  hours?: string;
  mapEmbed?: string;
}

export interface SiteContent {
  businessName: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  fontStyle: "modern" | "classic" | "playful";
  hero: HeroSection;
  about: AboutSection;
  services: ServicesSection;
  gallery: GallerySection;
  contact: ContactSection;
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  prompt: string;
  content: SiteContent;
  status: "draft" | "published" | "archived";
  slug: string;
  created_at: string;
  updated_at: string;
  published_at?: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  plan: "free" | "pro" | "enterprise";
  projects_count: number;
  is_admin: boolean;
  is_disabled: boolean;
  created_at: string;
}

export interface GenerateRequest {
  prompt: string;
}

export interface GenerateResponse {
  content: SiteContent;
  error?: string;
}

export interface ApiError {
  error: string;
  details?: string;
}

export interface Project {
  id: string;
  slug: string;
  title_en: string;
  title_tr: string;
  description_en: string | null;
  description_tr: string | null;
  cover_image_url: string | null;
  is_active: boolean;
  created_at: string;
  /** actfirst_projects only */
  category?: "project" | "book" | "video" | "poster" | "education" | "other";
  link_url?: string | null;
}

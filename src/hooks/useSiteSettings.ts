import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { storedQueryOptions } from "@/lib/storedQuery";

export type SiteSettings = {
  maintenanceMode: boolean;
  allowReviews: boolean;
  allowWishlist: boolean;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  googleAnalyticsId: string;
  // Seller details shown in the store footer.
  businessName: string;
  representative: string;
  businessNumber: string;
  businessAddress: string;
  mailOrderNumber: string; // 통신판매업 신고번호
  design?: unknown;
  faq?: unknown; // see src/lib/faq.ts
};

export const defaultSiteSettings: SiteSettings = {
  maintenanceMode: false,
  allowReviews: true,
  allowWishlist: true,
  metaTitle: "",
  metaDescription: "",
  ogImage: "",
  googleAnalyticsId: "",
  businessName: "",
  representative: "",
  businessNumber: "",
  businessAddress: "",
  mailOrderNumber: "",
};

export const SITE_SETTINGS_KEY = ["site-settings"];

export const fetchSiteSettings = async (): Promise<SiteSettings> => {
  const { data } = await supabase.from("site_settings").select("settings").eq("id", "default").maybeSingle();
  return { ...defaultSiteSettings, ...((data?.settings as Partial<SiteSettings>) || {}) };
};

// Starts from the copy saved by the last visit (so the design does not flash from the defaults),
// refreshes in the background, and falls back to the defaults if the settings cannot be read.
const settingsQuery = () => storedQueryOptions("site-settings", fetchSiteSettings);

export const useSiteSettings = (): SiteSettings => {
  const { data } = useQuery(settingsQuery());
  return data ?? defaultSiteSettings;
};

// True once real settings are known (saved copy or first answer). Used to hold the very first
// paint of a first-time visitor for a moment instead of showing the default design.
export const useSiteSettingsReady = (): boolean => {
  const { data, isError } = useQuery(settingsQuery());
  return data !== undefined || isError;
};

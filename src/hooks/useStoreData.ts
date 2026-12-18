import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { storedQueryOptions } from "@/lib/storedQuery";

// Store data shared by many pages, cached so that moving between pages never shows an empty
// or default state first. Small, rarely changing lists (menu, banners, categories) are also
// remembered between visits; product lists are kept in memory for the session.

export type MenuItem = { id: string; label: string; link: string; sort_order: number; is_visible: boolean; translations?: Record<string, string> | null };

export const MENU_KEY = "menu-items";
export const useMenuItems = () =>
  useQuery(storedQueryOptions<MenuItem[]>(MENU_KEY, async () => {
    const { data, error } = await supabase.from("menu_items").select("*").eq("is_visible", true).order("sort_order");
    if (error) throw error;
    return (data || []) as MenuItem[];
  }));

export const useBanners = () =>
  useQuery(storedQueryOptions<any[]>("banners", async () => {
    // Same rule as the admin banner list: active, and inside the optional start/end dates.
    const now = new Date().toISOString().slice(0, 19) + "Z";
    const { data, error } = await supabase.from("banners").select("*").eq("is_active", true)
      .or(`starts_at.is.null,starts_at.lte.${now}`).or(`expires_at.is.null,expires_at.gte.${now}`)
      .order("sort_order");
    if (error) throw error;
    return data || [];
  }));

export const useCategories = () =>
  useQuery(storedQueryOptions<any[]>("categories", async () => {
    const { data, error } = await supabase.from("categories").select("*").order("sort_order");
    if (error) throw error;
    return data || [];
  }));

// Any product query: cached per key, and while a new key loads the previous result stays on
// screen (switching a tab or sort no longer flashes a skeleton).
export const useProductQuery = <T,>(key: unknown[], fetcher: () => Promise<T>, enabled = true) =>
  useQuery({
    queryKey: ["products", ...key],
    queryFn: fetcher,
    enabled,
    staleTime: 60_000,
    gcTime: 30 * 60_000,
    placeholderData: keepPreviousData,
  });

import { supabase } from "@/integrations/supabase/client";
import { countryEnglishName } from "@/lib/countries";
import { countryNamedIn } from "@/lib/addressCountry";

/** A member's delivery address as the checkout and My Page forms use it. */
export type DeliveryAddress = {
  full_name: string; phone: string; address_line1: string; address_line2: string;
  city: string; state: string; postal_code: string; country_code: string;
};

export const emptyDeliveryAddress: DeliveryAddress = {
  full_name: "", phone: "", address_line1: "", address_line2: "",
  city: "", state: "", postal_code: "", country_code: "",
};

/** The fields a saved address needs before an order can use it without editing. */
export const isCompleteAddress = (a: DeliveryAddress | null) =>
  !!a && !!(a.full_name.trim() && a.phone.trim() && a.address_line1.trim() && a.city.trim() && a.postal_code.trim() && a.country_code);

/**
 * The member's saved address: the default one, else the newest. addresses.country keeps the
 * English country name (as admin screens and sign-up save it), so it is turned back into a code.
 */
export const loadSavedAddress = async (userId: string): Promise<(DeliveryAddress & { id: string }) | null> => {
  const { data } = await supabase.from("addresses").select("*").eq("user_id", userId)
    .order("is_default", { ascending: false }).order("created_at", { ascending: false })
    .limit(1).maybeSingle();
  if (!data) return null;
  const d: any = data;
  return {
    id: d.id,
    full_name: d.full_name || d.name || "",
    phone: d.phone || "",
    address_line1: d.address_line1 || "",
    address_line2: d.address_line2 || "",
    city: d.city || "",
    state: d.state || "",
    postal_code: d.postal_code || "",
    country_code: (d.country && (countryNamedIn(d.country) || (/^[A-Z]{2}$/.test(d.country) ? d.country : ""))) || "",
  };
};

/** Saves the address as the member's one default address (updates it when there is one). */
export const saveDefaultAddress = async (userId: string, a: DeliveryAddress, existingId?: string | null) => {
  const row = {
    user_id: userId, full_name: a.full_name.trim(), name: a.full_name.trim(), phone: a.phone.trim(),
    address_line1: a.address_line1.trim(), address_line2: a.address_line2.trim() || null,
    city: a.city.trim(), state: a.state.trim() || null, postal_code: a.postal_code.trim(),
    country: countryEnglishName(a.country_code), is_default: true,
  };
  if (existingId) return supabase.from("addresses").update(row as any).eq("id", existingId).eq("user_id", userId);
  await supabase.from("addresses").update({ is_default: false } as any).eq("user_id", userId);
  return supabase.from("addresses").insert(row as any);
};

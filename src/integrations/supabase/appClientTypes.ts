// Type-only resolution for the external store schema. Runtime imports still
// resolve to client.ts, preserving the generated client's auth and connection.
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database, Json } from './types';

type ExtendTable<T, Fields> = T extends {
  Row: infer R; Insert: infer I; Update: infer U; Relationships: infer Relations;
} ? { Row: R & Fields; Insert: I & Partial<Fields>; Update: U & Partial<Fields>; Relationships: Relations } : never;

type Tables = Database['public']['Tables'];
type AppTables = Omit<Tables, 'categories' | 'menu_items' | 'products'> & {
  categories: ExtendTable<Tables['categories'], { translations: Json | null }>;
  menu_items: ExtendTable<Tables['menu_items'], { translations: Json | null }>;
  products: ExtendTable<Tables['products'], { consult_tags: string[]; is_best: boolean }>;
  site_settings: {
    Row: { id: string; settings: Json; updated_at: string };
    Insert: { id?: string; settings?: Json; updated_at?: string };
    Update: { id?: string; settings?: Json; updated_at?: string };
    Relationships: [];
  };
};
type AppDatabase = Omit<Database, 'public'> & {
  public: Omit<Database['public'], 'Tables'> & { Tables: AppTables };
};

export declare const supabase: SupabaseClient<AppDatabase>;
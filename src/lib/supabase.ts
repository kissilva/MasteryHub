import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env
  .VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY
);

interface GenericTable {
  Row: Record<string, unknown>;
  Insert: Record<string, unknown>;
  Update: Record<string, unknown>;
  Relationships: [];
}

interface MasteryDatabase {
  mastery: {
    Tables: {
      books: GenericTable;
      works: GenericTable;
      reading_routes: GenericTable;
      reading_sessions: GenericTable;
      playbooks: GenericTable;
      cornell_notes: GenericTable;
      learning_state: GenericTable;
    };
    Views: {
      parenting_reading_view: {
        Row: Record<string, unknown>;
        Relationships: [];
      };
    };
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

let masteryClient: SupabaseClient<MasteryDatabase, "mastery"> | null = null;

export function getMasterySupabase(): SupabaseClient<
  MasteryDatabase,
  "mastery"
> | null {
  if (!isSupabaseConfigured || !SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    return null;
  }

  if (!masteryClient) {
    masteryClient = createClient<MasteryDatabase, "mastery">(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY,
      {
        db: { schema: "mastery" },
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      }
    );
  }

  return masteryClient;
}

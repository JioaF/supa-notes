import { createClient } from "@supabase/supabase-js";
import type { Database } from '../types/database.types';

const supaUrl = import.meta.env.VITE_APP_SUPABASE_URL
const supaKey = import.meta.env.VITE_APP_SUPABASE_ANON_KEY
const supabase = createClient<Database>(supaUrl, supaKey);
export default supabase;
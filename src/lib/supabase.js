import { createClient } from '@supabase/supabase-js';

// Vite uses import.meta.env instead of process.env
// Support both Vite (VITE_) and CRA (REACT_APP_) for compatibility
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://htuakhuwrvsjmhmiyswm.supabase.co';
const supabaseAnonKey = 'sb_publishable_VzaJGl8C-BZa1Vnen4jXVg_VOgeqRWM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

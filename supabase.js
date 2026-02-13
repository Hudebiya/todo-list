import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

let SUPABASE_URL = "https://fciuxmpgcqdpiepuzicy.supabase.co";
let SUPABASE_ANON_KEY = "sb_publishable_4zoK6LDoM7rPpeK9oiMB_w_v0xxC6ZU";
var supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase
const SUPABASE_URL = "https://kigfkgljitodndmvslay.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_M82rn2F_FcqQkN-mL724zA_63ClTG4e";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

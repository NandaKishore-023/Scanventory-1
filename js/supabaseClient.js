const SUPABASE_URL = "https://iqxhclivntzsholfgwdv.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxeGhjbGl2bnR6c2hvbGZnd2R2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE0MzA4MjMsImV4cCI6MjA4NzAwNjgyM30.KTqcHlTiCEMG_QvBVM826sGDr4qVnlPSFW43d6YasTE";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// ============================================
// SUPABASE INITIALIZATION - Shared Across All Pages
// ============================================

// Store credentials globally
const SUPABASE_URL = 'https://fmwhrerjgniwisvoqjuz.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZtd2hyZXJqZ25pd2lzdm9xanV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAwNTc3ODAsImV4cCI6MjA4NTYzMzc4MH0.KrgTBZbjZ_OlH00Q4UZ0ML8L47aJE2NA9vb-4XeTBKY';

// Store on window for global access
window.SUPABASE_URL = SUPABASE_URL;
window.SUPABASE_KEY = SUPABASE_KEY;

// Initialize Supabase client when library is ready
function initializeSupabaseClient() {
    // Check if library has loaded (window.supabase is the CDN library)
    if (typeof window.supabase !== 'object' || !window.supabase.createClient) {
        // Library not ready yet, try again soon
        setTimeout(initializeSupabaseClient, 100);
        return;
    }
    
    // Only create client if not already done
    if (!window.supabaseClient) {
        window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    }
}

// Start initialization check
initializeSupabaseClient();

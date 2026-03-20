import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  const msg = '❌ Supabase environment variables are MISSING. The app will not work. ' +
              'Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your Vercel Project Settings > Environment Variables, then redeploy.';
  console.error(msg);
  if (typeof window !== 'undefined') {
    // Show a very visible error if we're in the browser
    setTimeout(() => {
      const errorDiv = document.createElement('div');
      errorDiv.style.cssText = 'position:fixed;top:0;left:0;width:100%;background:red;color:white;padding:20px;z-index:9999;text-align:center;font-family:sans-serif;font-weight:bold;';
      errorDiv.innerText = msg;
      document.body.appendChild(errorDiv);
    }, 1000);
  }
}

// Ensure the app doesn't crash on DNS for placeholders, but still show the error
export const supabase = createClient(
  supabaseUrl || 'https://missing-url.supabase.co',
  supabaseAnonKey || 'missing-key'
);

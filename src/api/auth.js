import { createClient } from "@supabase/supabase-js";

let supabase;

export async function registerUser({ firstName, lastName, email, password }) {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Account creation is not configured yet.");
  }

  if (!supabase) {
    supabase = createClient(url, key);
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { first_name: firstName, last_name: lastName } },
  });
  if (error) throw error;
  return data;
}

export async function loginUser({ email, password }) {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Login is not configured yet.");
  }

  if (!supabase) {
    supabase = createClient(url, key);
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

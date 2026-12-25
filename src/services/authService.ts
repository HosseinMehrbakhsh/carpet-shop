import { supabase } from "../lib/supabase";

export async function signIn(email: string, password: string) {
  // ورود با ایمیل و رمز عبور
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  // بررسی اینکه کاربر واقعاً ادمین باشد
  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");

  if (adminError || !isAdmin) {
    await supabase.auth.signOut();

    throw new Error(
      adminError
        ? "بررسی دسترسی ادمین با خطا مواجه شد."
        : "این حساب اجازه ورود به پنل مدیریت را ندارد."
    );
  }

  return data.user;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}
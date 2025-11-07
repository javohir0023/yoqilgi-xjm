"use client"

import { createClient } from "@/lib/supabase/client"

export async function signInWithGoogle() {
  const supabase = createClient()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: typeof window !== "undefined" ? `${window.location.origin}/home` : undefined,
    },
  })

  if (error) {
    console.error("Google sign-in error:", error)
    throw error
  }

  return data
}

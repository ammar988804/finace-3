"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export async function signIn(prevState: any, formData: FormData) {
  if (!formData) {
    return { error: "Form data is missing" }
  }

  const email = formData.get("email")
  const password = formData.get("password")

  if (!email || !password) {
    return { error: "Email and password are required" }
  }

  // Demo credentials for admin access
  const demoCredentials = [
    { email: "admin@company.com", password: "admin123", isAdmin: true },
    { email: "manager@company.com", password: "manager123", isAdmin: true },
    { email: "employee@company.com", password: "employee123", isAdmin: false },
  ]

  // Check demo credentials
  const validCredential = demoCredentials.find(
    (cred) => cred.email === email.toString() && cred.password === password.toString(),
  )

  if (!validCredential) {
    return { error: "Invalid email or password. Try admin@company.com / admin123" }
  }

  try {
    // Store user session in a simple way (you can enhance this later)
    const userSession = {
      email: validCredential.email,
      isAdmin: validCredential.isAdmin,
      loginTime: new Date().toISOString(),
    }

    revalidatePath("/", "layout")

    return {
      success: true,
      redirectTo: validCredential.isAdmin ? "/admin" : "/dashboard",
      user: userSession,
    }
  } catch (error) {
    console.error("Login error:", error)
    return { error: "An unexpected error occurred. Please try again." }
  }
}

export async function signOut() {
  const supabase = await createClient()

  await supabase.auth.signOut()
  revalidatePath("/", "layout")
  redirect("/auth/login")
}

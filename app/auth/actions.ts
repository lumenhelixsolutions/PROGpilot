"use server"

import { redirect } from "next/navigation"
import { signIn, signOut, signUp } from "@/lib/auth"

export async function signUpAction(formData: FormData) {
  const email = String(formData.get("email") ?? "")
  const password = String(formData.get("password") ?? "")
  await signUp(email, password)
  redirect("/")
}

export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") ?? "")
  const password = String(formData.get("password") ?? "")
  await signIn(email, password)
  redirect("/")
}

export async function signOutAction() {
  signOut()
  redirect("/auth")
}

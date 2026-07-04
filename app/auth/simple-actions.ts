"use server"

import { signIn, signOut, createUser, deleteUser } from "@/lib/simple-auth"
import { redirect } from "next/navigation"

export async function simpleSignInAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!email || !password) {
    return { success: false, error: "Email and password are required" }
  }

  const result = await signIn(email, password)

  if (result.success) {
    redirect("/")
  }

  return result
}

export async function simpleSignOutAction() {
  await signOut()
  redirect("/auth")
}

export async function createUserAction(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!name || !email || !password) {
    return { success: false, error: "All fields are required" }
  }

  const result = createUser(name, email, password)
  return result
}

export async function deleteUserAction(email: string) {
  const result = deleteUser(email)
  return result
}

// src/lib/auth-helpers.ts
"use server";

// We import signIn from our auth config
import { signIn } from "@/auth";

export const serverSignIn = async (credentials: any) => {
  // Call the signIn function from a dedicated server context
  return await signIn("credentials", { ...credentials, redirect: false });
};

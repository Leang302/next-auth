"use server";
import { signIn } from "@/auth";
import { serverSignIn } from "@/lib/auth-helpers";
import { User } from "@/types";

export const signInAction = async (formData: FormData) => {
  try {
    const email = formData.get("email");
    const password = formData.get("password");
    const res = await serverSignIn({ email, password });

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: "Invalid credentials. Please try again.",
    };
  }
};

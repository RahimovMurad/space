"use server";

import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { loginUser, logoutUser, registerUser } from "@/lib/auth";

export async function invalidateMissionsCache() {
  updateTag("missions");
  revalidatePath("/missions");
}

export async function invalidateAstronautsCache() {
  revalidateTag("astronauts", "max");
  revalidatePath("/astronauts");
}

export async function invalidateSatellitesCache() {
  updateTag("satellites");
  revalidatePath("/satellites");
}

export interface AuthFormState {
  error?: string;
}

export async function loginAction(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const result = await loginUser(email, password);
  if (result.error) {
    return { error: result.error };
  }

  redirect("/dashboard");
}

export async function registerAction(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const result = await registerUser(name, email, password);
  if (result.error) {
    return { error: result.error };
  }

  redirect("/dashboard");
}

export async function logoutAction() {
  await logoutUser();
  redirect("/");
}

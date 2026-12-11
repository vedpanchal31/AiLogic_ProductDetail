"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const DEMO_EMAIL = "admin@test.com";
const DEMO_PASSWORD = "admin123";

async function createSession(token) {
  (await cookies()).set("token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });
  redirect("/products");
}

export async function login(_prev, formData) {
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "").trim();

  if (!username || !password) {
    return "Username and password are required";
  }

  if (username === DEMO_EMAIL) {
    if (password !== DEMO_PASSWORD) {
      return "Invalid username or password";
    }
    await createSession(crypto.randomUUID());
  }

  let data;
  try {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      return "Invalid username or password";
    }

    data = await res.json();
  } catch {
    return "Unable to reach authentication service. Please try again.";
  }

  await createSession(data.accessToken);
}

export async function logout() {
  (await cookies()).delete("token");
  redirect("/login");
}

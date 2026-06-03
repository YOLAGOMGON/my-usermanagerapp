import type { SessionUser } from "@/types/user";

type LoginResponse = {
  user: SessionUser;
  token: string;
};

// La vista de login llama a esta función, no a fetch directamente
export async function login(email: string, password: string): Promise<LoginResponse> {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al iniciar sesión");
  }

  return data;
}

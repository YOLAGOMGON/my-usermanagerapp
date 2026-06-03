"use client";

import { useAuthContext } from "@/context/AuthProvider";

// Hook simple para acceder a la sesión desde cualquier componente
export function useAuth() {
  return useAuthContext();
}

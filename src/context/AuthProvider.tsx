"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { SessionUser } from "@/types/user";

type AuthContextType = {
  user: SessionUser | null;
  cargando: boolean;
  guardarSesion: (user: SessionUser, token: string) => void;
  cerrarSesion: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const userGuardado = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (userGuardado && token) {
      setUser(JSON.parse(userGuardado));
    }

    setCargando(false);
  }, []);

  function guardarSesion(nuevoUser: SessionUser, token: string) {
    localStorage.setItem("user", JSON.stringify(nuevoUser));
    localStorage.setItem("token", token);
    setUser(nuevoUser);
  }

  function cerrarSesion() {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, cargando, guardarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext debe usarse dentro de AuthProvider");
  }

  return context;
}

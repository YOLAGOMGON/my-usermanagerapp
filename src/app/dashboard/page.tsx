"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const router = useRouter();
  const { user, cargando, cerrarSesion } = useAuth();

  useEffect(() => {
    if (!cargando) {
      const userGuardado = localStorage.getItem("user");

      if (!userGuardado) {
        router.push("/login");
      }
    }
  }, [cargando, router]);

  function handleLogout() {
    cerrarSesion();
    router.push("/login");
  }

  if (cargando || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>Cargando...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-md">
        <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>

        <div className="mb-6 space-y-2">
          <p>
            <strong>Nombre:</strong> {user.nombre}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Rol:</strong>{" "}
            {user.role === "admin" ? "Administrador" : "Usuario"}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {user.role === "admin" && (
            <Link
              href="/admin/users"
              className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
            >
              Administrar usuarios
            </Link>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import UserCard from "@/components/UserCard";
import UserForm from "@/components/UserForm";
import { useAuth } from "@/hooks/useAuth";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "@/services/userService";
import type { User, UserFormData } from "@/types/user";

export default function AdminUsersPage() {
  const router = useRouter();
  const { user, cargando, cerrarSesion } = useAuth();

  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [cargandoUsuarios, setCargandoUsuarios] = useState(true);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState<User | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!cargando) {
      const userGuardado = localStorage.getItem("user");

      if (!userGuardado) {
        router.push("/login");
        return;
      }

      const datosUser = JSON.parse(userGuardado);

      if (datosUser.role !== "admin") {
        router.push("/dashboard");
      }
    }
  }, [cargando, router]);

  useEffect(() => {
    if (user?.role === "admin") {
      cargarUsuarios();
    }
  }, [user]);

  async function cargarUsuarios() {
    try {
      setCargandoUsuarios(true);
      const lista = await getUsers();
      setUsuarios(lista);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar usuarios");
    } finally {
      setCargandoUsuarios(false);
    }
  }

  async function handleCrear(data: UserFormData) {
    await createUser(data);
    setMostrarFormulario(false);
    await cargarUsuarios();
  }

  async function handleEditar(data: UserFormData) {
    if (!usuarioEditando) return;

    const datos: Partial<UserFormData> = {
      nombre: data.nombre,
      cc: data.cc,
      email: data.email,
      role: data.role,
    };

    if (data.password) {
      datos.password = data.password;
    }

    await updateUser(usuarioEditando._id, datos);
    setUsuarioEditando(null);
    await cargarUsuarios();
  }

  async function handleEliminar(usuario: User) {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar a ${usuario.nombre}?`
    );

    if (!confirmar) return;

    await deleteUser(usuario._id);
    await cargarUsuarios();
  }

  function handleLogout() {
    cerrarSesion();
    router.push("/login");
  }

  if (cargando || !user || user.role !== "admin") {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>Cargando...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Administración de usuarios</h1>
          <p className="text-sm text-gray-600">Hola, {user.nombre}</p>
        </div>

        <div className="flex gap-2">
          <Link
            href="/dashboard"
            className="rounded border border-gray-300 px-4 py-2 hover:bg-white"
          >
            Volver al dashboard
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {error && (
        <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">{error}</p>
      )}

      {!mostrarFormulario && !usuarioEditando && (
        <button
          type="button"
          onClick={() => setMostrarFormulario(true)}
          className="mb-6 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + Crear usuario
        </button>
      )}

      {mostrarFormulario && (
        <UserForm
          onSubmit={handleCrear}
          onCancel={() => setMostrarFormulario(false)}
        />
      )}

      {usuarioEditando && (
        <UserForm
          usuario={usuarioEditando}
          onSubmit={handleEditar}
          onCancel={() => setUsuarioEditando(null)}
        />
      )}

      {cargandoUsuarios ? (
        <p>Cargando usuarios...</p>
      ) : usuarios.length === 0 ? (
        <p className="rounded bg-white p-4 text-center text-gray-600 shadow-sm">
          No hay usuarios registrados. ¡Crea el primero!
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {usuarios.map((usuario) => (
            <UserCard
              key={usuario._id}
              nombre={usuario.nombre}
              cc={usuario.cc}
              email={usuario.email}
              role={usuario.role}
              onEdit={() => {
                setMostrarFormulario(false);
                setUsuarioEditando(usuario);
              }}
              onDelete={() => handleEliminar(usuario)}
            />
          ))}
        </div>
      )}
    </main>
  );
}

"use client";

import { useState } from "react";
import type { User, UserFormData } from "@/types/user";

type UserFormProps = {
  usuario?: User | null;
  onSubmit: (data: UserFormData) => Promise<void>;
  onCancel: () => void;
};

const datosIniciales: UserFormData = {
  nombre: "",
  cc: "",
  email: "",
  password: "",
  role: "user",
};

export default function UserForm({ usuario, onSubmit, onCancel }: UserFormProps) {
  const [formData, setFormData] = useState<UserFormData>(() =>
    usuario
      ? {
          nombre: usuario.nombre,
          cc: usuario.cc,
          email: usuario.email,
          password: "",
          role: usuario.role,
        }
      : datosIniciales
  );
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setCargando(true);

    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocurrió un error");
    } finally {
      setCargando(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <h3 className="mb-4 text-lg font-semibold">
        {usuario ? "Editar usuario" : "Crear usuario"}
      </h3>

      {error && (
        <p className="mb-3 rounded bg-red-50 p-2 text-sm text-red-600">{error}</p>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          Nombre
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="rounded border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Cédula (CC)
          <input
            type="text"
            name="cc"
            value={formData.cc}
            onChange={handleChange}
            required
            className="rounded border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="rounded border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Contraseña
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required={!usuario}
            placeholder={usuario ? "Dejar vacío para no cambiar" : ""}
            className="rounded border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Rol
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="rounded border border-gray-300 px-3 py-2"
          >
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </label>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          disabled={cargando}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {cargando ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-50"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

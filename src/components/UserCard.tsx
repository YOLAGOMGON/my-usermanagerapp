"use client";

import type { UserRole } from "@/types/user";

type UserCardProps = {
  nombre: string;
  cc: string;
  email: string;
  role: UserRole;
  onEdit: () => void;
  onDelete: () => void;
};

export default function UserCard({
  nombre,
  cc,
  email,
  role,
  onEdit,
  onDelete,
}: UserCardProps) {
  const fondoPorRol =
    role === "admin"
      ? "bg-indigo-100 border-indigo-300"
      : "bg-gray-100 border-gray-300";

  return (
    <div className={`rounded-lg border p-4 shadow-sm ${fondoPorRol}`}>
      <div className="mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{nombre}</h3>
        <p className="text-sm text-gray-600">CC: {cc}</p>
        <p className="text-sm text-gray-600">Email: {email}</p>
        <p className="text-sm font-medium text-gray-700">
          Rol: {role === "admin" ? "Administrador" : "Usuario"}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onEdit}
          className="rounded bg-white px-3 py-1 text-sm shadow hover:bg-gray-50"
          title="Editar"
        >
          ✏️ Editar
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="rounded bg-white px-3 py-1 text-sm text-red-600 shadow hover:bg-red-50"
          title="Eliminar"
        >
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
}

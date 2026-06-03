import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/database/models/User";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    await connectDB();

    const { id } = await params;
    const { nombre, cc, email, password, role } = await request.json();

    const datosActualizados: Record<string, string> = {};

    if (nombre) datosActualizados.nombre = nombre;
    if (cc) datosActualizados.cc = cc;
    if (email) datosActualizados.email = email;
    if (role) datosActualizados.role = role;

    if (password) {
      datosActualizados.password = await bcrypt.hash(password, 10);
    }

    const usuarioActualizado = await User.findByIdAndUpdate(
      id,
      datosActualizados,
      { new: true }
    ).select("-password");

    if (!usuarioActualizado) {
      return Response.json({ message: "Usuario no encontrado." }, { status: 404 });
    }

    return Response.json(usuarioActualizado);
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    return Response.json({ message: "Error del servidor" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  try {
    await connectDB();

    const { id } = await params;

    const usuarioEliminado = await User.findByIdAndDelete(id);

    if (!usuarioEliminado) {
      return Response.json({ message: "Usuario no encontrado." }, { status: 404 });
    }

    return Response.json({ message: "Usuario eliminado correctamente." });
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    return Response.json({ message: "Error del servidor" }, { status: 500 });
  }
}

import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/database/models/User";
import { sendWelcomeEmail } from "@/lib/mail";

export async function GET() {
  try {
    await connectDB();

    const users = await User.find().select("-password").sort({ createdAt: -1 });

    return Response.json(users);
  } catch (error) {
    console.error("Error al listar usuarios:", error);
    return Response.json({ message: "Error del servidor" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const { nombre, cc, email, password, role } = await request.json();

    if (!nombre || !cc || !email || !password || !role) {
      return Response.json(
        { message: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    const emailExiste = await User.findOne({ email });

    if (emailExiste) {
      return Response.json(
        { message: "Ya existe un usuario con ese email." },
        { status: 400 }
      );
    }

    const passwordHasheada = await bcrypt.hash(password, 10);

    const nuevoUsuario = await User.create({
      nombre,
      cc,
      email,
      password: passwordHasheada,
      role,
    });

    // Enviamos el correo con la contraseña original (la que escribió el admin)
    try {
      await sendWelcomeEmail(email, nombre, password);
    } catch (emailError) {
      console.error("Error al enviar email:", emailError);
    }

    const usuarioSinPassword = {
      _id: nuevoUsuario._id,
      nombre: nuevoUsuario.nombre,
      cc: nuevoUsuario.cc,
      email: nuevoUsuario.email,
      role: nuevoUsuario.role,
    };

    return Response.json(usuarioSinPassword, { status: 201 });
  } catch (error) {
    console.error("Error al crear usuario:", error);
    return Response.json({ message: "Error del servidor" }, { status: 500 });
  }
}

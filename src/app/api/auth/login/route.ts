import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/database/models/User";

export async function POST(request: Request) {
  try {
    await connectDB();

    const { email, password } = await request.json();

    if (!email || !password) {
      return Response.json(
        { message: "Email y contraseña son obligatorios." },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email });

    if (!user) {
      return Response.json(
        { message: "Email o contraseña incorrectos." },
        { status: 401 }
      );
    }

    const passwordCorrecta = await bcrypt.compare(password, user.password);

    if (!passwordCorrecta) {
      return Response.json(
        { message: "Email o contraseña incorrectos." },
        { status: 401 }
      );
    }

    return Response.json({
      user: {
        nombre: user.nombre,
        email: user.email,
        role: user.role,
      },
      token: "logged-in",
    });
  } catch (error) {
    console.error("Error en login:", error);
    return Response.json({ message: "Error del servidor" }, { status: 500 });
  }
}

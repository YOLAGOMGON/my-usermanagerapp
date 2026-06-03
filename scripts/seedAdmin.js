/**
 * Script para crear el primer usuario administrador.
 *
 * Uso:
 *   1. Copia .env.example a .env.local y configura MONGODB_URI
 *   2. Ejecuta: npm run seed
 */
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

function cargarEnv() {
  const archivos = [".env.local", ".env"];

  for (const archivo of archivos) {
    const envPath = path.join(__dirname, "..", archivo);

    if (!fs.existsSync(envPath)) continue;

    const contenido = fs.readFileSync(envPath, "utf8");

    contenido.split("\n").forEach((linea) => {
      const [clave, ...resto] = linea.split("=");
      if (clave && resto.length > 0 && !clave.startsWith("#")) {
        process.env[clave.trim()] = resto.join("=").trim();
      }
    });
  }

  if (!process.env.MONGODB_URI) {
    console.error("No se encontró MONGODB_URI en .env.local o .env");
    process.exit(1);
  }
}

const UserSchema = new mongoose.Schema({
  nombre: String,
  cc: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["user", "admin"], default: "user" },
});

async function seed() {
  cargarEnv();

  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI no está definida en .env.local");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const User = mongoose.models.User || mongoose.model("User", UserSchema);

  const emailAdmin = "admin@example.com";
  const existe = await User.findOne({ email: emailAdmin });

  if (existe) {
    console.log("Ya existe un usuario admin con email:", emailAdmin);
    await mongoose.disconnect();
    return;
  }

  const password = "admin123";
  const passwordHasheada = await bcrypt.hash(password, 10);

  await User.create({
    nombre: "Administrador",
    cc: "1234567890",
    email: emailAdmin,
    password: passwordHasheada,
    role: "admin",
  });

  console.log("Usuario admin creado:");
  console.log("  Email:", emailAdmin);
  console.log("  Contraseña:", password);

  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

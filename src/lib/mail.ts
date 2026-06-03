import nodemailer from "nodemailer";

// Configuración simple para enviar correos con Gmail
export async function sendWelcomeEmail(
  email: string,
  nombre: string,
  password: string
) {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    console.warn("EMAIL_USER o EMAIL_PASS no están configurados. No se envió el correo.");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass,
    },
  });

  await transporter.sendMail({
    from: user,
    to: email,
    subject: "Bienvenido a User Manager",
    html: `
      <h2>Hola ${nombre},</h2>
      <p>Tu cuenta fue creada correctamente.</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Contraseña:</strong> ${password}</p>
      <p>Ya puedes iniciar sesión en la aplicación.</p>
    `,
  });
}

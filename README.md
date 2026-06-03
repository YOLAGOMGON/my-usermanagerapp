# User Manager App

Aplicación web de gestión de usuarios con autenticación, desarrollada con **Next.js**, **MongoDB** y **TypeScript**.

## Funcionalidades

- Login con email y contraseña
- Dashboard protegido para usuarios autenticados
- Panel de administración (solo rol `admin`) con CRUD de usuarios
- Componente reutilizable `UserCard` con estilos según el rol
- Email de bienvenida al crear usuarios (Nodemailer + Gmail)
- Contraseñas hasheadas con bcrypt

## Estructura del proyecto

```
src/
├── app/              # Páginas y rutas API (App Router)
├── components/       # UserCard, UserForm, LoginForm
├── context/          # AuthProvider (sesión en localStorage)
├── database/models/  # Modelo User con Mongoose
├── hooks/            # useAuth
├── lib/              # Conexión MongoDB y envío de emails
├── services/         # authService y userService
├── styles/           # Estilos globales
└── types/            # Tipos TypeScript
```

## Requisitos

- Node.js 18 o superior
- Cuenta en [MongoDB Atlas](https://cloud.mongodb.com)
- (Opcional) Cuenta Gmail para enviar correos de bienvenida

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env.local
# Edita .env.local con tus credenciales

# 3. Crear el primer usuario administrador
npm run seed

# 4. Iniciar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

**Credenciales del admin por defecto** (creadas con `npm run seed`):
- Email: `admin@example.com`
- Contraseña: `admin123`

## Variables de entorno

| Variable      | Descripción                              |
|---------------|------------------------------------------|
| `MONGODB_URI` | Cadena de conexión a MongoDB Atlas       |
| `EMAIL_USER`  | Correo Gmail para enviar emails          |
| `EMAIL_PASS`  | Contraseña de aplicación de Gmail        |

### Cómo obtener la contraseña de aplicación de Gmail

1. Activa la verificación en 2 pasos en tu cuenta Google
2. Ve a [Contraseñas de aplicación](https://myaccount.google.com/apppasswords)
3. Genera una contraseña para "Correo"
4. Usa esa contraseña en `EMAIL_PASS`

## Rutas de la aplicación

| Ruta             | Descripción                    |
|------------------|--------------------------------|
| `/login`         | Inicio de sesión               |
| `/dashboard`     | Panel del usuario (protegido)  |
| `/admin/users`   | CRUD de usuarios (solo admin)  |

## API Routes

| Método   | Ruta              | Descripción           |
|----------|-------------------|-----------------------|
| POST     | `/api/auth/login` | Autenticar usuario    |
| GET      | `/api/users`      | Listar usuarios       |
| POST     | `/api/users`      | Crear usuario         |
| PUT      | `/api/users/[id]` | Actualizar usuario    |
| DELETE   | `/api/users/[id]` | Eliminar usuario      |

## Autor del requerimiento

Yolanda Gómez

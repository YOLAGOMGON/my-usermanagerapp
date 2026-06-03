import dns from "dns";
import mongoose from "mongoose";

// Algunos proveedores de internet (como GPON) bloquean consultas DNS SRV.
// mongodb+srv:// las necesita, así que usamos DNS públicos como respaldo.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// En desarrollo, Next.js recarga el servidor muchas veces.
// Guardamos la conexión en una variable global para no abrir muchas conexiones.
type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cache: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

global.mongooseCache = cache;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("La variable MONGODB_URI no está definida en .env.local");
  }

  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri);
  }

  cache.conn = await cache.promise;
  return cache.conn;
}

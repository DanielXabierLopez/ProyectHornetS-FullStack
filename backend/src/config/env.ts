import dotenv from "dotenv";

// Lee el archivo .env y mete sus valores en process.env
dotenv.config({ quiet: true });

// Variables sin las que la aplicación no puede funcionar
const requiredVariables = ["DATABASE_URL", "JWT_SECRET"];

// Si falta alguna, paramos al arrancar con un mensaje claro
for (const name of requiredVariables) {
  if (!process.env[name]) {
    throw new Error(`Falta la variable de entorno ${name}. Revisa tu archivo .env`);
  }
}

// Una clave corta se puede adivinar: exigimos al menos 32 caracteres
if ((process.env.JWT_SECRET ?? "").length < 32) {
  throw new Error("JWT_SECRET debe tener al menos 32 caracteres. Revisa tu archivo .env");
}

// Objeto con los valores, para usarlo desde el resto del proyecto
export const env = {
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: process.env.DATABASE_URL ?? "",
  databaseSsl: process.env.DATABASE_SSL === "true",
  jwtSecret: process.env.JWT_SECRET ?? "",
  trustProxy: Number(process.env.TRUST_PROXY ?? 0),
  isProduction: process.env.NODE_ENV === "production",
  isTest: process.env.NODE_ENV === "test",
};

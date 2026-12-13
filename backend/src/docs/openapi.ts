// Descripción de la API en formato OpenAPI 3.0.
// Swagger UI la convierte en la página interactiva de /api/docs.
// Si añades o cambias un endpoint, actualízalo también aquí.

// Respuesta de error sencilla: { message }
const errorResponse = (description: string, example: string) => ({
  description,
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/ApiError" },
      example: { message: example },
    },
  },
});

// Respuesta de datos no válidos: { errors: [{ field, message }] }
const validationResponse = {
  description: "Datos no válidos (dice qué campo falla y por qué)",
  content: {
    "application/json": { schema: { $ref: "#/components/schemas/ValidationError" } },
  },
};

// Respuestas que se repiten en las rutas protegidas
const unauthorizedResponse = errorResponse(
  "No hay sesión, ha caducado o el usuario está desactivado",
  "Sesión no válida o caducada. Vuelve a iniciar sesión.",
);
const forbiddenResponse = errorResponse("La sesión no es de un administrador", "No tienes permiso para hacer esto.");
const serverErrorResponse = errorResponse("Error inesperado del servidor", "Error interno del servidor.");

// Respuesta con un usuario: { user }
const userResponse = (description: string) => ({
  description,
  content: {
    "application/json": {
      schema: {
        type: "object",
        properties: { user: { $ref: "#/components/schemas/User" } },
      },
    },
  },
});

export const openapi = {
  openapi: "3.0.3",
  info: {
    title: "API de hornet-app",
    version: "1.0.0",
    description:
      "API del MVP para el equipo de ventas de Hornetsecurity (Desafío de Tripulaciones).\n\n" +
      "**Cómo probar las rutas protegidas:** ejecuta primero `POST /api/auth/login` desde esta misma página. " +
      "La sesión se guarda en una cookie (`token`) que el navegador envía solo en las siguientes peticiones: " +
      "no hay que copiar ni pegar ningún token. Para salir, ejecuta `POST /api/auth/logout`.\n\n" +
      "El botón **Authorize** y los candados son solo informativos: no hace falta usarlos.\n\n" +
      "Las rutas de `/api/users` solo funcionan con un usuario administrador.",
  },
  servers: [{ url: "/", description: "Servidor actual" }],
  tags: [
    { name: "Estado", description: "Comprobación de que la API funciona" },
    { name: "Autenticación", description: "Entrar, salir y saber quién eres" },
    { name: "Usuarios", description: "Gestión de usuarios (solo administradores)" },
  ],
  paths: {
    "/api/health": {
      get: {
        tags: ["Estado"],
        summary: "Comprueba el servidor y la base de datos",
        description: "Ruta pública. Render la usa para saber si el servicio está vivo.",
        responses: {
          200: {
            description: "Servidor y base de datos funcionando",
            content: { "application/json": { example: { status: "ok", database: "connected" } } },
          },
          500: {
            description: "El servidor funciona pero no conecta con la base de datos",
            content: { "application/json": { example: { status: "error", database: "disconnected" } } },
          },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Autenticación"],
        summary: "Iniciar sesión",
        description:
          "Si el email y la contraseña son correctos, guarda la sesión en la cookie `token` " +
          "(httpOnly, Secure, SameSite=Strict, dura 2 horas). El token nunca va en el cuerpo de la respuesta.\n\n" +
          "Si falla el email, la contraseña o el usuario está desactivado, el mensaje es siempre el mismo, " +
          "para no revelar qué emails existen.\n\n" +
          "Máximo 10 intentos cada 15 minutos por IP.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", format: "email", maxLength: 254 },
                  password: { type: "string", minLength: 1, maxLength: 200 },
                },
              },
              example: { email: "admin@empresa.test", password: "tu-contraseña" },
            },
          },
        },
        responses: {
          200: {
            description: "Sesión iniciada. La respuesta incluye la cabecera Set-Cookie con el token.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    user: {
                      type: "object",
                      properties: {
                        id: { type: "integer", example: 1 },
                        email: { type: "string", example: "admin@empresa.test" },
                        role: { type: "string", enum: ["sales", "admin"], example: "admin" },
                      },
                    },
                  },
                },
              },
            },
          },
          400: validationResponse,
          401: errorResponse("Credenciales incorrectas o usuario desactivado", "Email o contraseña incorrectos."),
          429: errorResponse(
            "Demasiados intentos desde la misma IP",
            "Demasiados intentos. Espera unos minutos y vuelve a probar.",
          ),
          500: serverErrorResponse,
        },
      },
    },
    "/api/auth/logout": {
      post: {
        tags: ["Autenticación"],
        summary: "Cerrar sesión",
        description: "Borra la cookie de sesión. Necesita sesión.",
        security: [{ cookieAuth: [] }],
        responses: {
          204: { description: "Sesión cerrada (respuesta sin contenido)" },
          401: unauthorizedResponse,
          500: serverErrorResponse,
        },
      },
    },
    "/api/auth/me": {
      get: {
        tags: ["Autenticación"],
        summary: "Quién soy",
        description: "Devuelve el usuario de la sesión actual. La web la usa al cargar para saber si hay sesión.",
        security: [{ cookieAuth: [] }],
        responses: {
          200: userResponse("Usuario de la sesión"),
          401: unauthorizedResponse,
          500: serverErrorResponse,
        },
      },
    },
    "/api/users": {
      get: {
        tags: ["Usuarios"],
        summary: "Listar usuarios",
        description: "Devuelve todos los usuarios, activos e inactivos. Solo administradores.",
        security: [{ cookieAuth: [] }],
        responses: {
          200: {
            description: "Lista de usuarios",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { users: { type: "array", items: { $ref: "#/components/schemas/User" } } },
                },
              },
            },
          },
          401: unauthorizedResponse,
          403: forbiddenResponse,
          500: serverErrorResponse,
        },
      },
      post: {
        tags: ["Usuarios"],
        summary: "Crear un usuario",
        description:
          "Crea un vendedor (`sales`) o un administrador (`admin`). La contraseña se guarda cifrada con bcrypt. " +
          "Solo administradores.",
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password", "role"],
                properties: {
                  email: { type: "string", format: "email", maxLength: 254 },
                  password: {
                    type: "string",
                    minLength: 12,
                    description: "Mínimo 12 caracteres, con al menos una letra y un número",
                  },
                  role: { type: "string", enum: ["sales", "admin"] },
                },
              },
              example: { email: "vendedor@empresa.test", password: "ContraseñaSegura123", role: "sales" },
            },
          },
        },
        responses: {
          201: userResponse("Usuario creado"),
          400: validationResponse,
          401: unauthorizedResponse,
          403: forbiddenResponse,
          409: errorResponse("Ya existe un usuario con ese email", "Ese dato ya existe."),
          500: serverErrorResponse,
        },
      },
    },
    "/api/users/{id}": {
      patch: {
        tags: ["Usuarios"],
        summary: "Activar o desactivar un usuario",
        description:
          "Un usuario desactivado no puede entrar, y su sesión abierta deja de valer en la siguiente petición. " +
          "No te puedes desactivar a ti mismo. Solo administradores.",
        security: [{ cookieAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "Identificador del usuario",
            schema: { type: "integer", minimum: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["isActive"],
                properties: { isActive: { type: "boolean" } },
              },
              example: { isActive: false },
            },
          },
        },
        responses: {
          200: userResponse("Usuario actualizado"),
          400: {
            description: "Datos no válidos, o intento de desactivarte a ti mismo",
            content: {
              "application/json": {
                schema: {
                  oneOf: [
                    { $ref: "#/components/schemas/ValidationError" },
                    { $ref: "#/components/schemas/ApiError" },
                  ],
                },
                example: { message: "No puedes desactivar tu propio usuario." },
              },
            },
          },
          401: unauthorizedResponse,
          403: forbiddenResponse,
          404: errorResponse("No existe un usuario con ese id", "Usuario no encontrado."),
          500: serverErrorResponse,
        },
      },
    },
  },
  components: {
    securitySchemes: {
      // La sesión viaja en una cookie que pone el login: Swagger no necesita que pegues nada
      cookieAuth: { type: "apiKey", in: "cookie", name: "token" },
    },
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "integer", example: 2 },
          email: { type: "string", example: "vendedor@empresa.test" },
          role: { type: "string", enum: ["sales", "admin"], example: "sales" },
          isActive: { type: "boolean", example: true },
        },
      },
      ApiError: {
        type: "object",
        properties: { message: { type: "string" } },
      },
      ValidationError: {
        type: "object",
        properties: {
          errors: {
            type: "array",
            items: {
              type: "object",
              properties: {
                field: { type: "string", example: "email" },
                message: { type: "string", example: "El email no tiene un formato válido." },
              },
            },
          },
        },
      },
    },
  },
};

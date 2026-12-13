-- Esquema de la base de datos de hornet-app.
-- Se ejecuta una vez en pgAdmin (Query Tool) sobre la base de datos de la app.
-- De momento solo existe la tabla de usuarios: las tablas de empresas, leads y
-- campañas dependen de los datos que entregue Data Science.

-- Personas que pueden entrar en la aplicación (vendedores y administradores)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(254) NOT NULL UNIQUE CHECK (email = LOWER(email)),
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(10) NOT NULL DEFAULT 'sales' CHECK (role IN ('sales', 'admin')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

# hornet-app

Aplicación web para el equipo de ventas de Hornetsecurity: login de vendedores, mapa de España y gestión de usuarios.
Las secciones de escaneo, leads y campañas esperan los datos de Data Science.

Proyecto del Desafío de Tripulaciones (The Bridge, diciembre 2026). Reglas y especificaciones en [`sdd/`](sdd/README.md).

## Estructura
```
hornet-app/
├── backend/     API con Node + Express + TypeScript (PostgreSQL)
├── frontend/    Web con React + Vite + TypeScript
├── sdd/         Reglas y especificaciones del proyecto
└── docs/        Notas para Ciberseguridad
```

## Arrancar en local

**Necesitas:** Node 24 (`node -v`), PostgreSQL (por ejemplo en Docker) y pgAdmin.
Usa Chrome, Edge o Firefox: Safari no guarda la cookie de sesión en `localhost`.

### 1. Base de datos (pgAdmin)
1. En la base de datos `postgres` abre el **Query Tool** y ejecuta, **una a una**:
   ```sql
   CREATE USER hornet WITH PASSWORD 'elige-una-contrasena';
   CREATE DATABASE hornet_app OWNER hornet;
   ```
2. Abre el Query Tool sobre **`hornet_app`**, carga `backend/sql/schema.sql` (icono de carpeta) y ejecútalo con F5.

### 2. Backend
```bash
cd backend
npm ci                     # instala las versiones exactas del package-lock.json
cp .env.example .env       # y rellena DATABASE_URL y JWT_SECRET
npm run create-user -- tu-email@dominio.test admin   # crea el primer administrador
npm run dev                # API en http://localhost:3000
```

### 3. Frontend (otra terminal)
```bash
cd frontend
npm ci
npm run dev                # web en http://localhost:5173
```
Abre http://localhost:5173 y entra con el usuario del paso 2. Desde la pantalla **Usuarios** puedes crear vendedores.

## Documentación de la API (Swagger)
Con el backend arrancado, abre http://localhost:3000/api/docs (en Render: `https://<tu-servicio>.onrender.com/api/docs`).
Para probar las rutas protegidas, ejecuta primero `POST /api/auth/login` desde la propia página: la sesión se guarda en la cookie.
Si añades o cambias un endpoint, actualiza también `backend/src/docs/openapi.ts`.

## Comprobar que todo está bien
```bash
cd backend
npm run typecheck   # tipos del backend
npm test            # 19 tests de los módulos críticos (ver sdd/specs/tests.md)
cd ../frontend
npm run typecheck   # tipos del frontend
npm run build       # genera frontend/dist
```

## Desplegar en Render
1. **Base de datos:** New → PostgreSQL. Para ejecutar `schema.sql` y crear el primer admin desde tu ordenador, añade un momento tu IP en *Access Control*, usa la *External Database URL* (con `DATABASE_SSL=true`) y después **quita tu IP**.
2. **Web:** New → Web Service, desde este repositorio:
   - Build command: `cd frontend && npm ci --include=dev && npm run build && cd ../backend && npm ci --omit=dev`
   - Start command: `cd backend && npm start`
   - Variables: `NODE_ENV=production`, `DATABASE_URL` (*Internal Database URL*), `DATABASE_SSL=false`, `JWT_SECRET` (genera uno nuevo), `TRUST_PROXY=1`
   - Health check path: `/api/health`
3. El plan gratuito se duerme tras 15 minutos sin uso: abre la web un par de minutos antes de la presentación.

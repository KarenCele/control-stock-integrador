# Control de Stock (Proyecto Integrador Full-Stack)

Aplicación full-stack para gestión de inventario con control de stock mínimo, venta sin stock negativo y reposición de unidades.

## Estructura del proyecto

- `backend/`: API REST con Node.js, Express y Mongoose (ESM), con pruebas en Vitest y Supertest.
- `frontend/`: Interfaz web con React y Vite, con pruebas unitarias/de interfaz en Vitest y Testing Library.
- `docs/`: Documentación técnica (`api.md` y registro de prompts).

## Variables de entorno

En `backend/.env`:

```env
MONGODB_URI=tu_cadena_de_conexion_mongodb
PORT=3000
```

En `frontend/` (opcional, si el backend no corre en `http://localhost:3000/api/productos`):

```env
VITE_API_URL=http://localhost:3000/api/productos
```

## Ejecución local

### 1. Backend

```bash
cd backend
npm install
npm test
npm start
```

### 2. Frontend

```bash
cd frontend
npm install
npm test
npm run dev
```

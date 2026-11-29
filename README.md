# Control de Stock (Proyecto Integrador Full-Stack)

Aplicación full-stack para gestión de inventario con control de stock mínimo, venta sin stock negativo y reposición de unidades.

## Enlaces en producción

- **Frontend (Vercel):** https://control-stock-integrador.vercel.app
- **Backend API (Render):** https://control-stock-integrador.onrender.com
- **Repositorio:** https://github.com/KarenCele/control-stock-integrador

> Nota: En el plan gratuito de Render, la primera petición luego de un período de inactividad puede demorar unos segundos en despertar el servidor.

## Arquitectura y estructura del proyecto

- `backend/`: API REST con Node.js, Express y Mongoose (ESM), conectada a MongoDB Atlas, con pruebas en Vitest y Supertest.
- `frontend/`: Interfaz web con React y Vite, desplegada en Vercel, con pruebas unitarias/de interfaz en Vitest y Testing Library.
- `e2e/` (o pruebas de extremo a extremo): Suite de pruebas E2E con Playwright (`npm run test:e2e`).
- `docs/`: Documentación técnica (`api.md` y registro de prompts).

## Endpoints principales

- `GET /api/productos`: Lista todos los productos (`?bajoStock=true` o ruta equivalente para filtrar por stock mínimo).
- `POST /api/productos`: Crea un producto nuevo (`nombre`, `precio`, `stockInicial` / `stock`, `stockMinimo`).
- `PATCH /api/productos/:id/vender`: Descuenta stock validando que haya unidades suficientes.
- `PATCH /api/productos/:id/reponer`: Incrementa el stock disponible.

## Variables de entorno

### Backend (`backend/.env` / `backend/.env.example`)

```env
MONGODB_URI=tu_cadena_de_conexion_mongodb
PORT=3000
```

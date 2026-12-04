# Control de Stock (Proyecto Integrador Full-Stack)

Aplicación full-stack para gestión de inventario con control de stock mínimo, venta sin stock negativo y reposición de unidades.

## Enlaces del proyecto
- **Repositorio:** https://github.com/KarenCele/control-stock-integrador
- **Frontend (Vercel):** https://control-stock-integrador.vercel.app
- **Backend (Render):** https://control-stock-integrador.onrender.com
- **Tablero de Trello:** https://trello.com/invite/b/6b0b904e8d60bc35357283b2/ATTIc299a93773b4038c0788e0f53d9237110E675F04/control-de-stock-integrador

## Estructura del proyecto
- `backend/`: API REST con Node.js, Express y Mongoose (ESM), con pruebas en Vitest y Supertest.
- `frontend/`: Interfaz web con React y Vite, con pruebas unitarias/de interfaz en Vitest y Testing Library.
- `e2e/`: Pruebas end-to-end con Playwright.
- `docs/`: Documentación técnica (`api.md`, `prompts.md` y `reflexion.md`), más `CLAUDE.md` en la raíz con las reglas del proyecto.

## Variables de entorno
En `backend/.env` (ver `.env.example`):
```env
MONGODB_URI=tu_cadena_de_conexion_mongodb
PORT=3000
CORS_ORIGIN=http://localhost:5173

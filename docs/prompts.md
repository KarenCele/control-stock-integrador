## Prompt 1 — Plan del Backend (Control de Stock)

# Objetivo

Diseñar e implementar el backend completo de una aplicación de Control de stock (Opción B) con Node.js, Express y MongoDB (Mongoose), aplicando arquitectura por capas y pruebas de integración desde el inicio.

# Contexto

Stack: Node.js + Express + MongoDB (Mongoose), ESM. Testing con Vitest + supertest.
Estructura de carpetas: `backend/` con `routes/`, `controllers/`, `services/`, `models/` y middleware centralizado de errores.
Respetar todas las reglas de `CLAUDE.md` en la raíz del proyecto.

# Diseño de la API

Modelo `Producto`: `nombre` (String, obligatorio, trim), `precio` (Number, obligatorio, >= 0), `stock` (Number, obligatorio, >= 0), `stockMinimo` (Number, obligatorio, >= 0).
Endpoints requeridos:

1. `POST /api/productos` y `GET /api/productos`: crear y listar productos.
2. `PATCH /api/productos/:id/vender`: recibe `{ cantidad }`, descuenta `N` unidades sin quedar nunca en negativo; si no alcanza, responde `400` indicando el stock disponible.
3. `PATCH /api/productos/:id/reponer`: recibe `{ cantidad }`, suma `N` unidades (exige `cantidad > 0`).
4. `GET /api/productos/bajo-stock`: lista productos con `stock < stockMinimo`, ordenados por urgencia.
   Formato único: éxito `{ data }` y error `{ error: { code, message } }`, con códigos HTTP correctos (`200`, `201`, `400`, `404`, `500`) e ID inválido en `400`.

# Restricciones

1. Mostrame primero el plan completo (modelo, endpoints, archivos por capa, estrategia para aislar la base de datos en los tests y orden de implementación) y esperá mi aprobación antes de escribir código.
2. No agregues funcionalidades fuera de las historias ni toques `frontend/`.
3. Pedime permiso antes de instalar cualquier dependencia.
4. Si un test falla, no modifiques el test para que pase: corregí el código o explicame el diagnóstico antes de cambiar nada.
5. Sin secretos ni URLs fijas en el código: todo desde `.env` (con `.env.example` como guía).

# Formato de salida

Primero el plan detallado para revisar y aprobar. Después de mi aprobación, avanzar historia por historia mostrando tests en rojo, implementación en capas y tests en verde.

# Criterio de terminado

Todos los tests de integración del backend pasan en verde cubriendo los 3 endpoints de negocio y todos sus casos borde (venta exacta a 0, venta mayor al stock, cantidades <= 0, ID inválido o inexistente), con formato `{ data }` / `{ error: { code, message } }` y sin procesos abiertos.

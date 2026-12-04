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
---

## Orden de prompts principales
1. **Generar el prompt del backend (con ayuda de Claude):** expliqué la idea del control de stock y pedí preguntas antes de armar el prompt con sus cinco partes.
2. **Backend completo:** aprobación del plan e implementación por historia (`HU-01` a `HU-05`) con tests de integración.
3. **Documentar la API:** generación de `docs/api.md` a partir del código y los tests.
4. **Frontend completo:** componentes, servicios, estados de UI (bajo stock mínimo y errores) y tests.
5. **Tests end-to-end:** recorridos principales con Playwright.
6. **Deploy:** preparación del proyecto para publicación y variables de entorno (sin exponer valores reales).
7. **Corrección de validación:** rechazo de cantidades no enteras (`0`, negativas y decimales) y reejecución de tests.

## Prompt generado con ayuda de Claude

**Mi explicación inicial:**
> Quiero que me ayudes a escribir un prompt para Claude Code. Te explico la idea: tengo que hacer el backend de una app de control de stock (MERN) con tres reglas: vender sin quedar nunca en negativo, reponer solo cantidades mayores a 0 y listar los productos bajo el mínimo por urgencia. Antes de escribir el prompt, haceme las preguntas que necesites.

**Preguntas de Claude y mis respuestas:**
- **¿Qué significa «por urgencia»?** Menor proporción stock/mínimo primero.
- **¿Qué devuelve una venta sin stock suficiente?** Error 400 informando el stock disponible.
- **¿Las cantidades pueden ser decimales?** No: solo enteros mayores a 0.
- **¿Qué base usan los tests?** Una base en memoria, pidiendo permiso antes de instalar dependencias.

# Criterio de terminado

Todos los tests de integración del backend pasan en verde cubriendo los 3 endpoints de negocio y todos sus casos borde (venta exacta a 0, venta mayor al stock, cantidades <= 0, ID inválido o inexistente), con formato `{ data }` / `{ error: { code, message } }` y sin procesos abiertos.

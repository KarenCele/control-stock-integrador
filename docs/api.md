# Documentación de la API — Control de Stock

Base URL: `/api/productos`

Todas las respuestas exitosas devuelven `{ "data": ... }` y los errores devuelven `{ "error": { "code": "...", "message": "..." } }`.

## Endpoints

### 1. Crear producto

- **Método y ruta:** `POST /api/productos`
- **Body:** `{ "nombre": "Proteína 1kg", "precio": 45000, "stock": 10, "stockMinimo": 3 }`
- **Respuesta `201`:** producto creado dentro de `data`.
- **Errores:** `400 VALIDATION_ERROR` si faltan campos o hay valores negativos.

### 2. Listar todos los productos

- **Método y ruta:** `GET /api/productos`
- **Respuesta `200`:** arreglo de productos ordenados por creación dentro de `data`.

### 3. Registrar venta de N unidades

- **Método y ruta:** `PATCH /api/productos/:id/vender`
- **Body:** `{ "cantidad": 2 }`
- **Respuesta `200`:** producto con el stock actualizado (permite llegar a `0`).
- **Errores:** `400 INSUFFICIENT_STOCK` (informa stock disponible), `400 INVALID_QUANTITY` (`cantidad <= 0`), `400 INVALID_ID`, `404 PRODUCT_NOT_FOUND`.

### 4. Reponer N unidades

- **Método y ruta:** `PATCH /api/productos/:id/reponer`
- **Body:** `{ "cantidad": 5 }`
- **Respuesta `200`:** producto con el stock incrementado.
- **Errores:** `400 INVALID_QUANTITY` (`cantidad <= 0`), `400 INVALID_ID`, `404 PRODUCT_NOT_FOUND`.

### 5. Listar productos bajo stock mínimo

- **Método y ruta:** `GET /api/productos/bajo-stock`
- **Respuesta `200`:** productos con `stock < stockMinimo`, ordenados por urgencia (menor proporción respecto al mínimo primero).

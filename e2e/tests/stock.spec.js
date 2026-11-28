import { test, expect } from "../fixtures.js";

test.describe("Control de stock - recorridos principales", () => {
test("1. Listado vacío inicial y aparición al crear un producto", async ({ page }) => {
await page.goto("/");

await expect(page.getByText("No hay productos para mostrar.")).toBeVisible();

await page.getByPlaceholder("Nombre").fill("Crema hidratante");
await page.getByPlaceholder("Precio").fill("5000");
await page.getByPlaceholder("Stock inicial").fill("10");
await page.getByPlaceholder("Stock mínimo").fill("3");
await page.getByRole("button", { name: "Agregar producto" }).click();

await expect(page.getByText("Crema hidratante")).toBeVisible();
await expect(page.getByText("No hay productos para mostrar.")).toBeHidden();
});

test("2. Validación de error al crear inválido y luego alta válida", async ({ page }) => {
await page.goto("/");

await page.getByPlaceholder("Nombre").fill("   ");
await page.getByPlaceholder("Precio").fill("2500");
await page.getByPlaceholder("Stock inicial").fill("5");
await page.getByPlaceholder("Stock mínimo").fill("2");
await page.getByRole("button", { name: "Agregar producto" }).click();

await expect(page.getByRole("alert")).toBeVisible();

await page.getByPlaceholder("Nombre").fill("Producto válido");
await page.getByRole("button", { name: "Agregar producto" }).click();

await expect(page.getByText("Producto válido")).toBeVisible();
});

test("3. Reponer con cantidad mayor a 0 y rechazar cantidad inválida", async ({ page }) => {
await page.goto("/");

await page.getByPlaceholder("Nombre").fill("Sérum facial");
await page.getByPlaceholder("Precio").fill("8000");
await page.getByPlaceholder("Stock inicial").fill("4");
await page.getByPlaceholder("Stock mínimo").fill("2");
await page.getByRole("button", { name: "Agregar producto" }).click();
await expect(page.getByText("Sérum facial")).toBeVisible();

const fila = page.getByRole("row", { name: /Sérum facial/ });
const inputCantidad = fila.getByLabel("Cantidad para Sérum facial");

await inputCantidad.fill("6");
await fila.getByRole("button", { name: "Reponer" }).click();
await expect(fila.getByText("10", { exact: true })).toBeVisible();

await inputCantidad.fill("0");
await fila.getByRole("button", { name: "Reponer" }).click();
await expect(page.getByRole("alert")).toBeVisible();
await expect(fila.getByText("10", { exact: true })).toBeVisible();
});

test("4. Vender descontando stock y bloquear venta mayor al stock", async ({ page }) => {
await page.goto("/");

await page.getByPlaceholder("Nombre").fill("Tónico limpiador");
await page.getByPlaceholder("Precio").fill("4000");
await page.getByPlaceholder("Stock inicial").fill("5");
await page.getByPlaceholder("Stock mínimo").fill("1");
await page.getByRole("button", { name: "Agregar producto" }).click();
await expect(page.getByText("Tónico limpiador")).toBeVisible();

const fila = page.getByRole("row", { name: /Tónico limpiador/ });
const inputCantidad = fila.getByLabel("Cantidad para Tónico limpiador");

await inputCantidad.fill("2");
await fila.getByRole("button", { name: "Vender" }).click();
await expect(fila.getByText("3", { exact: true })).toBeVisible();

await inputCantidad.fill("10");
await fila.getByRole("button", { name: "Vender" }).click();
await expect(page.getByRole("alert")).toBeVisible();
await expect(fila.getByText("3", { exact: true })).toBeVisible();
});

test("5. Filtrar bajo stock mínimo y dejar de aparecer al reponer", async ({ page }) => {
await page.goto("/");

await page.getByPlaceholder("Nombre").fill("Protector solar");
await page.getByPlaceholder("Precio").fill("9000");
await page.getByPlaceholder("Stock inicial").fill("2");
await page.getByPlaceholder("Stock mínimo").fill("5");
await page.getByRole("button", { name: "Agregar producto" }).click();
await expect(page.getByText("Protector solar")).toBeVisible();

await page.getByRole("button", { name: "Solo bajo stock mínimo" }).click();
await expect(page.getByText("Protector solar")).toBeVisible();

const fila = page.getByRole("row", { name: /Protector solar/ });
await fila.getByLabel("Cantidad para Protector solar").fill("5");
await fila.getByRole("button", { name: "Reponer" }).click();

await expect(page.getByText("Protector solar")).toBeHidden();
});
});

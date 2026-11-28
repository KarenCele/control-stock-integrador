import { createRequire } from "node:module";

const require = createRequire(new URL("../../backend/package.json", import.meta.url));
const mongoose = require("mongoose");

export function assertE2EUri(uri) {
const dbName = new URL(uri).pathname.replace(/^\//, "");
if (!dbName.endsWith("-e2e")) {
throw new Error(`Rechazado: la base "${dbName}" no termina en "-e2e". No se limpia.`);
}
}

export async function limpiarBaseE2E(uri) {
assertE2EUri(uri);
const conn = await mongoose.createConnection(uri).asPromise();
try {
assertE2EUri(uri);
const colecciones = await conn.db.collections();
for (const c of colecciones) await c.deleteMany({});
} finally {
await conn.close();
}
}

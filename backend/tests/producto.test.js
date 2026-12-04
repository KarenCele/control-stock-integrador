import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app.js";
import Producto from "../src/models/producto.model.js";

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
}, 120000);

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

beforeEach(async () => {
  await Producto.deleteMany({});
});

describe("API de Control de Stock - Productos", () => {
  it("crea y lista productos con formato { data }", async () => {
    const resCreate = await request(app)
      .post("/api/productos")
      .send({
        nombre: "Proteína Whey 1kg",
        precio: 45000,
        stock: 10,
        stockMinimo: 3,
      });

    expect(resCreate.status).toBe(201);
    expect(resCreate.body.data).toMatchObject({
      nombre: "Proteína Whey 1kg",
      precio: 45000,
      stock: 10,
      stockMinimo: 3,
    });

    const resList = await request(app).get("/api/productos");
    expect(resList.status).toBe(200);
    expect(Array.isArray(resList.body.data)).toBe(true);
    expect(resList.body.data).toHaveLength(1);
  });

  it("descuenta stock al vender N unidades y permite vender exactamente todo quedando en 0", async () => {
    const { body } = await request(app)
      .post("/api/productos")
      .send({ nombre: "Creatina 300g", precio: 25000, stock: 5, stockMinimo: 2 });

    const id = body.data._id;

    const ventaParcial = await request(app)
      .patch(`/api/productos/${id}/vender`)
      .send({ cantidad: 2 });

    expect(ventaParcial.status).toBe(200);
    expect(ventaParcial.body.data.stock).toBe(3);

    const ventaExacta = await request(app)
      .patch(`/api/productos/${id}/vender`)
      .send({ cantidad: 3 });

    expect(ventaExacta.status).toBe(200);
    expect(ventaExacta.body.data.stock).toBe(0);
  });

  it("rechaza venta si supera el stock disponible e informa el stock disponible", async () => {
    const { body } = await request(app)
      .post("/api/productos")
      .send({ nombre: "Barra Proteica", precio: 2500, stock: 4, stockMinimo: 2 });

    const res = await request(app)
      .patch(`/api/productos/${body.data._id}/vender`)
      .send({ cantidad: 6 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
    expect(res.body.error.message).toContain("4");
  });

  it("repone N unidades cuando cantidad > 0 y rechaza cantidad <= 0", async () => {
    const { body } = await request(app)
      .post("/api/productos")
      .send({ nombre: "Shaker", precio: 6000, stock: 2, stockMinimo: 5 });

    const id = body.data._id;

    const resOk = await request(app)
      .patch(`/api/productos/${id}/reponer`)
      .send({ cantidad: 8 });

    expect(resOk.status).toBe(200);
    expect(resOk.body.data.stock).toBe(10);

    const resCero = await request(app)
      .patch(`/api/productos/${id}/reponer`)
      .send({ cantidad: 0 });

    expect(resCero.status).toBe(400);
    expect(resCero.body.error).toBeDefined();
  });

  it("lista productos bajo stock mínimo ordenados por urgencia", async () => {
    // Producto A: stock 5, mínimo 6 -> faltan 1 (ratio 5/6)
    await request(app)
      .post("/api/productos")
      .send({ nombre: "Avena", precio: 3000, stock: 5, stockMinimo: 6 });

    // Producto B: stock 1, mínimo 10 -> faltan 9 (ratio 0.1, más urgente)
    await request(app)
      .post("/api/productos")
      .send({ nombre: "Glutamina", precio: 18000, stock: 1, stockMinimo: 10 });

    // Producto C: stock 10, mínimo 5 -> no está bajo mínimo
    await request(app)
      .post("/api/productos")
      .send({ nombre: "Multivitamínico", precio: 12000, stock: 10, stockMinimo: 5 });

    const res = await request(app).get("/api/productos/bajo-stock");

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(2);
    expect(res.body.data[0].nombre).toBe("Glutamina");
    expect(res.body.data[1].nombre).toBe("Avena");
  });

  it("responde 400 ante ID inválido y 404 ante ID inexistente", async () => {
    const resInvalido = await request(app)
      .patch("/api/productos/id-no-valido/vender")
      .send({ cantidad: 1 });

    expect(resInvalido.status).toBe(400);
    expect(resInvalido.body.error).toBeDefined();

    const idInexistente = new mongoose.Types.ObjectId().toString();
    const resInexistente = await request(app)
      .patch(`/api/productos/${idInexistente}/vender`)
      .send({ cantidad: 1 });

    expect(resInexistente.status).toBe(404);
    expect(resInexistente.body.error).toBeDefined();
  });

  it("rechaza venta con cantidad cero o negativa", async () => {
    const { body } = await request(app)
      .post("/api/productos")
      .send({ nombre: "Colágeno", precio: 15000, stock: 5, stockMinimo: 2 });

    const id = body.data._id;

    const resCero = await request(app)
      .patch(`/api/productos/${id}/vender`)
      .send({ cantidad: 0 });

    expect(resCero.status).toBe(400);
    expect(resCero.body.error).toBeDefined();

    const resNegativo = await request(app)
      .patch(`/api/productos/${id}/vender`)
      .send({ cantidad: -2 });

    expect(resNegativo.status).toBe(400);
    expect(resNegativo.body.error).toBeDefined();
  });

  it("rechaza venta o reposición con cantidad decimal", async () => {
    const { body } = await request(app)
      .post("/api/productos")
      .send({ nombre: "Glutamina 300g", precio: 18000, stock: 5, stockMinimo: 2 });

    const id = body.data._id;

    const resVentaDecimal = await request(app)
      .patch(`/api/productos/${id}/vender`)
      .send({ cantidad: 2.5 });

    expect(resVentaDecimal.status).toBe(400);
    expect(resVentaDecimal.body.error).toBeDefined();

    const resReponerDecimal = await request(app)
      .patch(`/api/productos/${id}/reponer`)
      .send({ cantidad: 1.5 });

    expect(resReponerDecimal.status).toBe(400);
    expect(resReponerDecimal.body.error).toBeDefined();
  });
});

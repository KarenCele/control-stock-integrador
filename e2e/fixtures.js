import { test as base, expect } from "@playwright/test";
import { E2E_MONGODB_URI } from "./playwright.config.js";
import { limpiarBaseE2E } from "./helpers/db.js";

export const test = base.extend({
baseLimpia: [
async ({}, use) => {
  await limpiarBaseE2E(E2E_MONGODB_URI);
  await use();
},
{ auto: true },
],
});
export { expect };

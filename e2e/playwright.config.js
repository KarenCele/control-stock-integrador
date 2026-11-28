import { defineConfig, devices } from "@playwright/test";

const BACKEND_PORT = 3101;
const FRONTEND_PORT = 5174;
export const E2E_MONGODB_URI = "mongodb://127.0.0.1:27017/control-stock-e2e";

export default defineConfig({
testDir: "./tests",
fullyParallel: false,
workers: 1,
retries: 0,
reporter: [["list"], ["html", { open: "never" }]],
use: {
baseURL: `http://localhost:${FRONTEND_PORT}`,
trace: "on-first-retry",
screenshot: "only-on-failure",
},
projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
webServer: [
{
  command: "node src/server.js",
  cwd: "../backend",
  url: `http://localhost:${BACKEND_PORT}/api/productos`,
  reuseExistingServer: false,
  env: {
    PORT: String(BACKEND_PORT),
    MONGODB_URI: E2E_MONGODB_URI,
    NODE_ENV: "test",
  },
},
{
  command: `npm run dev -- --port ${FRONTEND_PORT} --strictPort`,
  cwd: "../frontend",
  url: `http://localhost:${FRONTEND_PORT}`,
  reuseExistingServer: false,
  env: {
    VITE_API_URL: `http://localhost:${BACKEND_PORT}/api/productos`,
  },
},
],
});

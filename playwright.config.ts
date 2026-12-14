import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:4186"
export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL || "chrome",
    viewport: { width: 1366, height: 900 },
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4186 --strictPort",
    url: baseURL,
  },
  workers: 2,
  fullyParallel: true,
  reporter: "line",
})

// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom", // 👈 this gives you document/window
    globals: true,        // optional: allows using describe/it/expect without imports
    setupFiles: "./src/test/setup.js", // we’ll create this next
  },
});

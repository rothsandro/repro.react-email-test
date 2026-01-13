import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["emails/**/*.test.tsx"],
    environment: "happy-dom",
  },
});

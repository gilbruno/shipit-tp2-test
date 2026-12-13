import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**"],
      exclude: ["src/server.ts", "src/pg-tasks.ts", "src/**/*.test.ts"],
      reporter: ["text", "html"],
      thresholds: { lines: 80 },
    },
  },
});

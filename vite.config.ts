import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      // pi.on/registerCommand take these methods as plain closures with no `this`.
      "typescript/unbound-method": "off",
    },
    options: { typeAware: true, typeCheck: true },
  },
});

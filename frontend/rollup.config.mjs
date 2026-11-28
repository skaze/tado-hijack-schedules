import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/card.ts",
  output: {
    file: "../custom_components/tado_hijack_schedules/frontend/heating-schedule-card.js",
    format: "es",
    banner: "/* tado-hijack-schedule-card · built from frontend/src · do not edit */",
  },
  plugins: [
    resolve(),
    typescript({ compilerOptions: { noEmit: false, allowImportingTsExtensions: true, rewriteRelativeImportExtensions: true } }),
    terser({ format: { comments: /tado-hijack-schedule-card/ } }),
  ],
};

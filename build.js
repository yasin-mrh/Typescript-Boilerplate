import * as esbuild from "esbuild";

await esbuild.build({
    entryPoints: ["src/index.ts"],
    outfile: "dist/index.js",
    bundle: true,
    platform: "node",
    target: "node24",
    packages: "external",
    format: "esm",
});

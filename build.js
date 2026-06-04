import * as esbuild from "esbuild";

await esbuild.build({
    entryPoints: ["src/server.ts"],
    outfile: "dist/server.js",
    bundle: true,
    platform: "node",
    target: "node24",
    packages: "external",
    format: "esm",
});

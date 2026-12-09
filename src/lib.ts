// oxlint-disable-next-line typescript/triple-slash-reference -- ambient .wasm module type must ship alongside this file for consumers
/// <reference path="./wasm-module.d.ts" />
import init, { add } from "../pkg/flowscripter_template_bun_wasm_rust_library.js";
import wasmPath from "../pkg/flowscripter_template_bun_wasm_rust_library_bg.wasm";

// Bun's file loader turns the import into an absolute path under the Bun runtime and into a path
// relative to the bundle under `bun build --target browser`, so resolving it against
// import.meta.url gives a file: URL or an http(s): URL beside the bundle, both of which fetch reads.
// On Windows Bun gives a drive path such as D:\x.wasm, which URL would parse as a "d:" scheme.
const wasmUrl = /^[A-Za-z]:[\\/]/.test(wasmPath)
  ? `file:///${wasmPath.replaceAll("\\", "/")}`
  : new URL(wasmPath, import.meta.url);
const wasmBytes = await fetch(wasmUrl).then((response) => response.arrayBuffer());

/**
 * Adds 3 and 3 and logs the result as "World 6"
 */
export async function world(): Promise<void> {
  await init({ module_or_path: wasmBytes });

  console.info(`World ${add(3, 3)}`);
}

# template-bun-wasm-rust-library

[![version](https://raw.githubusercontent.com/flowscripter/template-bun-wasm-rust-library/badges/version.svg)](https://github.com/flowscripter/template-bun-wasm-rust-library/releases)
[![build](https://github.com/flowscripter/template-bun-wasm-rust-library/actions/workflows/release-bun-wasm-rust-library.yml/badge.svg?branch=main)](https://github.com/flowscripter/template-bun-wasm-rust-library/actions/workflows/release-bun-wasm-rust-library.yml)
[![coverage](https://raw.githubusercontent.com/flowscripter/template-bun-wasm-rust-library/badges/coverage.svg)](https://github.com/flowscripter/template-bun-wasm-rust-library/actions/workflows/release-bun-wasm-rust-library.yml?query=branch%3Amain)
[![docs](https://raw.githubusercontent.com/flowscripter/template-bun-wasm-rust-library/badges/docs.svg)](https://flowscripter.github.io/template-bun-wasm-rust-library/index.html)
[![license](https://raw.githubusercontent.com/flowscripter/template-bun-wasm-rust-library/badges/license.svg)](https://github.com/flowscripter/template-bun-wasm-rust-library/blob/main/LICENSE)

> Project template for a Rust library compiled to WASM exposed as a Bun module.

## Template Usage

Create a new Bun project using this as a template:

`bun create @flowscripter/template-bun-wasm-rust-library`

## Bun Module Usage

Add the module:

`bun add @flowscripter/template-bun-wasm-rust-library`

Use the module:

```typescript
import { world } from "@flowscripter/template-bun-wasm-rust-library";

world();
```

## Development

Install [wasm-pack](https://rustwasm.github.io/wasm-pack/):

`cargo install wasm-pack`

Install dependencies:

`bun install`

Build WASM/JS/types (produces `dist/` for Node.js and TypeScript consumers; Bun uses raw source directly):

`bun run build`

Build JS/types (produces `dist/` for Node.js and TypeScript consumers; Bun uses raw source directly):

`bun run build`

Test:

`cargo test && bun test`

Test with coverage (CI merges the Rust and Bun line coverage and requires at least 80% in total and on the lines a PR adds; `bunfig.toml` leaves the wasm-bindgen glue in `pkg/` out of the Bun report because it is generated code):

`bun test --coverage`

Format:

`bunx oxfmt`

Lint:

`cargo fmt && bunx oxlint index.ts src/ tests/`

Generate HTML API documentation:

`bunx typedoc index.ts`

## Documentation

### Overview

Sample mermaid diagram to test rendering in markdown:

```mermaid
classDiagram
    Foo <|-- Bar
```

### API

Link to auto-generated API docs:

[API Documentation](https://flowscripter.github.io/template-bun-wasm-rust-library/index.html)

## Design Records

- [Architecture decision records](design/adr/) for decisions specific to this repo
- [Change specs and plans](design/changes/) from the agentic development workflow

## License

MIT © Flowscripter

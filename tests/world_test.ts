import { afterEach, describe, expect, spyOn, test } from "bun:test";
import { world } from "../src/lib.ts";

describe("World Tests", () => {
  const info = spyOn(console, "info");

  afterEach(() => {
    info.mockClear();
  });

  test("logs the sum computed by the WASM module", async () => {
    await world();
    expect(info).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith("World 6");
  });

  test("can be called again after the WASM module is initialised", async () => {
    await world();
    await world();
    expect(info).toHaveBeenCalledTimes(2);
    expect(info.mock.calls).toEqual([["World 6"], ["World 6"]]);
  });
});

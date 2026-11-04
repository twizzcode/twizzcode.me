import assert from "node:assert/strict"

import { isWebp } from "./r2"

assert.equal(
  isWebp(
    new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50])
  ),
  true
)
assert.equal(isWebp(new TextEncoder().encode("not a webp file")), false)

import assert from "node:assert/strict"

import { aboutParagraphs } from "./about"

assert.deepEqual(
  aboutParagraphs(" First paragraph. \n\n\n Second paragraph. "),
  ["First paragraph.", "Second paragraph."]
)

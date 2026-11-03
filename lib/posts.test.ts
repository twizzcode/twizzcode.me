import assert from "node:assert/strict"

import { slugifyPostTitle, validPostSlug } from "./posts"
import { normalizePostContent, validPostContent } from "./post-content"

assert.equal(validPostSlug("my-first-post-2"), true)
for (const slug of ["My Post", "-post", "post-", "post--draft", ""]) {
  assert.equal(validPostSlug(slug), false, `expected invalid slug: ${slug}`)
}

assert.equal(validPostContent(normalizePostContent("Hello world")), true)
assert.equal(validPostContent(normalizePostContent("")), false)
assert.equal(validPostContent("not JSON"), false)
assert.equal(slugifyPostTitle("  Belajar Next.js: Bagian 1!  "), "belajar-next-js-bagian-1")
assert.equal(slugifyPostTitle(""), "post")

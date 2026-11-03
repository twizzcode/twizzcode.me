type LexicalNode = {
  type?: unknown
  text?: unknown
  children?: unknown
}

export function plainTextToLexicalJson(content: string) {
  return JSON.stringify({
    root: {
      children: content.split(/\n\s*\n/).map((paragraph) => ({
        children: [
          {
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: paragraph,
            type: "text",
            version: 1,
          },
        ],
        direction: null,
        format: "",
        indent: 0,
        type: "paragraph",
        version: 1,
      })),
      direction: null,
      format: "",
      indent: 0,
      type: "root",
      version: 1,
    },
  })
}

export function normalizePostContent(content: string) {
  try {
    const parsed = JSON.parse(content) as { root?: LexicalNode }
    if (parsed.root?.type === "root" && Array.isArray(parsed.root.children)) {
      return content
    }
  } catch {
    // Existing posts used plain text before rich text editing.
  }
  return plainTextToLexicalJson(content)
}

function nodeHasContent(node: unknown): boolean {
  if (!node || typeof node !== "object") return false
  const value = node as LexicalNode
  if (value.type === "text" && typeof value.text === "string") {
    return value.text.trim().length > 0
  }
  return Array.isArray(value.children) && value.children.some(nodeHasContent)
}

export function validPostContent(content: string) {
  if (!content || content.length > 1_000_000) return false
  try {
    const parsed = JSON.parse(content) as { root?: LexicalNode }
    return (
      parsed.root?.type === "root" &&
      Array.isArray(parsed.root.children) &&
      parsed.root.children.some(nodeHasContent)
    )
  } catch {
    return false
  }
}

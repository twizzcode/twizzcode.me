"use client"

import { useMemo } from "react"
import { defineExtension } from "lexical"
import { CheckListExtension, ListExtension } from "@lexical/list"
import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import { RichTextExtension } from "@lexical/rich-text"

import { LinkExtension } from "@/components/editor/extensions/link"
import { ContentEditable } from "@/components/editor/plugins/content-editable"
import { LanguageProvider } from "@/components/editor/plugins/i18n-plugin"
import { editorTheme } from "@/components/editor/theme"
import { normalizePostContent } from "@/lib/post-content"

export function RichTextContent({ content }: { content: string }) {
  const value = normalizePostContent(content)
  const extension = useMemo(
    () =>
      defineExtension({
        name: "post-content",
        namespace: "post-editor",
        editable: false,
        theme: editorTheme,
        $initialEditorState: value,
        dependencies: [RichTextExtension, ListExtension, CheckListExtension, LinkExtension],
      }),
    [value]
  )

  return (
    <LanguageProvider>
      <LexicalExtensionComposer extension={extension} contentEditable={null}>
        <ContentEditable className="text-base leading-8" />
      </LexicalExtensionComposer>
    </LanguageProvider>
  )
}

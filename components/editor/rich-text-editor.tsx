"use client"

import { useMemo, useRef } from "react"
import { defineExtension } from "lexical"
import { HistoryExtension } from "@lexical/history"
import { CheckListExtension, ListExtension } from "@lexical/list"
import { LexicalExtensionComposer } from "@lexical/react/LexicalExtensionComposer"
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin"
import { RichTextExtension } from "@lexical/rich-text"

import { FormatStateExtension } from "@/components/editor/extensions/format-state"
import { LinkExtension } from "@/components/editor/extensions/link"
import { ShortcutsExtension } from "@/components/editor/extensions/shortcuts"
import { ContentEditable } from "@/components/editor/plugins/content-editable"
import { LinkEditorPlugin } from "@/components/editor/plugins/floating/link-editor-plugin"
import { LanguageProvider } from "@/components/editor/plugins/i18n-plugin"
import { BlockFormatToolbarPlugin } from "@/components/editor/plugins/toolbar/block-format-toolbar-plugin"
import { ElementFormatToolbarPlugin } from "@/components/editor/plugins/toolbar/element-format-toolbar-plugin"
import { HistoryToolbarPlugin } from "@/components/editor/plugins/toolbar/history-toolbar-plugin"
import { LinkToolbarPlugin } from "@/components/editor/plugins/toolbar/link-toolbar-plugin"
import { TextFormatToolbarPlugin } from "@/components/editor/plugins/toolbar/text-format-toolbar-plugin"
import { Toolbar } from "@/components/editor/plugins/toolbar/toolbar-plugin"
import { editorTheme } from "@/components/editor/theme"
import { TooltipProvider } from "@/components/ui/tooltip"
import { normalizePostContent } from "@/lib/post-content"

export function RichTextEditor({
  name,
  initialValue,
  onChange,
}: {
  name: string
  initialValue: string
  onChange?: (value: string) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const value = normalizePostContent(initialValue)
  const extension = useMemo(
    () =>
      defineExtension({
        name: "post-editor",
        namespace: "post-editor",
        theme: editorTheme,
        $initialEditorState: value,
        dependencies: [
          RichTextExtension,
          HistoryExtension,
          ListExtension,
          CheckListExtension,
          LinkExtension,
          FormatStateExtension,
          ShortcutsExtension,
        ],
      }),
    [value]
  )

  return (
    <LanguageProvider>
      <TooltipProvider>
        <LexicalExtensionComposer extension={extension} contentEditable={null}>
          <div className="overflow-hidden rounded-lg border bg-background focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
            <Toolbar>
              <HistoryToolbarPlugin />
              <BlockFormatToolbarPlugin />
              <TextFormatToolbarPlugin formats="basic" />
              <LinkToolbarPlugin />
              <ElementFormatToolbarPlugin formats="basic" />
            </Toolbar>
            <div className="relative min-h-72">
              <ContentEditable
                variant="toolbar"
                className="min-h-72 text-base leading-7"
                placeholder={{ en: "Write post content..." }}
              />
            </div>
          </div>
          <LinkEditorPlugin />
          <input ref={inputRef} type="hidden" name={name} defaultValue={value} />
          <OnChangePlugin
            onChange={(editorState) => {
              const serialized = JSON.stringify(editorState.toJSON())
              if (inputRef.current) {
                inputRef.current.value = serialized
              }
              onChange?.(serialized)
            }}
          />
        </LexicalExtensionComposer>
      </TooltipProvider>
    </LanguageProvider>
  )
}

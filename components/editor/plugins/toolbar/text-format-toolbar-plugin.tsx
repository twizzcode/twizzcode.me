import type { ReactNode } from "react";

import { FORMAT_TEXT_COMMAND, type TextFormatType } from "lexical";

import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useLexicalEditable } from "@lexical/react/useLexicalEditable";

import { useFormatStateValue } from "@/components/editor/extensions/format-state";
import type { Locale } from "@/components/editor/locales";
import { useTranslation } from "@/components/editor/plugins/i18n-plugin";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { IconBold, IconItalic, IconUnderline, IconStrikethrough, IconHighlight, IconCode, IconSubscript, IconSuperscript, IconLetterCaseUpper, IconLetterCaseLower, IconLetterCase } from "@tabler/icons-react";

const FORMAT_GROUPS: {
  format: TextFormatType;
  labelKey: keyof Locale;
  icon: ReactNode;
}[][] = [
  [
    {
      format: "bold",
      labelKey: "bold",
      icon: (
        <IconBold
        />
      ),
    },
    {
      format: "italic",
      labelKey: "italic",
      icon: (
        <IconItalic
        />
      ),
    },
    {
      format: "underline",
      labelKey: "underline",
      icon: (
        <IconUnderline
        />
      ),
    },
    {
      format: "strikethrough",
      labelKey: "strikethrough",
      icon: (
        <IconStrikethrough
        />
      ),
    },
  ],
  [
    {
      format: "highlight",
      labelKey: "highlight",
      icon: (
        <IconHighlight
        />
      ),
    },
    {
      format: "code",
      labelKey: "inlineCode",
      icon: (
        <IconCode
        />
      ),
    },
  ],
  [
    {
      format: "subscript",
      labelKey: "subscript",
      icon: (
        <IconSubscript
        />
      ),
    },
    {
      format: "superscript",
      labelKey: "superscript",
      icon: (
        <IconSuperscript
        />
      ),
    },
  ],
  [
    {
      format: "uppercase",
      labelKey: "uppercase",
      icon: (
        <IconLetterCaseUpper
        />
      ),
    },
    {
      format: "lowercase",
      labelKey: "lowercase",
      icon: (
        <IconLetterCaseLower
        />
      ),
    },
    {
      format: "capitalize",
      labelKey: "titleCase",
      icon: (
        <IconLetterCase
        />
      ),
    },
  ],
];

function FormatToggleGroup({
  items,
}: {
  items: (typeof FORMAT_GROUPS)[number];
}) {
  const [editor] = useLexicalComposerContext();
  const { t } = useTranslation();
  const formats = useFormatStateValue("formats");
  const isEditable = useLexicalEditable();
  return (
    <ToggleGroup
      multiple
      variant="outline"
      size="sm"
      spacing={0}
      disabled={!isEditable}
      value={formats}
      onValueChange={(value) => {
        const next = new Set(value as TextFormatType[]);
        for (const { format } of items) {
          if (next.has(format) !== formats.includes(format)) {
            editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
          }
        }
      }}
    >
      {items.map(({ format, labelKey, icon }) => (
        <Tooltip key={format}>
          <TooltipTrigger
            render={
              <ToggleGroupItem value={format} aria-label={t[labelKey]}>
                {icon}
              </ToggleGroupItem>
            }
          />
          <TooltipContent>{t[labelKey]}</TooltipContent>
        </Tooltip>
      ))}
    </ToggleGroup>
  );
}

export function TextFormatToolbarPlugin({
  formats = "all",
}: {
  formats?: "basic" | "all";
}) {
  const groups =
    formats === "basic" ? FORMAT_GROUPS.slice(0, 1) : FORMAT_GROUPS;
  return (
    <>
      {groups.map((items, groupIndex) => (
        <FormatToggleGroup key={groupIndex} items={items} />
      ))}
    </>
  );
}

"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog } from "@base-ui/react/dialog"
import {
  IconBrandInstagram,
  IconBrandTelegram,
  IconBrandThreads,
  IconBrandWhatsapp,
  IconCheck,
  IconCopy,
  IconShare3,
  IconX,
} from "@tabler/icons-react"
import { useState } from "react"

export function ShareButton({
  title,
  type,
}: {
  title: string
  type: "post" | "project"
}) {
  const [url, setUrl] = useState("")
  const [copied, setCopied] = useState(false)

  function handleOpenChange(open: boolean) {
    if (open) setUrl(window.location.href)
    setCopied(false)
  }

  async function copyLink() {
    await navigator.clipboard.writeText(url)
    setCopied(true)
  }

  async function shareInstagram() {
    if (navigator.share) {
      await navigator.share({ title, url })
      return
    }

    await copyLink()
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer")
  }

  const encodedUrl = encodeURIComponent(url)
  const encodedText = encodeURIComponent(title)

  return (
    <Dialog.Root onOpenChange={handleOpenChange}>
      <Dialog.Trigger render={<Button variant="outline" />}>
        <IconShare3 aria-hidden="true" />
        Share
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Popup className="relative w-full max-w-md rounded-xl border bg-background p-5 text-foreground shadow-xl transition-all data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <Dialog.Title className="text-lg font-semibold">
              Share this {type}
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-muted-foreground">
              Share {title} with others.
            </Dialog.Description>
            <Dialog.Close
              className="absolute top-4 right-4 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              aria-label="Close"
            >
              <IconX className="size-4" aria-hidden="true" />
            </Dialog.Close>

            <div className="mt-5 grid grid-cols-4 gap-3">
              <a
                href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 rounded-lg border p-3 text-xs font-medium transition-colors hover:bg-muted"
              >
                <IconBrandWhatsapp className="size-6" aria-hidden="true" />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={shareInstagram}
                className="flex flex-col items-center gap-2 rounded-lg border p-3 text-xs font-medium transition-colors hover:bg-muted"
              >
                <IconBrandInstagram className="size-6" aria-hidden="true" />
                Instagram
              </button>
              <a
                href={`https://www.threads.net/intent/post?text=${encodedText}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 rounded-lg border p-3 text-xs font-medium transition-colors hover:bg-muted"
              >
                <IconBrandThreads className="size-6" aria-hidden="true" />
                Threads
              </a>
              <a
                href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 rounded-lg border p-3 text-xs font-medium transition-colors hover:bg-muted"
              >
                <IconBrandTelegram className="size-6" aria-hidden="true" />
                Telegram
              </a>
            </div>

            <div className="mt-5 flex gap-2">
              <Input value={url} readOnly aria-label="Share link" />
              <Button type="button" variant="outline" onClick={copyLink}>
                {copied ? (
                  <IconCheck aria-hidden="true" />
                ) : (
                  <IconCopy aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

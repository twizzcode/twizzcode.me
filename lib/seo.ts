import type { Metadata } from "next"

export const siteName = "Twizzcode"
export const siteTitle = "Twizzcode | Muhammad Yafi' Taqiyuddin"
export const siteDescription =
  "Portfolio of Muhammad Yafi' Taqiyuddin, a software engineer building modern web and mobile applications."
export const siteUrl = new URL(
  process.env.SITE_URL?.trim() || "https://twizzcode.me"
)

export function createPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  absoluteTitle = false,
}: {
  title: string
  description: string
  path: string
  image?: string | null
  type?: "website" | "article"
  absoluteTitle?: boolean
}): Metadata {
  const useAbsoluteTitle =
    absoluteTitle || title.toLocaleLowerCase() === siteName.toLocaleLowerCase()
  const socialTitle = useAbsoluteTitle ? title : `${title} | ${siteName}`
  const images = image && !image.startsWith("data:") ? [image] : undefined

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName,
      locale: "en_US",
      type,
      images,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images,
    },
  }
}

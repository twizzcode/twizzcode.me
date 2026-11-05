import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3"

const MAX_WEBP_SIZE = 1_500_000

function requiredEnv(name: string) {
  const value = process.env[name]?.trim()
  if (!value) throw new Error(`R2 configuration missing: ${name}`)
  return value
}

export function isWebp(bytes: Uint8Array) {
  return (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.subarray(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.subarray(8, 12)) === "WEBP"
  )
}

export async function uploadWebp(
  folder: "posts" | "projects" | "achievements" | "about",
  file: File
) {
  if (
    file.type !== "image/webp" ||
    file.size === 0 ||
    file.size > MAX_WEBP_SIZE
  ) {
    throw new Error("Upload must be a WebP image no larger than 1.5 MB.")
  }

  const bytes = new Uint8Array(await file.arrayBuffer())
  if (!isWebp(bytes))
    throw new Error("Uploaded file is not a valid WebP image.")

  const accountId = requiredEnv("R2_ACCOUNT_ID")
  const accessKeyId = requiredEnv("R2_ACCESS_KEY_ID")
  const secretAccessKey = requiredEnv("R2_SECRET_ACCESS_KEY")
  const bucket = requiredEnv("R2_BUCKET_NAME")
  const publicUrl = requiredEnv("R2_PUBLIC_URL").replace(/\/+$/, "")
  if (!publicUrl.startsWith("https://")) {
    throw new Error("R2 configuration missing: valid HTTPS R2_PUBLIC_URL")
  }
  const key = `${folder}/${new Date().getUTCFullYear()}/${crypto.randomUUID()}.webp`
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  })

  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: bytes,
      ContentType: "image/webp",
      CacheControl: "public, max-age=31536000, immutable",
    })
  )

  return `${publicUrl}/${key}`
}

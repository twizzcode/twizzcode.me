import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"

import { db } from "@/lib/db"
import * as schema from "@/lib/db/schema"

const productionUrl = process.env.SITE_URL?.trim()

export const auth = betterAuth({
  baseURL:
    process.env.NODE_ENV === "production"
      ? productionUrl
      : process.env.BETTER_AUTH_URL?.trim(),
  trustedOrigins: productionUrl ? [productionUrl] : [],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  user: {
    additionalFields: {
      role: {
        type: ["user", "admin"],
        required: false,
        defaultValue: "user",
        input: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
})

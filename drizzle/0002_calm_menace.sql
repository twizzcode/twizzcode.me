CREATE TABLE "site_settings" (
	"id" text PRIMARY KEY NOT NULL,
	"skills" jsonb NOT NULL,
	"instagram" text NOT NULL,
	"tiktok" text NOT NULL,
	"email" text NOT NULL,
	"github" text NOT NULL,
	"linkedin" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

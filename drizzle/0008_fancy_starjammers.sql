CREATE TABLE "education" (
	"id" text PRIMARY KEY NOT NULL,
	"institution" text NOT NULL,
	"role" text NOT NULL,
	"period" text NOT NULL,
	"location" text NOT NULL,
	"extra" text,
	"image" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "experience" (
	"id" text PRIMARY KEY NOT NULL,
	"institution" text NOT NULL,
	"role" text NOT NULL,
	"period" text NOT NULL,
	"location" text NOT NULL,
	"image" text,
	"details" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
INSERT INTO "education" ("id", "institution", "role", "period", "location", "extra", "image", "sort_order", "published", "created_at", "updated_at")
SELECT "id", "institution", "role", "period", "location", "extra", "image", "sort_order", "published", "created_at", "updated_at"
FROM "about_entry" WHERE "type" = 'education';--> statement-breakpoint
INSERT INTO "experience" ("id", "institution", "role", "period", "location", "image", "details", "sort_order", "published", "created_at", "updated_at")
SELECT "id", "institution", "role", "period", "location", "image", COALESCE("details", ''), "sort_order", "published", "created_at", "updated_at"
FROM "about_entry" WHERE "type" = 'experience';--> statement-breakpoint
DROP TABLE "about_entry" CASCADE;--> statement-breakpoint
ALTER TABLE "site_settings" DROP COLUMN "about_intro";

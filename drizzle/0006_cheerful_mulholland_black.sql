CREATE TABLE "analytics_website" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"measurement_id" text NOT NULL,
	"property_id" text,
	"tracked" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "analytics_website_measurement_id_idx" ON "analytics_website" USING btree ("measurement_id");--> statement-breakpoint
CREATE UNIQUE INDEX "analytics_website_property_id_idx" ON "analytics_website" USING btree ("property_id");--> statement-breakpoint
INSERT INTO "analytics_website" ("id", "name", "measurement_id", "property_id", "tracked") VALUES
('twizzcode', 'Twizzcode', 'G-LNDBPYJ3T8', NULL, true);

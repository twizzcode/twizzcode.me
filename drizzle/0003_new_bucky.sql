CREATE TABLE "post" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"excerpt" text NOT NULL,
	"cover" text NOT NULL,
	"content" text NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "post_slug_idx" ON "post" USING btree ("slug");
--> statement-breakpoint
INSERT INTO "post" ("id", "slug", "title", "excerpt", "cover", "content", "published", "created_at", "updated_at") VALUES (
	'hello-world',
	'hello-world',
	'Hello World',
	'Welcome to my first post. A short introduction to this blog and what you can expect from future articles.',
	'https://avatar.vercel.sh/shadcn1',
	'Hello! This is the first entry on my personal blog—a small space where I can document what I learn, build, and discover along the way.\n\nI spend much of my time working between software engineering and product design. Writing gives me a chance to slow down, organize those ideas, and share lessons that may help someone facing a similar problem.',
	true,
	'2026-10-22 00:00:00',
	'2026-10-22 00:00:00'
);

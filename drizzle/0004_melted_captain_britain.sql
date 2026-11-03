CREATE TABLE "project" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"category" text NOT NULL,
	"type" text NOT NULL,
	"cover" text NOT NULL,
	"live_url" text NOT NULL,
	"source_url" text NOT NULL,
	"stack" jsonb NOT NULL,
	"content" text NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "project_slug_idx" ON "project" USING btree ("slug");
--> statement-breakpoint
INSERT INTO "project" (
	"id",
	"slug",
	"title",
	"description",
	"category",
	"type",
	"cover",
	"live_url",
	"source_url",
	"stack",
	"content",
	"published"
) VALUES (
	'twizzcode',
	'twizzcode',
	'Twizzcode',
	'A personal website and blog built to showcase projects, share technical notes, and make collaboration easier.',
	'Web Development',
	'Web',
	'https://avatar.vercel.sh/shadcn1',
	'https://twizzcode.me',
	'https://github.com/twizzcode/twizzcode.me',
	'[{"name":"Next.js","icon":"nextjs"},{"name":"TypeScript","icon":"typescript"},{"name":"Tailwind CSS","icon":"tailwindcss"},{"name":"Vercel","icon":"vercel"}]'::jsonb,
	'{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Twizzcode is my personal website and blog for showcasing projects, sharing technical notes, and making collaboration easier.","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"paragraph","version":1},{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"It is built with Next.js, TypeScript, and Tailwind CSS, then deployed on Vercel.","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}',
	true
);

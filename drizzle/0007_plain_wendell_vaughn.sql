CREATE TABLE "about_entry" (
	"id" text PRIMARY KEY NOT NULL,
	"type" text NOT NULL,
	"institution" text NOT NULL,
	"role" text NOT NULL,
	"period" text NOT NULL,
	"location" text NOT NULL,
	"extra" text,
	"image" text,
	"details" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "site_settings" ADD COLUMN "about_intro" text DEFAULT 'Hello, I''m Muhammad Yafi'' Taqiyuddin. I''m a Software Engineer and UI/UX Designer, as well as an Informatics Engineering student at Universitas Negeri Semarang who enjoys building digital products that feel polished, useful, and worth coming back to.

My main focus is creating web platforms and mobile apps that are functional, efficient, and comfortable to use. I enjoy blending design thinking with programming logic using modern tools such as Next.js, TypeScript, Tailwind CSS, and React Native.

I believe meaningful work often starts with curiosity, thoughtful conversations, and a shared willingness to grow. Because of that, I am always open to exchanging ideas, collaborating on projects, or simply talking about technology, design, and digital products.' NOT NULL;--> statement-breakpoint
ALTER TABLE "site_settings" ALTER COLUMN "about_intro" DROP DEFAULT;--> statement-breakpoint
INSERT INTO "about_entry" ("id", "type", "institution", "role", "period", "location", "extra", "image", "details", "sort_order", "published") VALUES
('unnes-informatics', 'education', 'Universitas Negeri Semarang', 'Bachelor''s Degree in Informatics Engineering (S.Kom)', '2024 – Present', 'Semarang, Central Java, Indonesia 🇮🇩', 'GPA: 3.95/4.00', '/unnes.webp', NULL, 0, true),
('fmi-fmipa-unnes', 'experience', 'Forum Mahasiswa Islam FMIPA UNNES', 'Head of the Public Relations, Network, and Media Department', '2026 – Present', 'Universitas Negeri Semarang 🇮🇩', NULL, '/unnes.webp', 'Managed communication channels, collaboration networks, and media strategy so organizational activities could reach wider audiences with more structured information delivery.', 0, true);

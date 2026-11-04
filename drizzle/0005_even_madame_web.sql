CREATE TABLE "achievement" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"type" text NOT NULL,
	"issuer" text NOT NULL,
	"date" text NOT NULL,
	"reference" text,
	"image" text,
	"tags" jsonb NOT NULL,
	"description" text NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
INSERT INTO "achievement" ("id", "title", "type", "issuer", "date", "reference", "image", "tags", "description", "published") VALUES
('kaidas-2025', '3rd Place Winner of KAIDAS 2025 Video Competition', 'Competition', 'KAMABEA FMIPA UNNES', '25 May 2025', 'B/8880/UN37.1.4/KM.04.02/2025', '/yafi.webp', '["Competition","Video Competition","Creativity"]'::jsonb, 'Third-place achievement in the KAIDAS 2025 video competition organized by KAMABEA FMIPA UNNES.', true),
('wice-2025', 'Silver Medal - World Invention Competition and Exhibition 2025', 'Competition', 'World Invention Competition and Exhibition', '15 September 2025', '0750/IYSA-SEGI/WICE/AWARD/IX/2025', '/yafi.webp', '["Competition","Innovation Competition","Artificial Intelligence","Sustainability"]'::jsonb, 'A Silver Medal achievement at the World Invention Competition and Exhibition 2025 in the Innovative Social Science category through ECOTEENS, an AI-powered smart application designed to encourage green behavior.', true),
('ai-fundamentals', 'AI Fundamentals for Developers', 'Certification', 'Professional Certification', '2025', NULL, NULL, '["Certification","Artificial Intelligence"]'::jsonb, 'Certification covering core artificial intelligence concepts and their practical use in software development.', true),
('javascript-fundamentals', 'JavaScript Programming Fundamentals', 'Certification', 'Professional Certification', '2025', NULL, NULL, '["Certification","JavaScript","Programming"]'::jsonb, 'Certification covering JavaScript syntax, programming logic, and foundational web development concepts.', true),
('frontend-beginner', 'Beginner Front-End Web Development', 'Certification', 'Professional Certification', '2025', NULL, NULL, '["Certification","Front-End","Web Development"]'::jsonb, 'Certification covering foundational front-end development with semantic interfaces and responsive layouts.', true);

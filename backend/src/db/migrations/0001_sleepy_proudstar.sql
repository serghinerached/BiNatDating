CREATE TABLE "annonces" (
	"id" serial PRIMARY KEY NOT NULL,
	"type" text NOT NULL,
	"chauffage" text NOT NULL,
	"pieces" integer NOT NULL,
	"surface" integer,
	"prix" integer,
	"user" text,
	"created_at" timestamp DEFAULT now(),
	"dpe" text,
	"ges" text,
	"infos" text
);

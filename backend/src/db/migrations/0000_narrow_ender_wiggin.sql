CREATE TABLE "favorites" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"annonce_id" integer NOT NULL,
	"created_at" timestamp DEFAULT now()
);


CREATE TABLE "photos" (
	"id" serial PRIMARY KEY NOT NULL,
	"annonce_id" integer NOT NULL,
	"url" text NOT NULL,
	"position" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "annonces" ADD COLUMN "dpe" text;--> statement-breakpoint
ALTER TABLE "annonces" ADD COLUMN "ges" text;--> statement-breakpoint
ALTER TABLE "favorites" ADD COLUMN "annonce_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "photos" ADD CONSTRAINT "photos_annonce_id_annonces_id_fk" FOREIGN KEY ("annonce_id") REFERENCES "public"."annonces"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "favorites" ADD CONSTRAINT "favorites_annonce_id_annonces_id_fk" FOREIGN KEY ("annonce_id") REFERENCES "public"."annonces"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "favorites" DROP COLUMN "recipe_id";--> statement-breakpoint
ALTER TABLE "favorites" DROP COLUMN "title";--> statement-breakpoint
ALTER TABLE "favorites" DROP COLUMN "image";--> statement-breakpoint
ALTER TABLE "favorites" DROP COLUMN "cook_time";--> statement-breakpoint
ALTER TABLE "favorites" DROP COLUMN "servings";
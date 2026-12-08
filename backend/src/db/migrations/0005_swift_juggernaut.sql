ALTER TABLE "photos" DROP CONSTRAINT "photos_user_id_users_user_id_fk";
--> statement-breakpoint
ALTER TABLE "photos" DROP COLUMN "user_id";
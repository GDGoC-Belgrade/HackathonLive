CREATE TYPE "public"."event_role" AS ENUM('mentor', 'jury', 'speaker');--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'check_in';--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'entertainment';--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'showcase';--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'networking';--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'lecture';--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'break';--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'hackathon';--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'food';--> statement-breakpoint
ALTER TYPE "public"."schedule_event_type" ADD VALUE 'presentation';--> statement-breakpoint
ALTER TABLE "mentors" ALTER COLUMN "email" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "quests" ALTER COLUMN "category" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "mentors" ADD COLUMN "event_roles" "event_role"[] DEFAULT '{"mentor"}' NOT NULL;--> statement-breakpoint
ALTER TABLE "mentors" ADD COLUMN "project_urls" text[];
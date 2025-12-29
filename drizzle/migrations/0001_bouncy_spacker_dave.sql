CREATE TYPE "public"."request_status" AS ENUM('requested', 'approved', 'denied', 'overdue');--> statement-breakpoint
CREATE TABLE "requests" (
	"id" serial PRIMARY KEY NOT NULL,
	"Rid" text NOT NULL,
	"emp_id" text NOT NULL,
	"dateOfRequest" timestamp DEFAULT now() NOT NULL,
	"dateOfReturn" timestamp DEFAULT now() NOT NULL,
	"approved_by" text DEFAULT 'NULL',
	CONSTRAINT "requests_Rid_unique" UNIQUE("Rid")
);
--> statement-breakpoint
CREATE TABLE "requestedItems" (
	"id" serial PRIMARY KEY NOT NULL,
	"RIid" text NOT NULL,
	"request_id" text NOT NULL,
	"asset_type" text NOT NULL,
	"quantity" integer NOT NULL,
	"request_status" "request_status" DEFAULT 'requested' NOT NULL,
	"item_condition" text NOT NULL,
	"approved_by" text DEFAULT '',
	CONSTRAINT "requestedItems_RIid_unique" UNIQUE("RIid")
);

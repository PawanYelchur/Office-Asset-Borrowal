CREATE TYPE "public"."role" AS ENUM('employee', 'asset_administrator', 'management');--> statement-breakpoint
CREATE TYPE "public"."request_status" AS ENUM('requested', 'approved', 'denied', 'overdue');--> statement-breakpoint
CREATE TABLE "employees" (
	"id" serial PRIMARY KEY NOT NULL,
	"emp_id" text NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"role" "role" DEFAULT 'employee' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"granted_by" text DEFAULT '',
	"is_working" boolean DEFAULT true,
	CONSTRAINT "employees_emp_id_unique" UNIQUE("emp_id"),
	CONSTRAINT "employees_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "requests" (
	"Rid" serial PRIMARY KEY NOT NULL,
	"requester_id" text NOT NULL,
	"dateOfRequest" timestamp DEFAULT now() NOT NULL,
	"dateOfReturn" timestamp NOT NULL,
	"approved_by" text DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE "requestedItems" (
	"RIid" serial PRIMARY KEY NOT NULL,
	"request_id" integer NOT NULL,
	"asset_type" text NOT NULL,
	"quantity" integer NOT NULL,
	"request_status" "request_status" DEFAULT 'requested' NOT NULL,
	"item_condition" text DEFAULT ''
);
--> statement-breakpoint
ALTER TABLE "requests" ADD CONSTRAINT "requests_requester_id_employees_emp_id_fk" FOREIGN KEY ("requester_id") REFERENCES "public"."employees"("emp_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "requestedItems" ADD CONSTRAINT "requestedItems_request_id_requests_Rid_fk" FOREIGN KEY ("request_id") REFERENCES "public"."requests"("Rid") ON DELETE cascade ON UPDATE no action;
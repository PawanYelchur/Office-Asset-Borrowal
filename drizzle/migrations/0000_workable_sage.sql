CREATE TYPE "public"."role" AS ENUM('employee', 'asset_administrator', 'management');--> statement-breakpoint
CREATE TABLE "employees" (
	"id" serial PRIMARY KEY NOT NULL,
	"emp_id" text NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"role" "role" DEFAULT 'employee' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"granted_by" text,
	"is_working" boolean DEFAULT true,
	CONSTRAINT "employees_emp_id_unique" UNIQUE("emp_id"),
	CONSTRAINT "employees_email_unique" UNIQUE("email")
);

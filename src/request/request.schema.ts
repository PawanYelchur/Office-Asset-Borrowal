import { sql } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { EmployeeSchema } from "src/db/schema";

// export const RequestSchema=pgTable('requests',{
//     id:serial('id').primaryKey(),
//     Rid: text('Rid').unique().notNull(),
//     requester_id: text('emp_id').notNull(),
//     dateOfRequest: timestamp('dateOfRequest').defaultNow().notNull(),
//     dateOfReturn: timestamp('dateOfReturn').defaultNow().notNull(),
//     approved_by: text('approved_by').default('NULL'),
// });
export const RequestSchema = pgTable('requests', {
   // Hidden numeric PK - best practice
  Rid: serial('Rid').primaryKey(),
  requester_id: text('requester_id').notNull() .references(() => EmployeeSchema.emp_id, {
      onDelete: 'restrict',
      onUpdate: 'cascade',
    }),
  dateOfRequest: timestamp('dateOfRequest').defaultNow().notNull(),
  dateOfReturn: timestamp('dateOfReturn').notNull(),
  approved_by: text('approved_by').default(""),
}); 
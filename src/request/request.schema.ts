import { sql } from "drizzle-orm";
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// export const RequestSchema=pgTable('requests',{
//     id:serial('id').primaryKey(),
//     Rid: text('Rid').unique().notNull(),
//     requester_id: text('emp_id').notNull(),
//     dateOfRequest: timestamp('dateOfRequest').defaultNow().notNull(),
//     dateOfReturn: timestamp('dateOfReturn').defaultNow().notNull(),
//     approved_by: text('approved_by').default('NULL'),
// });
export const RequestSchema = pgTable('requests', {
  id: serial('id').primaryKey(), // Hidden numeric PK - best practice
  Rid: text('rid')
    .notNull()
    .unique()
    .generatedAlwaysAs(sql`'Req' || LPAD(id::text, 4, '0')`), // e.g., Req000001
  requester_id: text('requester_id').notNull(),
  dateOfRequest: timestamp('dateOfRequest').defaultNow().notNull(),
  dateOfReturn: timestamp('date_of_return').notNull(),
  approved_by: text('approved_by').default('NULL'),
}); 
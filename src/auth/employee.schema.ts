import { boolean, integer, pgEnum, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum('role', ['employee', 'asset_administrator', 'management']);

export type Role = typeof roleEnum.enumValues[number];

export const EmployeeSchema = pgTable(
  'employees',
  {
    id: serial('id').primaryKey(),
    emp_id: text('emp_id').unique().notNull(),
    name: text('name').notNull(),
    email: text('email').unique().notNull(),
    password: text('password').notNull(),
    role: roleEnum('role').default('employee').notNull(),
    created_at: timestamp('created_at').defaultNow().notNull(),
    updated_at: timestamp('updated_at').defaultNow().notNull(),
    granted_by: text('granted_by').default(""),
    is_working: boolean('is_working').default(true),
  },
  (table) => ({
    grantedByFk: {
      columns: [table.granted_by],
      foreignColumns: [table.emp_id],
      onDelete: 'set null',
      onUpdate: 'cascade',
    },
  }),
);
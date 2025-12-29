import {  pgEnum, pgTable, integer,serial, text } from "drizzle-orm/pg-core";
import { RequestSchema } from "./request.schema";
import { sql } from "drizzle-orm";

export const reqStatus = pgEnum('request_status', ['requested', 'approved', 'denied','overdue']);

export type RequestStatus = typeof reqStatus.enumValues[number];

// export const RequestedItemsSchema=pgTable('requestedItems',{
//     id:serial('id').primaryKey(),
//     RIid: text('RIid').unique().notNull(),
//     request_id: text('request_id').notNull(),
//     asset_type:text('asset_type').notNull(),
//     quantity:integer('quantity').notNull(),
//     request_status:reqStatus('request_status').default('requested').notNull(),
//     item_condition:text('item_condition').notNull(),
//     approved_by: text('approved_by').default(''),
// });
export const RequestedItemsSchema = pgTable('requested_items', {
  id: serial('id').primaryKey(), // Optional numeric PK for items
  RIid: text('RIid').unique().notNull().generatedAlwaysAs(sql`'RI' || LPAD(id::text, 6, '0')`),
  request_id: text('request_id')
    .notNull()
    .references(() => RequestSchema.Rid, { onDelete: 'cascade' }), // String foreign key matching Rid exactly
  asset_type: text('asset_type').notNull(),
  quantity: integer('quantity').notNull(),
  request_status:reqStatus('request_status').default('requested').notNull(),
  item_condition: text('item_condition').default(''),
  approved_by: text('approved_by').default(''),
});
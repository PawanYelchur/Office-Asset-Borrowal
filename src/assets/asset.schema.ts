import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { PolicySchema } from "./assetPolicy.schema";
export const AssetSchema=pgTable('assets',{
    asset_id:serial('asset_id').primaryKey(),
    serial_number: integer('serial_number').notNull(),
    assetName: text('asset_name').notNull(),
    assetStatus: text('asset_status').notNull(),
    policyId: integer('policy_id').notNull().references(()=> PolicySchema.policy_id),
    lastService: timestamp('last_service'),
});
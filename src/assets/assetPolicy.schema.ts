import {  pgTable, serial, text, integer } from "drizzle-orm/pg-core";

export const PolicySchema=pgTable('asset_policies',{
    policy_id:serial('policy_id').primaryKey(),
    policyForAssetType:text('policyForAssetType').unique().notNull(),
    policy_details:text('policy_details').notNull(),
})
import {  pgTable, serial, text, integer } from "drizzle-orm/pg-core";
import { PolicySchema } from "./assetPolicy.schema";

export const assetTypeSchema = pgTable('asset_types',{
    id:serial('id').primaryKey(),
    asset_type:text('asset_type').notNull().unique().references(()=> PolicySchema.policyForAssetType),
    quantity:integer('quantity').notNull().default(0),
});



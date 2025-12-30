import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../db/schema'
import { eq } from 'drizzle-orm/sql/expressions/conditions';
import { AssetTypeDto } from './dto/assetType.dto';

@Injectable()
export class AssetsService {
    constructor(
    @Inject('DrizzleDb') private db: NodePgDatabase<any>,
  ) {}

    async getAllAssetTypes(req) {

        if(req.role==='employee'){
            throw new BadRequestException('Access Denied');
        }
        return await this.db.select().from(schema.assetTypeSchema);
    }

    async getAllAssetPolicies(req) {
        if(req.role==='employee'){
            throw new BadRequestException('Access Denied');
        }
        return await this.db.select().from(schema.PolicySchema);
    }

    async createAssetType(req, dto: AssetTypeDto) {
        if(req.role==='employee'){
            throw new BadRequestException('Access Denied');
        }
        const { assetType, quantity, policyDetails } = dto;

        // Check if asset type already exists
        const [existingType] = await this.db
        .select()
        .from(schema.assetTypeSchema)
        .where(eq(schema.assetTypeSchema.asset_type, assetType));

        if (existingType) {
            throw new BadRequestException( `Asset type '${assetType}' already exists`,);
        }

        // Transaction because we create 2 related records
        await this.db.transaction(async (tx) => {
        const [policy] = await tx
            .insert(schema.PolicySchema)
            .values({
            policyForAssetType: assetType,
            policy_details: policyDetails,
            })
            .returning();

            await tx.insert(schema.assetTypeSchema).values({
                asset_type: assetType,
                quantity,
            });

         return { message: 'Asset type and policy created successfully' };
        });
    }
}

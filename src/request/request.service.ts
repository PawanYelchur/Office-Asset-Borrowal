import { BadRequestException, ForbiddenException, Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import * as schema from '../db/schema';
import type { RequestStatus } from './requestedItems.schema';
import { RequestDto } from './dto/request.dto';

@Injectable()
export class RequestService {
    constructor(
    @Inject('DrizzleDb')
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

    async viewRequests(requester,status:RequestStatus) {
    if(requester.role=='employee')
    {
        throw new ForbiddenException('Access denied');
    }
      const rows = await this.db
        .select({
          requestId: schema.RequestSchema.Rid,
          requesterId: schema.RequestSchema.requester_id,
          dateOfRequest: schema.RequestSchema.dateOfRequest,
          dateOfReturn: schema.RequestSchema.dateOfReturn,

          assetType: schema.RequestedItemsSchema.asset_type,
          quantity: schema.RequestedItemsSchema.quantity,
          itemStatus: schema.RequestedItemsSchema.request_status,
        })
        .from(schema.RequestSchema)
        .innerJoin(
          schema.RequestedItemsSchema,
          eq(schema.RequestedItemsSchema.request_id, schema.RequestSchema.Rid),
        )
        .where(eq(schema.RequestedItemsSchema.request_status, status));
      
      return rows;
    }

    async createRequest(reqdetails: RequestDto) {
        const { requester_id, dateOfReturn, Asset_names, Asset_quantity } = reqdetails;
        const date = new Date(dateOfReturn);

        if (isNaN(date.getTime())) {
          throw new BadRequestException('Invalid dateOfReturn');
        }

        if (Asset_names.length !== Asset_quantity.length) {
          throw new BadRequestException('Asset names and quantity length mismatch');
        }

        if (dateOfReturn <= new Date()) {
          throw new BadRequestException('Return date must be in the future');
        }

        const requestId = await this.db.transaction(async (tx) => {
          const [req] = await tx
            .insert(schema.RequestSchema)
            .values({
              requester_id:requester_id,
              dateOfReturn: date,
            })
            .returning({ Rid: schema.RequestSchema.Rid });

          for (let i = 0; i < Asset_quantity.length; i++) {
            await tx.insert(schema.RequestedItemsSchema).values({
              request_id: req.Rid,
              asset_type: Asset_names[i],
              quantity: Asset_quantity[i],
              item_condition: '',
              request_status: 'requested',
            });
          }

          return req.Rid;
        });

        return {
          message: 'Request created successfully',
          requestId,
        };
  }


  async getEmployeeRequests(requester, emp_id: string) {
    if(requester.role=='employee' && requester.emp_id!==emp_id)
    {
        throw new ForbiddenException('Access denied');
    }
    const rows = await this.db
      .select({
        requestId: schema.RequestSchema.Rid,
        requesterId: schema.RequestSchema.requester_id,
        dateOfRequest: schema.RequestSchema.dateOfRequest,
        dateOfReturn: schema.RequestSchema.dateOfReturn,
      })
      .from(schema.RequestSchema)
      
      .where(eq(schema.RequestSchema.requester_id, emp_id));

    return rows;
  }

  async getMyRequests(requester){
    const rows = await this.db
      .select({
        requestId: schema.RequestSchema.Rid,
        requesterId: schema.RequestSchema.requester_id,
        dateOfRequest: schema.RequestSchema.dateOfRequest,
        dateOfReturn: schema.RequestSchema.dateOfReturn, 
      })
      .from(schema.RequestSchema)
      .where(eq(schema.RequestSchema.requester_id, requester.emp_id));

    return rows;
  }


  async getAllRequests(requester){
    if(requester.role=='employee' || requester.role=='asset_administrator')
    {
        throw new ForbiddenException('Access denied');
    }   
    const rows = await this.db
      .select({
        requestId: schema.RequestSchema.Rid,
        requesterId: schema.RequestSchema.requester_id,
        dateOfRequest: schema.RequestSchema.dateOfRequest,
        dateOfReturn: schema.RequestSchema.dateOfReturn,
        assetType: schema.RequestedItemsSchema.asset_type,
        quantity: schema.RequestedItemsSchema.quantity,
        itemStatus: schema.RequestedItemsSchema.request_status,  
      })
      .from(schema.RequestSchema)
      .innerJoin(
        schema.RequestedItemsSchema,
        eq(schema.RequestedItemsSchema.request_id, schema.RequestSchema.Rid),
      );
    return rows;
    
  }

  async getRequestDetails( request_id: number){
     const [rows]=await this.db.
        select({
        requestId: schema.RequestSchema.Rid,
        requesterId: schema.RequestSchema.requester_id,
        dateOfRequest: schema.RequestSchema.dateOfRequest,
        dateOfReturn: schema.RequestSchema.dateOfReturn,
        assetType: schema.RequestedItemsSchema.asset_type,
        quantity: schema.RequestedItemsSchema.quantity,
        itemStatus: schema.RequestedItemsSchema.request_status,  
      })
      .from(schema.RequestSchema)
      .innerJoin(
        schema.RequestedItemsSchema,
        eq(schema.RequestedItemsSchema.request_id, schema.RequestSchema.Rid),
      ).where (eq(schema.RequestSchema.Rid,request_id));
      return rows;
  }

}
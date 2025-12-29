import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../db/schema';
import { Pool } from 'pg';

@Module({
  providers: [
    {
      provide: 'DrizzleDb',
      useFactory: (configService: ConfigService) => {
        const pool = new Pool({
          connectionString: configService.get<string>('DATABASE_URL'),
        });

        return drizzle(pool, {
          schema,
        });
      },
      inject: [ConfigService],
    },
  ],
  exports: ['DrizzleDb'],
})
export class DrizzleDbModule {}

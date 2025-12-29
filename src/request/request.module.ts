import { Module } from '@nestjs/common';
import { RequestService } from './request.service';
import { RequestController } from './request.controller';
import { DrizzleDbModule } from 'src/drizzle-db/drizzle-db.module';

@Module({
  imports: [DrizzleDbModule],
  controllers: [RequestController],
  providers: [RequestService],
})
export class RequestModule {}

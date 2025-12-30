import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { RequestModule } from './request/request.module';
import { JwtGuard } from './guards/JwtGuard';
import { DrizzleDbModule } from './drizzle-db/drizzle-db.module';
import { ConfigModule } from '@nestjs/config';
import { AssetsModule } from './assets/assets.module';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal:true}),
    AuthModule, RequestModule, DrizzleDbModule, AssetsModule],
  controllers: [],
  providers: [{
    provide: 'APP_GUARD',
    useClass: JwtGuard
  }],
})
export class AppModule {}

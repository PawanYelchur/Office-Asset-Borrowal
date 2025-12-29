import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from 'src/Strategy/JwtStrategy';
import { DrizzleDbModule } from '../drizzle-db/drizzle-db.module';
import { EmployeeSchema } from './employee.schema';

@Module({
  imports:[
    JwtModule.register({
    secret: process.env.JWT_SECRET,
    signOptions: {expiresIn: '30min'}
  }), PassportModule, DrizzleDbModule],
  controllers: [AuthController],
  providers: [AuthService,JwtStrategy],
})
export class AuthModule {}

import { BadRequestException, Body, Controller,Get,Param,Patch,Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';
import { JwtGuard } from 'src/guards/JwtGuard';
import { createUserDto } from './dto/createUser.dto';
import { Public } from 'src/decorator/public.decorator';
import { updateEmployeDto } from './dto/updateEmployee.dto';
type JwtPayload = {
  emp_id: string;
};


@Controller('auth')
export class AuthController {
  constructor(private AuthService:AuthService) {}
  
  @Post('login')
  @Public()
  loginUser(@Body() credentials:AuthDto){
    return this.AuthService.login(credentials);
  }

  @Post('signup')
  @Public()
  SignUpUser(@Body() body:createUserDto){
    return this.AuthService.signup(body);
  }

  @Patch('edit/:emp_id')
  MakeChanges(@Req() req ,@Param('emp_id') emp_id:string ,@Body() updateDetails:updateEmployeDto)
  { 
      return this.AuthService.updateEmpInfo(req.user,emp_id,updateDetails);
  }

  @Get('profile')
  getProfile(@Req() req: Request) {
    const user = req.user as JwtPayload;
    return this.AuthService.getUserData(user.emp_id);
  }

  @Get('view')
  ViewAllUsers(@Req() req) {
    return this.AuthService.ViewAllEmp(req.user);
  }
}

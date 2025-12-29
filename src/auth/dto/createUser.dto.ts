import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import type { Role } from "../employee.schema";

export class createUserDto{
    @IsNotEmpty()
    @IsString()
    emp_id:string;
    
    @IsNotEmpty()
    @IsString()
    name:string;

    @IsString()
    @IsNotEmpty()
    email:string;
    
    @IsString()
    @IsNotEmpty()
    pwd:string;

}
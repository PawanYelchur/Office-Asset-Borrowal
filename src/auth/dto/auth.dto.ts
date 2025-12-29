import { IsNotEmpty, IsString } from "class-validator";
export class AuthDto{
    
    @IsString()
    @IsNotEmpty()
    email:string;
    
    @IsString()
    pwd:string;
}

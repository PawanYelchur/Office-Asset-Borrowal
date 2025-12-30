import { IsArray, IsDateString, IsNotEmpty, IsNumber, IsString } from "class-validator";
export class RequestDto{

    @IsString()
    @IsNotEmpty()
    requester_id:string;
    
    @IsString({each:true})
    Asset_names:string[];
    
    @IsArray()
    @IsNumber({},{each:true})
    Asset_quantity:number[];


   @IsDateString()
    @IsNotEmpty()
    dateOfReturn:Date;
}
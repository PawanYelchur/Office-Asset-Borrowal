import { IsArray, IsDate, IsNotEmpty, IsNumber, IsString } from "class-validator";
export class RequestDto{

    @IsString()
    @IsNotEmpty()
    requester_id:string;
    
    @IsString({each:true})
    Asset_names:string[];
    
    @IsArray()
    @IsNumber({},{each:true})
    Asset_quantity:number[];

    
    @IsDate()
    @IsNotEmpty()
    dateOfReturn:Date;
}
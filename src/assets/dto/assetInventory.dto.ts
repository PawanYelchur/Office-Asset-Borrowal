import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class assetInventoryDto{

    @IsString()
    @IsNotEmpty()
    assetName:string;

    @IsNumber()
    @IsNotEmpty()
    serialNumber:number;

    @IsNumber()
    @IsNotEmpty()
    policyId:number;
    
}

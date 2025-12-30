import { IsNumber,IsNotEmpty, IsString } from "class-validator";

export class AssetTypeDto{
    @IsString()
    @IsNotEmpty()
    assetType:string;

    @IsString()
    @IsNotEmpty()
    description:string;

    @IsNumber()
    @IsNotEmpty()
    quantity:number;

    @IsString()
    @IsNotEmpty()
    policyDetails:string;
}
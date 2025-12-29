import { IsOptional, IsString, IsNotEmpty, IsEnum } from 'class-validator';

export class updateEmployeDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  email?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  pwd?: string;

  @IsOptional()
  @IsEnum(['employee', 'asset_administrator', 'management'])
  role?: 'employee' | 'asset_administrator' | 'management';

}

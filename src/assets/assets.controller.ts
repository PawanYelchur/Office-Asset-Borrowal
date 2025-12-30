import { Controller, Get, Post, Body } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { AssetTypeDto } from './dto/assetType.dto';
import { assetInventoryDto } from './dto/assetInventory.dto';

@Controller('assets')
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Get('assettypes')//view all types of assets
  getAssetTypes() {
    return this.assetsService.getAllAssetTypes();
  }

  @Get('policies')//view all policies for the assets
  getAssetPolicies() {
    return this.assetsService.getAllAssetPolicies();
  }

  @Post('createAssetType')
  createAssetType(@Body() assetTypeDetails: AssetTypeDto){
    return this.assetsService.createAssetType(assetTypeDetails);
  }

  // @Post('addAssetsToInventory')
  // addAssetsToInventory(@Body() assetdetails:assetInventoryDto){ 
  //   return this.assetsService.addAssetsToInventory(assetdetails);
  // }
}

import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { AssetTypeDto } from './dto/assetType.dto';
import { assetInventoryDto } from './dto/assetInventory.dto';

@Controller('assets')
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Get('assettypes')//view all types of assets
  getAssetTypes(@Req() req) {
    return this.assetsService.getAllAssetTypes(req.user);
  }

  @Get('policies')//view all policies for the assets
  getAssetPolicies(@Req() req) {
    return this.assetsService.getAllAssetPolicies(req.user);
  }

  @Post('createAssetType')
  createAssetType(@Req() req ,@Body() assetTypeDetails: AssetTypeDto){
    return this.assetsService.createAssetType(req.user,assetTypeDetails);
  }

  // @Post('addAssetsToInventory')
  // addAssetsToInventory(@Body() assetdetails:assetInventoryDto){ 
  //   return this.assetsService.addAssetsToInventory(assetdetails);
  // }
}


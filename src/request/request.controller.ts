import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { RequestService } from './request.service';
import type { RequestStatus } from './requestedItems.schema';
import { RequestDto } from './dto/request.dto';


@Controller('request')
export class RequestController {
  constructor(private requestService: RequestService) {}


  @Post('createRequest')
  createRequest(@Req() req, @Body() reqdetails:RequestDto){
    return this.requestService.createRequest(reqdetails);
  }

  @Get('viewRequestsByStatus')//to view requests based on status
  viewRequestByStatus(@Req() req, @Query('status') status: RequestStatus){
    return this.requestService.viewRequests(req.user,status)
  }

  @Get('employeeRequests')// to view requests of a particular employee obviously for the management functionality and AA
  viewEmployeeRequests(@Req() req, @Query('emp_id') emp_id: string){
    return this.requestService.getEmployeeRequests(req.user,emp_id);
  }

  @Get('all')// to view all irrespecitve of status 
  viewAllRequests(@Req() req){
    return this.requestService.getAllRequests(req.user);
  }
  

  @Get('particularRequest')//to view a request in detail.
    getParticularRequestDetails( @Query('request_id') request_id: string){
      return this.requestService.getRequestDetails(Number(request_id));
  } 


}

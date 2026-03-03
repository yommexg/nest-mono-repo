import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

import { RidersService } from './riders.service';

@Controller()
export class RidersController {
  constructor(private readonly ridersService: RidersService) {}

  // @Get(':id')
  @MessagePattern({ cmd: 'get-rider' })
  getRiderById(data: { id: string }) {
    console.log(data);
    return this.ridersService.getRiderById(data.id);
  }
}

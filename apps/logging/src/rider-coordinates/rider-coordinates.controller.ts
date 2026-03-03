import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  ValidationPipe,
} from '@nestjs/common';
import { CreateRiderCoordinatesDto } from './dto';
import { RiderCoordinatesService } from './rider-coordinates.service';

@Controller('rider-coordinates')
export class RiderCoordinatesController {
  constructor(private riderCoordinateService: RiderCoordinatesService) {}

  @Get(':riderId')
  async getRiderCoordinates(@Param('riderId') riderId: string) {
    return this.riderCoordinateService.getRiderCoordinates(riderId);
  }

  @Post()
  async saveRiderCoordinates(
    @Body(new ValidationPipe({ whitelist: true }))
    createRiderCoordiantesDto: CreateRiderCoordinatesDto,
  ) {
    return this.riderCoordinateService.saveRiderCoordinates(
      createRiderCoordiantesDto,
    );
  }
}

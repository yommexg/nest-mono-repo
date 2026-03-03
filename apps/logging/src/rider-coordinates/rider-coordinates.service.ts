import { Model } from 'mongoose';

import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { CreateRiderCoordinatesDto } from './dto';
import {
  RiderCoordinate,
  RiderCoordinateDocument,
} from './schemas/rider-coordinates.schema';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { RiderResponse } from './types';

@Injectable()
export class RiderCoordinatesService {
  constructor(
    @InjectModel(RiderCoordinate.name)
    private riderCoordinateModel: Model<RiderCoordinateDocument>,

    @Inject('RIDER_SERVICE')
    private client: ClientProxy,
  ) {}

  async getRiderCoordinates(riderId: string) {
    const coordinates = await this.riderCoordinateModel.find({
      rider: riderId,
    });

    const pattern = { cmd: 'get-rider' };
    const payload = { id: riderId };

    const rider = await firstValueFrom(
      this.client.send<RiderResponse>(pattern, payload),
    );

    return { coordinates, rider };
  }
  async saveRiderCoordinates(
    createRiderCoordiantesDto: CreateRiderCoordinatesDto,
  ) {
    return await this.riderCoordinateModel.create(createRiderCoordiantesDto);
  }
}

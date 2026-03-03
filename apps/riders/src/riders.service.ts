import { Injectable } from '@nestjs/common';

@Injectable()
export class RidersService {
  getRiderById(id: string) {
    return Promise.resolve({
      id,
      firstName: 'bolu',
      lastName: 'lasr',
      email: 'jou@gaw.com',
    });
  }
}

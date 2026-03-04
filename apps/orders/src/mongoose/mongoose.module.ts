import { Module } from '@nestjs/common';
import { MongooseModule as NestMongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchema } from '../schemas/order.schema';

@Module({
  imports: [
    NestMongooseModule.forFeature([
      {
        name: Order.name,
        schema: OrderSchema,
      },
    ]),
  ],
  exports: [NestMongooseModule],
})
export class MongooseModule {}

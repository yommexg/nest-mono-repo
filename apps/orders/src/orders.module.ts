import { Module } from '@nestjs/common';
import { DatabaseModule, RabbitMqModule } from '@app/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { ConfigModule } from './config/config.module';
import { OrdersRepository } from './orders-repository';
import { MongooseModule } from './mongoose/mongoose.module';
import { BILLING_SERVICE } from './constants';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    MongooseModule,
    RabbitMqModule.register({ name: BILLING_SERVICE }),
  ],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository],
})
export class OrdersModule {}

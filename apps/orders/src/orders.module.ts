import { Module } from '@nestjs/common';
import { AuthModule, MongooseModule, RabbitMqModule } from '@app/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { ConfigModule } from './config/config.module';
import { OrdersRepository } from './orders-repository';
import { BILLING_SERVICE } from './constants';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule,
    AuthModule,
    MongooseModule,
    DatabaseModule,
    RabbitMqModule.register({ name: BILLING_SERVICE }),
  ],
  controllers: [OrdersController],
  providers: [OrdersService, OrdersRepository],
})
export class OrdersModule {}

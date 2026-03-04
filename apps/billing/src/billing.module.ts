import { Module } from '@nestjs/common';
import { BillingController } from './billing.controller';
import { BillingService } from './billing.service';
import { RabbitMqModule } from '@app/common';
import { ConfigModule } from './config/config.module';

@Module({
  imports: [ConfigModule, RabbitMqModule],
  controllers: [BillingController],
  providers: [BillingService],
})
export class BillingModule {}

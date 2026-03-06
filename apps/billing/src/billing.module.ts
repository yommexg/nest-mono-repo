import { Module } from '@nestjs/common';
import { BillingController } from './billing.controller';
import { BillingService } from './billing.service';
import { AuthModule, RabbitMqModule } from '@app/common';
import { ConfigModule } from './config/config.module';

@Module({
  imports: [ConfigModule, RabbitMqModule, AuthModule],
  controllers: [BillingController],
  providers: [BillingService],
})
export class BillingModule {}

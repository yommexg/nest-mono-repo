import { NestFactory } from '@nestjs/core';
import { BillingModule } from './billing.module';
import { RabbitMqService } from '@app/common';

async function bootstrap() {
  const app = await NestFactory.create(BillingModule);

  const rabbitmqService = app.get<RabbitMqService>(RabbitMqService);
  app.connectMicroservice(rabbitmqService.getOptions('BILLING'));

  await app.startAllMicroservices();
  console.log('This is Billing service');
}
void bootstrap();

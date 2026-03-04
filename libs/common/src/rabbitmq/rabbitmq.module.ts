import { DynamicModule, Module } from '@nestjs/common';
import { RabbitMqService } from './rabbitmq.service';
import { ClientsModule } from './clients/clients.module';

interface RabbitMqModuleOptions {
  name: string;
}

@Module({
  providers: [RabbitMqService],
  exports: [RabbitMqService],
})
export class RabbitMqModule {
  static register({ name }: RabbitMqModuleOptions): DynamicModule {
    return {
      module: RabbitMqModule,
      imports: [ClientsModule.register({ name })],
      exports: [ClientsModule],
    };
  }
}

import { DynamicModule, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  ClientsModule as NestClientModule,
  Transport,
} from '@nestjs/microservices';

interface ClientsModuleOptions {
  name: string;
}

@Module({})
export class ClientsModule {
  static register({ name }: ClientsModuleOptions): DynamicModule {
    return {
      module: ClientsModule,
      imports: [
        NestClientModule.registerAsync([
          {
            name,
            useFactory: (configService: ConfigService) => ({
              transport: Transport.RMQ,
              options: {
                urls: [configService.get<string>('RABBIT_MQ_URI')!],
                queue: configService.get<string>(`RABBIT_MQ_${name}_QUEUE`),
              },
            }),
            inject: [ConfigService],
          },
        ]),
      ],
      exports: [NestClientModule],
    };
  }
}

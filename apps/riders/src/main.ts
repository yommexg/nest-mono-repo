import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { RidersModule } from './riders.module';

async function bootstrap() {
  // const app = await NestFactory.create(RiderServiceModule);
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    RidersModule,
    {
      transport: Transport.TCP,
      options: {
        host: 'localhost',
        port: 3001,
      },
    },
  );

  await app.listen();
  console.log('Rider microservice is listening on port 3001');
  // await app.listen(process.env.port ?? 3001);
}
void bootstrap();

import { NestFactory } from '@nestjs/core';
import { LoggingModule } from './logging.module';

async function bootstrap() {
  const app = await NestFactory.create(LoggingModule);
  await app.listen(process.env.port ?? 3002);

  console.log('Logging microservice is listening on port 3001');
}
void bootstrap();

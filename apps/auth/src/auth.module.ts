import { Module } from '@nestjs/common';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { AtStrategy, RtStrategy } from './strategy';
import { ConfigModule } from './config/config.module';
import { RabbitMqModule } from '@app/common';
import { JwtModule } from './jwt/jwt.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [ConfigModule, RabbitMqModule, DatabaseModule, JwtModule],
  controllers: [AuthController],
  providers: [AuthService, AtStrategy, RtStrategy],
})
export class AuthModule {}

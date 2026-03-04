import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
        // connectionFactory: async (connection: Connection) => {
        //   const logger = new Logger('MongoDB');

        //   try {
        //     await connection.asPromise();
        //     console.log('MongoDB connected successfully');
        //   } catch (error) {
        //     logger.error('MongoDB connection failed', error);
        //   }

        //   connection.on('error', (error) => {
        //     logger.error('MongoDB connection error', error);
        //   });

        //   return connection;
        // },
      }),

      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}

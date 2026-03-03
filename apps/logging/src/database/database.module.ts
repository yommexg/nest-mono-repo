import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Global()
@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb://root:123@localhost:27018/nest?authSource=admin',
    ),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users.module';
import { AppController } from 'src/controllers/app.controller';
import { AppService } from 'src/services/app.service';


@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost:27017/nestdatabase'),
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


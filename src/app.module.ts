import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MeController } from './me/me.controller';
import { MeService } from './me/provider/me.service';

@Module({
  imports: [],
  controllers: [AppController, MeController],
  providers: [AppService, MeService],
})
export class AppModule {}

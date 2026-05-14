import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { Ai } from './ai.service';

@Module({
  controllers: [AiController],
  providers: [Ai],
})
export class AiModule {}

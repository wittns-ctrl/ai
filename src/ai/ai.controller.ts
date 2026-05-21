import { Body, Controller, Post } from '@nestjs/common';
import { Ai } from './ai.service';
@Controller('gemini')
export class AiController {
  constructor(private readonly genimiService: Ai) {}

  @Post('chat')
  async chat(@Body('prompt') prompt: string) {
    const text = await this.genimiService.generateText(prompt);

    return { reply: text };
  }
}

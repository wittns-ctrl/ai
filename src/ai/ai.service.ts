import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GeminiService {
  private readonly ai: GoogleGenAI;
  private readonly model: string;

  constructor(private readonly config: ConfigService) {
    const apiKey = this.config.get<string>('API_KEY');

    if (!apiKey) {
      throw new Error('API_KEY is missing in environment variables');
    }

    this.model =
      this.config.get<string>('GEMINI_MODEL') ?? 'gemini-3-flash-preview';

    this.ai = new GoogleGenAI({ apiKey });
  }

  async generateText(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
    });

    return response.text;
  }
}

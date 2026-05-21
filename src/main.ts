import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import type { NextFunction, Request, Response } from 'express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const clientDist = join(__dirname, '..', 'frontend', 'dist');

  app.enableCors();
  app.useStaticAssets(clientDist);

  app.use((req: Request, res: Response, next: NextFunction) => {
    const path = req.url ?? '/';
    if (
      req.method !== 'GET' ||
      path.startsWith('/gemini') ||
      path.startsWith('/api') ||
      path.includes('.')
    ) {
      return next();
    }
    return res.sendFile(join(clientDist, 'index.html'));
  });

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();

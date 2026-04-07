import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS — allow frontend origin
  app.enableCors({
    origin: [
      'http://localhost:3004',
      'http://frontend:3004',
      process.env.FRONTEND_URL ?? '*',
    ],
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  // Global prefix so all routes are under /api
  app.setGlobalPrefix('api');

  // Auto-validate DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const port = process.env.PORT ?? 3005;
  await app.listen(port);
  console.log(`✅ Backend running on http://0.0.0.0:${port}/api`);
}
bootstrap();

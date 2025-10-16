import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors({
    origin: '*',
    methods: ['GET'],
  });

  await app.listen(3001);
  console.log(` Server running on http://localhost:3001`);
}
bootstrap();

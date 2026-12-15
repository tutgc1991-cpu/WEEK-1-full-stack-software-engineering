
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Add api prefix to all endpoints.
  app.setGlobalPrefix('api');

  // Start the server.
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();

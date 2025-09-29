import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Enable CORS
  app.enableCors({
    origin: 'http://localhost:4200', // or '*' for all origins
    methods: 'GET,POST,PUT,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Authorization',
  });

  // app.enableCors({
  //   origin: '*', // or '*' for all origins
  //   methods: 'GET,POST,PUT,DELETE,OPTIONS',
  //   allowedHeaders: '*',
  // });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

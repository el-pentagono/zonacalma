import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.enableCors();
  const port = process.env.PORT || 3180;
  await app.listen(port);
  console.log(`🔺 /c/Users/Gaston/zonacalma running on port ${port}`);
}
bootstrap();

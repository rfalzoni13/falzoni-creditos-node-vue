import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerCustomOptions, SwaggerDocumentOptions, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Falzoni Crédito de NFSe')
    .setDescription('A API de demonstração de consulta de créditos de constituídos')
    .setVersion('1.0')
    .setExternalDoc('v1/swagger.json', 'v1/swagger.json')
    .build();

  const docOptions: SwaggerDocumentOptions = {
      autoTagControllers: false
  }

  const documentFactory = () => SwaggerModule.createDocument(app, config, docOptions);

  const customOptions: SwaggerCustomOptions = {
    jsonDocumentUrl: 'v1/swagger.json',
    explorer: true    
  }

  SwaggerModule.setup('swagger', app, documentFactory, customOptions);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

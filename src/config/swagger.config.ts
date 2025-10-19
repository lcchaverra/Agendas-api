import { DocumentBuilder } from "@nestjs/swagger";

export const Swaggerconfig = new DocumentBuilder()
    .setTitle('Agendapp API')
    .setDescription('The Agendapp API description')
    .setVersion('1.0')
    .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        in: 'header',},
        'access-token', 
    ).build();

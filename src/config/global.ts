import { ConfigModule } from '@nestjs/config';

export const globalConfig = ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: '.env',
});
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { databaseConfig } from './config/database';
import { globalConfig } from './config/global';

@Module({
  imports: [globalConfig, databaseConfig, UsersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { databaseConfig } from './common/config/database';
import { globalConfig } from './common/config/global';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [globalConfig, databaseConfig, UsersModule, AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

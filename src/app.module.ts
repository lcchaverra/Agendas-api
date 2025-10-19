import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { databaseConfig } from './config/database';
import { globalConfig } from './config/global';
import { AuthModule } from './modules/auth/auth.module';
import { RolesModule } from './modules/roles/roles.module';

@Module({
  imports: [globalConfig, databaseConfig, UsersModule, AuthModule, RolesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

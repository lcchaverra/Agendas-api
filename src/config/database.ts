import { TypeOrmModule } from "@nestjs/typeorm";
import { entities } from "./entities"; 
import { ConfigService, ConfigModule } from "@nestjs/config";

export const databaseConfig = TypeOrmModule.forRootAsync({ 
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT') || 5432,
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: entities,
        autoLoadEntities: true,
        synchronize: true, // Note: set to false in production
    }),
}); 
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health.controller';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { shieldAiConfig } from './config/shieldai.config';
import { tramitExpressConfig } from './config/tramitexpress.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [shieldAiConfig, tramitExpressConfig],
    }),
    AuthModule,
    UsersModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}

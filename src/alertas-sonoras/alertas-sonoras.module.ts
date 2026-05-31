import { Module } from '@nestjs/common';
import { Alertas-sonorasController } from './alertas-sonoras.controller';
import { Alertas-sonorasService } from './alertas-sonoras.service';
@Module({ controllers: [Alertas-sonorasController], providers: [Alertas-sonorasService], exports: [Alertas-sonorasService] })
export class Alertas-sonorasModule {}

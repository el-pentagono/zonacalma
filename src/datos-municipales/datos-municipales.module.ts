import { Module } from '@nestjs/common';
import { Datos-municipalesController } from './datos-municipales.controller';
import { Datos-municipalesService } from './datos-municipales.service';
@Module({ controllers: [Datos-municipalesController], providers: [Datos-municipalesService], exports: [Datos-municipalesService] })
export class Datos-municipalesModule {}

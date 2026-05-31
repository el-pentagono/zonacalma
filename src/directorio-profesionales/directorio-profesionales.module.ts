import { Module } from '@nestjs/common';
import { Directorio-profesionalesController } from './directorio-profesionales.controller';
import { Directorio-profesionalesService } from './directorio-profesionales.service';
@Module({ controllers: [Directorio-profesionalesController], providers: [Directorio-profesionalesService], exports: [Directorio-profesionalesService] })
export class Directorio-profesionalesModule {}

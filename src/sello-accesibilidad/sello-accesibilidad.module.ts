import { Module } from '@nestjs/common';
import { Sello-accesibilidadController } from './sello-accesibilidad.controller';
import { Sello-accesibilidadService } from './sello-accesibilidad.service';
@Module({ controllers: [Sello-accesibilidadController], providers: [Sello-accesibilidadService], exports: [Sello-accesibilidadService] })
export class Sello-accesibilidadModule {}

import { Module } from '@nestjs/common';
import { Mapa-lugaresController } from './mapa-lugares.controller';
import { Mapa-lugaresService } from './mapa-lugares.service';
@Module({ controllers: [Mapa-lugaresController], providers: [Mapa-lugaresService], exports: [Mapa-lugaresService] })
export class Mapa-lugaresModule {}

import { Module } from '@nestjs/common';
import { Certificacion-ruidoController } from './certificacion-ruido.controller';
import { Certificacion-ruidoService } from './certificacion-ruido.service';
@Module({ controllers: [Certificacion-ruidoController], providers: [Certificacion-ruidoService], exports: [Certificacion-ruidoService] })
export class Certificacion-ruidoModule {}

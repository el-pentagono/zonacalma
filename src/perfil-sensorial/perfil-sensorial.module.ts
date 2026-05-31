import { Module } from '@nestjs/common';
import { Perfil-sensorialController } from './perfil-sensorial.controller';
import { Perfil-sensorialService } from './perfil-sensorial.service';
@Module({ controllers: [Perfil-sensorialController], providers: [Perfil-sensorialService], exports: [Perfil-sensorialService] })
export class Perfil-sensorialModule {}

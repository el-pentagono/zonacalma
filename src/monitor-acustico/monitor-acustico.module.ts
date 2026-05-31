import { Module } from '@nestjs/common';
import { Monitor-acusticoController } from './monitor-acustico.controller';
import { Monitor-acusticoService } from './monitor-acustico.service';
@Module({ controllers: [Monitor-acusticoController], providers: [Monitor-acusticoService], exports: [Monitor-acusticoService] })
export class Monitor-acusticoModule {}

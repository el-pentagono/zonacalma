import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Certificacion-ruidoService } from './certificacion-ruido.service';
@ApiTags('certificacion-ruido')
@Controller('api/v1/certificacion-ruido')
export class Certificacion-ruidoController {
  constructor(private readonly service: Certificacion-ruidoService) {}
  @Get() findAll() { return this.service.findAll(); }
}

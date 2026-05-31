import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Sello-accesibilidadService } from './sello-accesibilidad.service';
@ApiTags('sello-accesibilidad')
@Controller('api/v1/sello-accesibilidad')
export class Sello-accesibilidadController {
  constructor(private readonly service: Sello-accesibilidadService) {}
  @Get() findAll() { return this.service.findAll(); }
}

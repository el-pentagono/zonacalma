import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Mapa-lugaresService } from './mapa-lugares.service';
@ApiTags('mapa-lugares')
@Controller('api/v1/mapa-lugares')
export class Mapa-lugaresController {
  constructor(private readonly service: Mapa-lugaresService) {}
  @Get() findAll() { return this.service.findAll(); }
}

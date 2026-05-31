import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Datos-municipalesService } from './datos-municipales.service';
@ApiTags('datos-municipales')
@Controller('api/v1/datos-municipales')
export class Datos-municipalesController {
  constructor(private readonly service: Datos-municipalesService) {}
  @Get() findAll() { return this.service.findAll(); }
}

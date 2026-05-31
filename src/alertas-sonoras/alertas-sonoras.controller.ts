import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Alertas-sonorasService } from './alertas-sonoras.service';
@ApiTags('alertas-sonoras')
@Controller('api/v1/alertas-sonoras')
export class Alertas-sonorasController {
  constructor(private readonly service: Alertas-sonorasService) {}
  @Get() findAll() { return this.service.findAll(); }
}

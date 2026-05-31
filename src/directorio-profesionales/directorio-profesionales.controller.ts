import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Directorio-profesionalesService } from './directorio-profesionales.service';
@ApiTags('directorio-profesionales')
@Controller('api/v1/directorio-profesionales')
export class Directorio-profesionalesController {
  constructor(private readonly service: Directorio-profesionalesService) {}
  @Get() findAll() { return this.service.findAll(); }
}

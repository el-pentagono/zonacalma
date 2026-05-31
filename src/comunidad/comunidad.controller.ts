import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ComunidadService } from './comunidad.service';
@ApiTags('comunidad')
@Controller('api/v1/comunidad')
export class ComunidadController {
  constructor(private readonly service: ComunidadService) {}
  @Get() findAll() { return this.service.findAll(); }
}

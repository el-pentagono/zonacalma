import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Monitor-acusticoService } from './monitor-acustico.service';
@ApiTags('monitor-acustico')
@Controller('api/v1/monitor-acustico')
export class Monitor-acusticoController {
  constructor(private readonly service: Monitor-acusticoService) {}
  @Get() findAll() { return this.service.findAll(); }
}

import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Perfil-sensorialService } from './perfil-sensorial.service';
@ApiTags('perfil-sensorial')
@Controller('api/v1/perfil-sensorial')
export class Perfil-sensorialController {
  constructor(private readonly service: Perfil-sensorialService) {}
  @Get() findAll() { return this.service.findAll(); }
}

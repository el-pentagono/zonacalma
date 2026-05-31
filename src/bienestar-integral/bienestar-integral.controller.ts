import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Bienestar-integralService } from './bienestar-integral.service';
@ApiTags('bienestar-integral')
@Controller('api/v1/bienestar-integral')
export class Bienestar-integralController {
  constructor(private readonly service: Bienestar-integralService) {}
  @Get() findAll() { return this.service.findAll(); }
}

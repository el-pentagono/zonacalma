import { Controller, Get } from '@nestjs/common';
@Controller('api/v1/health')
export class HealthController {
  @Get()
  check() { return { status: 'ok', app: 'zonacalma', port: 3180, timestamp: new Date().toISOString() }; }
}

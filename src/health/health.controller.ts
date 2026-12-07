import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service.js';
import { HealthCheck } from '@nestjs/terminus';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  async getHealth() {
    return this.healthService.checkLiveness();
  }

  @Get('ready')
  @HealthCheck()
  checkReadiness() {
    return this.healthService.checkReadiness();
  }
}

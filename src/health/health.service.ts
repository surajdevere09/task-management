import { Injectable } from '@nestjs/common';
import {
  DiskHealthIndicator,
  HealthCheckService,
  MemoryHealthIndicator,
  PrismaHealthIndicator,
} from '@nestjs/terminus';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class HealthService {
  constructor(
    private readonly health: HealthCheckService,
    private readonly memory: MemoryHealthIndicator,
    private readonly disk: DiskHealthIndicator,
    private readonly prismaHealth: PrismaHealthIndicator,
    private readonly prisma: PrismaService,
  ) {}

  checkLiveness() {
    return this.health.check([]);
  }

  checkReadiness() {
    return this.health.check([
      // PostgreSQL connection should respond within the default 1000ms timeout.
      () => this.prismaHealth.pingCheck('database', this.prisma),

      // V8 heap memory should remain below 512 MB.
      () => this.memory.checkHeap('memory_heap', '512mb'),

      // Total resident memory should remain below 1 GB.
      () => this.memory.checkRSS('memory_rss', '1gb'),

      // Disk usage should remain below 90%.
      () =>
        this.disk.checkStorage('disk', {
          path: '/',
          thresholdPercent: 0.9,
        }),
    ]);
  }
}

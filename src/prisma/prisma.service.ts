import {
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
  Optional,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly connectionString?: string;

  constructor(@Optional() configService?: ConfigService) {
    const connectionString =
      configService?.get<string>('DATABASE_URL') ?? process.env.DATABASE_URL;
    const adapter = new PrismaPg({
      connectionString: connectionString ?? '',
    });
    super({ adapter });
    this.connectionString = connectionString;
  }

  async onModuleInit() {
    if (!this.connectionString) {
      throw new Error('DATABASE_URL environment variable is not set');
    }
    if (this.connectionString.startsWith('prisma+postgres://')) {
      throw new Error(
        'DATABASE_URL uses "prisma+postgres://", which PrismaPg cannot parse (it falls back to localhost:5432). Use the TCP "postgres://" URL instead.',
      );
    }
    await this.$connect();
    await this.$queryRaw`SELECT 1`;
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}

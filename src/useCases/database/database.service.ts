import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as sql from 'mssql';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool: sql.ConnectionPool;

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    await this.connect();
  }

  async onModuleDestroy() {
    await this.disconnect();
  }

  async connect(): Promise<void> {
    try {
      const connectionString = this.configService.get<string>(
        'DATABASE_CONNECTION_STRING'
      );

      if (!connectionString) {
        throw new Error(
          'DATABASE_CONNECTION_STRING is not defined in .env file'
        );
      }

      this.pool = await sql.connect(connectionString);
      console.log('Connected to Azure SQL Database successfully');
    } catch (error) {
      console.error('Database connection failed:', error.message);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.pool) {
      await this.pool.close();
      console.log('Database connection closed');
    }
  }

  async query<T = any>(queryString: string): Promise<T[]> {
    try {
      const result = await this.pool.request().query(queryString);
      return result.recordset;
    } catch (error) {
      console.error('Query execution failed:', error.message);
      throw error;
    }
  }
}

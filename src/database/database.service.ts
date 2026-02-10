import { Injectable } from '@nestjs/common';

@Injectable()
export class DatabaseService {
  private isConnected = false;

  onModuleInit() {
    this.isConnected = true;
    console.log('DatabaseService initialized and connected to the database.');
  }

  onApplicationShutdown(signal?: string) {
    this.isConnected = false;
    console.log('DatabaseService is shutting down and disconnected from the database. ', signal);
  }

  getStatus() {
    return this.isConnected ? 'Connected to the database' : 'Not connected to the database';
  }

}

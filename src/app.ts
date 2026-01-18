import express, { Express } from 'express';
import { chatAppServer } from './setupServer';
import dataBaseConnection from './setupDatabase';
import { config } from './config';
export class Application {
  public initialize(): void {
    this.loadConfig();
    dataBaseConnection();
    const app: Express = express();
    const server = new chatAppServer(app);
    server.start();
  }

  private loadConfig(): void {
    config.validateConfig();
  }
}

const application: Application = new Application();
application.initialize();

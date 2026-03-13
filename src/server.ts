// @ts-ignore
import * as express from 'express';
import { getEcoCycleSummary, proposeNextImprovement, createImprovementSprint } from '../index';

export interface DashboardConfig {
  port?: number;
  staticPath?: string;
}

/**
 * Dashboard Web Server
 * Serves the EcoCycle dashboard as a web interface
 */
export class DashboardServer {
  private app: express.Express;
  private port: number;
  private staticPath: string;

  constructor(config: DashboardConfig = {}) {
    this.app = express();
    this.port = config.port || 3000;
    this.staticPath = config.staticPath || `${__dirname}/../../public`;

    this.setupMiddleware();
    this.setupRoutes();
  }

  /**
   * Setup middleware
   */
  private setupMiddleware(): void {
    // Parse JSON bodies
    this.app.use(express.json());

    // Serve static files
    this.app.use(express.static(this.staticPath));

    // CORS for Railway
    this.app.use((req: any, res: any, next: any) => {
      res.header('Access-Control-Allow-Origin', '*');
      res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Content-Type');
      next();
    });
  }

  /**
   * Setup routes
   */
  private setupRoutes(): void {
    // Health check
    this.app.get('/api/health', (req: any, res: any) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    // Get EcoCycle summary
    this.app.get('/api/eco-cycle', (req: any, res: any) => {
      try {
        const summary = getEcoCycleSummary();
        res.json({ success: true, summary });
      } catch (error) {
        res.status(500).json({ success: false, error: (error as Error).message });
      }
    });

    // Get next improvement
    this.app.get('/api/eco-cycle/next', (req: any, res: any) => {
      try {
        const proposal = proposeNextImprovement();
        res.json({ success: true, proposal });
      } catch (error) {
        res.status(500).json({ success: false, error: (error as Error).message });
      }
    });

    // Create sprint
    this.app.get('/api/eco-cycle/sprint', (req: any, res: any) => {
      const hours = parseInt(req.query.hours as string) || 8;
      try {
        const sprint = createImprovementSprint(hours);
        res.json({ success: true, sprint, hours });
      } catch (error) {
        res.status(500).json({ success: false, error: (error as Error).message });
      }
    });

    // Root - serve dashboard
    this.app.get('/', (req: any, res: any) => {
      res.sendFile(`${this.staticPath}/index.html`);
    });

    // 404 handler
    this.app.use((req: any, res: any) => {
      res.status(404).json({ error: 'Not found', path: req.path });
    });
  }

  /**
   * Start the server
   */
  start(): void {
    this.app.listen(this.port, () => {
      console.log(`🌐 Dashboard server running on http://localhost:${this.port}`);
      console.log(`📱 EcoCycle API available at http://localhost:${this.port}/api`);
    });
  }

  /**
   * Get Express app (for Railway)
   */
  getApp(): express.Express {
    return this.app;
  }
}

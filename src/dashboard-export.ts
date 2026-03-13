import { DashboardServer } from './dashboard/server';

// Export dashboard server for Railway
export function createDashboardServer(): DashboardServer {
  const server = new DashboardServer({
    port: parseInt(process.env.PORT || '3000'),
    staticPath: `${process.cwd()}/public`,
  });
  return server;
}

// Helper to get Express app (for Railway)
export function getDashboardApp() {
  const server = createDashboardServer();
  return server.getApp();
}

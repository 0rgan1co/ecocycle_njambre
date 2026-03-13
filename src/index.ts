import { EcoCycleDashboard } from './eco-cycle';
import { Tool } from '../types';
import { Agent } from '../agents/agent';

const dashboard: EcoCycleDashboard | null = null;

/**
 * Initialize EcoCycle Dashboard
 */
export function initializeEcoCycleDashboard(agent: Agent): EcoCycleDashboard {
  const ecoCycle = new EcoCycleDashboard(agent);
  return ecoCycle;
}

/**
 * Get dashboard tool
 */
export function createEcoCycleTool(dashboard: EcoCycleDashboard): Tool {
  return {
    name: 'eco-cycle',
    description: 'Show, manage, and interact with the EcoCycle improvement system for Njambre. Displays capabilities, improvement suggestions, and accumulated knowledge.',
    execute: async (input: unknown) => {
      const action = (input as any)?.action || 'show';
      
      switch (action) {
        case 'show':
          return {
            summary: dashboard.getSummary(),
            stages: dashboard.getStages(),
          };
        
        case 'propose':
          return {
            proposal: dashboard.proposeNextImprovement(),
          };
        
        case 'sprint':
          const hours = (input as any)?.hours || 8;
          return {
            sprint: dashboard.createImprovementSprint(hours),
          };
        
        case 'add':
          const item = (input as any)?.item;
          const stage = (input as any)?.stage || 'sprout';
          dashboard.addItem(stage, item);
          return {
            message: `Item added to ${stage} stage`,
            stage,
            item,
          };
        
        case 'update':
          const itemId = (input as any)?.itemId;
          const status = (input as any)?.status || 'pending';
          dashboard.updateItemStatus(itemId, status);
          return {
            message: `Item ${itemId} updated to ${status}`,
          };
        
        case 'move':
          const id = (input as any)?.itemId;
          const fromStage = (input as any)?.from;
          const toStage = (input as any)?.to;
          dashboard.moveItem(id, fromStage, toStage);
          return {
            message: `Item ${id} moved from ${fromStage} to ${toStage}`,
          };
        
        default:
          return {
            error: `Unknown action: ${action}. Valid actions: show, propose, sprint, add, update, move`,
          };
      }
    },
  };
}

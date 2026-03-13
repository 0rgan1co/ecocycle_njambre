import { Agent } from '../agents/agent';
import { Tool } from '../types';

export interface EcoCycleStage {
  name: 'seed' | 'sprout' | 'growth' | 'compost';
  description: string;
  items: EcoCycleItem[];
  progress: number; // 0-100
}

export interface EcoCycleItem {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
  completedAt?: number;
}

/**
 * EcoCycle Dashboard - Visualizes capabilities and improvement cycle
 * 
 * Stages:
 * - Semilla (Seed): Skills installed and their capabilities
 * - Brote (Sprout): Improvement suggestions and ideas
 * - Crecimiento (Growth): Implementations in progress
 * - Compost (Compost): Accumulated learning and best practices
 */
export class EcoCycleDashboard {
  private agent: Agent;
  private stages: Map<string, EcoCycleStage>;
  private history: Map<string, EcoCycleItem[]>;

  constructor(agent: Agent) {
    this.agent = agent;
    this.stages = new Map();
    this.history = new Map();
    this.initializeStages();
  }

  /**
   * Initialize all EcoCycle stages with current capabilities
   */
  private initializeStages(): void {
    // Seed: Installed skills and capabilities
    this.stages.set('seed', {
      name: 'seed',
      description: 'Habilidades instaladas y sus capacidades fundamentales',
      items: this.getInstalledCapabilities(),
      progress: 100,
    });

    // Sprout: Improvement suggestions
    this.stages.set('sprout', {
      name: 'sprout',
      description: 'Sugerencias de mejora y nuevas ideas',
      items: this.getImprovementSuggestions(),
      progress: 20,
    });

    // Growth: Active implementations
    this.stages.set('growth', {
      name: 'growth',
      description: 'Implementaciones en progreso',
      items: this.getActiveImplementations(),
      progress: 45,
    });

    // Compost: Accumulated knowledge
    this.stages.set('compost', {
      name: 'compost',
      description: 'Aprendizaje acumulado y mejores prácticas',
      items: this.getAccumulatedKnowledge(),
      progress: 80,
    });
  }

  /**
   * Seed Stage: Installed capabilities
   */
  private getInstalledCapabilities(): EcoCycleItem[] {
    return [
      {
        id: 'voice-transcription',
        title: '🎙️ Transcripción de Voz',
        description: 'Transcripción de audio con Whisper API (OpenAI/Groq). Soporta español e inglés.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000, // 1 day ago
        completedAt: Date.now(),
      },
      {
        id: 'whatsapp-integration',
        title: '📱 Integración WhatsApp',
        description: 'Integración completa con WhatsApp usando Baileys. Soporta texto, media, grupos y autenticación QR.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 7200000, // 2 hours ago
        completedAt: Date.now(),
      },
      {
        id: 'sqlite-memory',
        title: '💾 Memoria SQLite',
        description: 'Almacenamiento persistente con búsqueda full-text (FTS5). Ideal para conversaciones y contextos.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000,
        completedAt: Date.now(),
      },
      {
        id: 'llm-providers',
        title: '🧠 Proveedores LLM',
        description: 'Sistema de LLMs intercambiables. OpenAI implementado, listo para más.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000,
        completedAt: Date.now(),
      },
      {
        id: 'cli-anything',
        title: '🔨 CLI-Anything',
        description: 'Habilidad para construir interfaces CLI para cualquier software o webapp. Convierte GUI en herramientas agent-ready.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 3600000, // 1 hour ago
        completedAt: Date.now(),
      },
      {
        id: 'agentic-tools',
        title: '🛠️ Sistema de Herramientas',
        description: 'Arquitectura de agentic tool loop con herramientas registrables en runtime.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000,
        completedAt: Date.now(),
      },
    ];
  }

  /**
   * Sprout Stage: Improvement suggestions
   */
  private getImprovementSuggestions(): EcoCycleItem[] {
    return [
      {
        id: 'telegram-integration',
        title: '📲 Integración Telegram',
        description: 'Agregar soporte para Telegram además de WhatsApp. Multi-plataforma.',
        status: 'pending',
        priority: 'medium',
        createdAt: Date.now(),
      },
      {
        id: 'web-dashboard',
        title: '🌐 Dashboard Web',
        description: 'Crear interfaz web visual para monitorear y controlar Njambre.',
        status: 'pending',
        priority: 'high',
        createdAt: Date.now(),
      },
      {
        id: 'mcp-bridge',
        title: '🌉 MCP Bridge',
        description: 'Implementar bridge completo para Model Context Protocol.',
        status: 'pending',
        priority: 'high',
        createdAt: Date.now(),
      },
      {
        id: 'rate-limiting',
        title: '⚡ Rate Limiting',
        description: 'Implementar control de tasa para APIs (Whisper, LLM, WhatsApp).',
        status: 'pending',
        priority: 'medium',
        createdAt: Date.now(),
      },
      {
        id: 'analytics',
        title: '📊 Analytics',
        description: 'Dashboard de analíticas para métricas de uso, errores y rendimiento.',
        status: 'pending',
        priority: 'medium',
        createdAt: Date.now(),
      },
    ];
  }

  /**
   * Growth Stage: Active implementations
   */
  private getActiveImplementations(): EcoCycleItem[] {
    return [
      {
        id: 'eco-cycle-dashboard',
        title: '🌱 Dashboard EcoCycle',
        description: 'Sistema de mejora continua con etapas Semilla, Brote, Crecimiento, Compost.',
        status: 'in_progress',
        priority: 'high',
        createdAt: Date.now() - 1800000, // 30 minutes ago
      },
      {
        id: 'refactoring',
        title: '🔧 Refactorización',
        description: 'Mejorar estructura de código y aplicar mejores prácticas TypeScript.',
        status: 'in_progress',
        priority: 'medium',
        createdAt: Date.now() - 3600000,
      },
    ];
  }

  /**
   * Compost Stage: Accumulated knowledge
   */
  private getAccumulatedKnowledge(): EcoCycleItem[] {
    return [
      {
        id: 'typescript-patterns',
        title: '📘 Patrones TypeScript',
        description: 'Tipos estrictos, interfaces, namespaces, y manejo de errores.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000,
        completedAt: Date.now(),
      },
      {
        id: 'async-patterns',
        title: '⚡ Patrones Asíncronos',
        description: 'Promesas, async/await, y manejo de concurrencia.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000,
        completedAt: Date.now(),
      },
      {
        id: 'api-integration',
        title: '🔗 Integración API',
        description: 'Cómo integrar APIs externas (OpenAI, Groq, WhatsApp) con TypeScript.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000,
        completedAt: Date.now(),
      },
      {
        id: 'error-handling',
        title: '🛡️ Manejo de Errores',
        description: 'Try/catch, logging, y recuperación de errores robusta.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000,
        completedAt: Date.now(),
      },
      {
        id: 'testing-approach',
        title: '🧪 Enfoque de Testing',
        description: 'Unit tests, E2E, y validación de componentes.',
        status: 'completed',
        priority: 'high',
        createdAt: Date.now() - 86400000,
        completedAt: Date.now(),
      },
    ];
  }

  /**
   * Get all stages
   */
  getStages(): EcoCycleStage[] {
    return Array.from(this.stages.values());
  }

  /**
   * Get specific stage
   */
  getStage(stageName: string): EcoCycleStage | undefined {
    return this.stages.get(stageName);
  }

  /**
   * Add item to stage
   */
  addItem(stageName: string, item: EcoCycleItem): void {
    const stage = this.stages.get(stageName);
    if (stage) {
      stage.items.push(item);
    }
  }

  /**
   * Update item status
   */
  updateItemStatus(itemId: string, status: 'pending' | 'in_progress' | 'completed'): void {
    for (const stage of this.stages.values()) {
      const item = stage.items.find(i => i.id === itemId);
      if (item) {
        item.status = status;
        if (status === 'completed') {
          item.completedAt = Date.now();
        }
        break;
      }
    }
  }

  /**
   * Move item between stages
   */
  moveItem(itemId: string, fromStage: string, toStage: string): void {
    const from = this.stages.get(fromStage);
    const to = this.stages.get(toStage);

    if (!from || !to) {
      throw new Error(`Stage not found: ${from} or ${to}`);
    }

    const itemIndex = from.items.findIndex(i => i.id === itemId);
    if (itemIndex === -1) {
      throw new Error(`Item not found: ${itemId}`);
    }

    const [item] = from.items.splice(itemIndex, 1);
    to.items.push(item);
  }

  /**
   * Get dashboard summary
   */
  getSummary(): string {
    const stages = this.getStages();
    let summary = '🌱 **EcoCycle Dashboard - Njambre**\n\n';

    stages.forEach(stage => {
      const emoji = this.getStageEmoji(stage.name);
      const progressBar = this.getProgressBar(stage.progress);
      
      summary += `${emoji} **${this.capitalize(stage.name)}** - ${stage.description}\n`;
      summary += `   Progreso: ${progressBar}\n`;
      summary += `   Items: ${stage.items.filter(i => i.status === 'completed').length}/${stage.items.length} completados\n\n`;
    });

    summary += '---\n';
    summary += `📊 **Resumen:**\n`;
    summary += `• Total capacidades: ${this.getTotalCapabilities()}\n`;
    summary += `• Mejoras pendientes: ${this.getPendingImprovements()}\n`;
    summary += `• Implementaciones activas: ${this.countActiveImplementations()}\n`;
    summary += `• Conocimientos acumulados: ${this.countAccumulatedKnowledge()}\n`;

    return summary;
  }

  /**
   * Get total capabilities count
   */
  private getTotalCapabilities(): number {
    const seed = this.stages.get('seed');
    return seed?.items.filter(i => i.status === 'completed').length || 0;
  }

  /**
   * Get pending improvements count
   */
  private getPendingImprovements(): number {
    const sprout = this.stages.get('sprout');
    return sprout?.items.filter(i => i.status === 'pending').length || 0;
  }

  /**
   * Get active implementations count
   */
  private countActiveImplementations(): number {
    const growth = this.stages.get('growth');
    return growth?.items.filter(i => i.status === 'in_progress').length || 0;
  }

  /**
   * Get accumulated knowledge count
   */
  private countAccumulatedKnowledge(): number {
    const compost = this.stages.get('compost');
    return compost?.items.filter(i => i.status === 'completed').length || 0;
  }

  /**
   * Get progress bar
   */
  private getProgressBar(progress: number): string {
    const filled = Math.floor(progress / 10);
    const empty = 10 - filled;
    return '[' + '█'.repeat(filled) + '░'.repeat(empty) + `] ${progress}%`;
  }

  /**
   * Get stage emoji
   */
  private getStageEmoji(stage: string): string {
    const emojis: Record<string, string> = {
      'seed': '🌱',
      'sprout': '🌿',
      'growth': '🌳',
      'compost': '🍂',
    };
    return emojis[stage] || '•';
  }

  /**
   * Capitalize first letter
   */
  private capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /**
   * Propose next improvement based on current state
   */
  proposeNextImprovement(): string {
    const sprout = this.stages.get('sprout');
    const pending = sprout?.items.filter(i => i.status === 'pending') || [];
    
    if (pending.length === 0) {
      return '✅ ¡No hay mejoras pendientes! El sistema está en excelente estado.';
    }

    // Sort by priority (high > medium > low)
    const prioritized = pending.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });

    const next = prioritized[0];
    return `🎯 **Siguiente mejora sugerida:**\n\n${this.getStageEmoji('sprout')} ${next.title}\n   ${next.description}\n\n   Prioridad: ${next.priority.toUpperCase()}\n   ID: ${next.id}`;
  }

  /**
   * Create improvement plan for next sprint
   */
  createImprovementSprint(hours: number = 8): string {
    const sprout = this.stages.get('sprout');
    const pending = sprout?.items.filter(i => i.status === 'pending') || [];
    
    const prioritized = pending
      .sort((a, b) => {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      })
      .slice(0, 3); // Top 3 items

    let plan = `🚀 **Plan de Mejora (${hours}h Sprint)**\n\n`;
    
    prioritized.forEach((item, index) => {
      plan += `${index + 1}. ${item.title}\n`;
      plan += `   ${item.description}\n`;
      plan += `   Prioridad: ${item.priority.toUpperCase()}\n\n`;
    });

    plan += '---\n';
    plan += '💡 **Tip:** Puedo ayudar a implementar cualquiera de estas mejoras. Solo dime "implementar [ID]" o "empezar con [título]".';

    return plan;
  }
}

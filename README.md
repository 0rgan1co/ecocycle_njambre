# 🌱 EcoCycle - Njambre AI Agent Dashboard

Agentic AI tool loop with MCP bridge, SQLite memory, hot-swappable LLM providers, and continuous improvement system.

![EcoCycle](https://img.shields.io/badge/EcoCycle-Sistema%20de%20Mejora%20Continua-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Quick Start

### Railway Deployment

1. Set environment variables in Railway dashboard:
   - `OPENAI_API_KEY` - Your OpenAI API key (required)
   - `GROQ_API_KEY` - Groq API key for fast transcription (recommended)
   - `VOICE_LANGUAGE` - Voice transcription language (default: 'es')

2. Railway will automatically deploy with configured variables.

3. Build command: `npm run build`
4. Start command: `npm run dashboard`

**Note:** Groq is recommended for voice transcription - it's ~10x faster than OpenAI Whisper.

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Set your environment variables:
```bash
export OPENAI_API_KEY="your-openai-api-key"
export GROQ_API_KEY="your-groq-api-key"
export VOICE_LANGUAGE="es"
```

3. Run:
```bash
npm run dev
```

## 📁 Project Structure

```
src/
├── agents/           # Agent implementation with tool system
├── channels/          # WhatsApp integration
├── dashboard/         # EcoCycle continuous improvement system
├── memory/           # SQLite memory store with FTS5 search
├── tools/            # CLI-Anything tool
├── types/            # TypeScript type definitions
└── index.ts          # Main entry point
```

## 🌱 EcoCycle Dashboard

Continuous improvement system with 4 stages:

### Stages

1. **🌱 Semilla (Seed)** - Skills installed and their fundamental capabilities
2. **🌿 Brote (Sprout)** - Improvement suggestions and new ideas
3. **🌳 Crecimiento (Growth)** - Implementations in progress
4. **🍂 Compost (Compost)** - Accumulated learning and best practices

### How It Works

```
Semilla → Brote → Crecimiento → Compost → Semilla (repeat)
  ↓          ↓           ↓          ↓          ↓
Identificar   Proponer    Implementar  Aprender   Aplicar
gaps         mejoras    y probar    lecciones  aprendizaje
```

### Usage

```bash
# Get full dashboard
"Show me the EcoCycle dashboard"

# Get next improvement suggestion
"What should I work on next?"

# Create improvement sprint
"Create an 8-hour improvement sprint"
```

## 🌐 Web Dashboard

The EcoCycle dashboard is available as a web interface deployed on Railway!

### Accessing the Dashboard

Once deployed, you can access the dashboard at:
```
https://your-project-name.up.railway.app
```

### API Endpoints

- `GET /` - Dashboard UI
- `GET /api/health` - Health check
- `GET /api/eco-cycle` - Get full EcoCycle summary
- `GET /api/eco-cycle/next` - Get next improvement suggestion
- `GET /api/eco-cycle/sprint?hours=8` - Create improvement sprint plan

### Features

- 📊 Real-time EcoCycle dashboard
- 🔄 Auto-refresh every 30 seconds
- 💡 Next improvement suggestions
- 🚀 Sprint planning
- 📱 Access from any device
- 🎨 Responsive design

## 📱 WhatsApp Integration

The agent supports WhatsApp messaging using Baileys library with full features:

- **Text messages** - Send and receive text
- **Media messages** - Support for images, videos, audio, and documents
- **Group messages** - Participate in WhatsApp groups
- **QR-code pairing** - Easy authentication with QR code
- **Persistent sessions** - Session credentials stored locally

### Setup

```typescript
import { initializeWhatsApp, sendWhatsAppMessage } from './index';

await initializeWhatsApp((qr) => {
  console.log('Scan this QR code:', qr);
});

await sendWhatsAppMessage('1234567890@s.whatsapp.net', 'Hello from Njambre!');
```

## 🎙️ Voice Transcription

The agent can transcribe voice messages using Whisper API:

### Supported Audio Formats
- mp3, mp4, mpeg, mpga, m4a, wav, webm

### Transcription Providers

#### OpenAI Whisper (Default)
- Uses OpenAI's Whisper API
- Requires `OPENAI_API_KEY`

#### Groq Whisper (Recommended - Faster!)
- Uses Groq's optimized Whisper models
- **Much faster** than OpenAI due to Groq's specialized hardware
- Cheaper than OpenAI
- Requires `GROQ_API_KEY`
- Automatically used if API key is provided

## 💾 Memory

SQLite-based memory with full-text search:

```typescript
await saveMemory('user_name', 'Jorge');
const name = await getMemory('user_name');
const results = await searchMemories('user');
```

## 🛠️ Tools

### Built-in Tools

- `calculator` - Basic arithmetic calculations
- `get_time` - Get current date and time
- `cli-anything` - Build, refine, test, and validate CLI-Anything harnesses
- `eco-cycle` - Manage EcoCycle continuous improvement system

## 🔗 CLI-Anything Integration

Build agent-ready CLI interfaces for any software or webapp. This enables AI agents to:

- Control GUI applications through structured text commands
- Build new webapps with full CLI automation
- Create harnesses for development, deployment, and testing workflows
- Execute complex workflows with JSON output

## 📦 Build

```bash
npm run build  # Compile TypeScript
```

## 📝 Notes

- Whisper API is used for voice transcription
- Memory is stored in `./data/memories.db`
- Tools are hot-swappable - add new ones at runtime
- Type-safe with TypeScript
- EcoCycle enables continuous improvement loop

## 📊 Dashboard Features

- Real-time progress tracking
- Priority-based improvement suggestions
- Sprint planning capabilities
- Knowledge accumulation
- Mobile-responsive design

## 🔮 Roadmap

- [x] EcoCycle Dashboard ✅
- [x] CLI-Anything integration ✅
- [x] WhatsApp integration ✅
- [x] Web Dashboard ✅
- [ ] MCP bridge implementation
- [ ] More LLM providers (Google, Anthropic, etc.)
- [ ] Agent swarms
- [ ] Agent-to-agent communication
- [ ] Mesh workflows
- [ ] Plugin system
- [ ] Telegram integration (via EcoCycle improvement)

## 📄 License

MIT License - feel free to use this project!

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

---

**Built with ❤️ for continuous AI improvement**

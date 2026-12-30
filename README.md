> **NOTICE (audit 2026-12-30):** This file is historical and partly inaccurate (e.g. the build currently fails and the app crashes at runtime). See `AGENTS.md` and `docs/IMPLEMENTATION_STATUS.md` for verified status.

# ArenaForge M1.1

ArenaForge is a 3D game engine framework built with modern web technologies.

## Technology Stack

- TypeScript
- Vite
- Three.js
- React Three Fiber
- Rapier.js
- Vitest
- Playwright
- HTML/CSS

## Prerequisites

- Node.js (version 16 or higher)
- npm (version 8 or higher)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd arenaforge
```

2. Install dependencies:
```bash
npm install
```

## Development

### Start Development Server
```bash
npm run dev
```

This will start the Vite development server.

### Run Tests
```bash
# Run all tests
npm run test

# Run unit tests only
npm run test:unit

# Run integration tests only
npm run test:integration

# Run E2E tests only
npm run test:e2e
```

### Build for Production
```bash
npm run build
```

## Project Structure

```
src/
├── simulation/     # Core simulation logic (independent of rendering)
├── combat/         # Combat systems (not implemented in M1.1)
├── ai/             # AI systems (not implemented in M1.1)  
├── movement/       # Movement/physics systems
├── events/         # Event handling systems
├── replay/         # Replay systems (not implemented in M1.1)
├── renderer/       # Rendering components and utilities
├── input/          # Input handling system
├── characters/     # Character definitions and management
├── arena/          # Arena/map management
└── ui/             # User interface components

tests/
├── unit/           # Unit tests
├── integration/    # Integration tests  
└── e2e/            # End-to-end tests

docs/
```

## Architecture Overview

See [Architecture Documentation](docs/architecture.md)

## Testing Strategy

See [Testing Documentation](docs/testing.md)

## Success Criteria

1. Application starts using Vite
2. TypeScript strict mode is enabled
3. Three.js canvas initializes
4. Rapier initializes successfully
5. Vitest executes tests
6. Playwright can open the application
7. Production build succeeds
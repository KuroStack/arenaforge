> **SUPERSEDED (audit 2026-12-30):** see `docs/TESTING_STRATEGY.md`. The content below is historical and partly inaccurate (no Playwright tests exist; `npm run test:e2e` fails).

# ArenaForge Testing Documentation

## Overview

This document describes the testing strategy and implementation for ArenaForge M1.1.

## Test Structure

```bash
tests/
├── unit/           # Unit tests for individual functions/components
├── integration/    # Integration tests for component interactions  
└── e2e/            # End-to-end tests for browser application
```

## Testing Tools

- **Vitest**: For fast unit and integration testing
- **Playwright**: For end-to-end browser testing
- **React Testing Library**: For React component testing

## Running Tests

### Unit Tests
```bash
npm run test:unit
```

### Integration Tests
```bash
npm run test:integration
```

### End-to-End Tests
```bash
npm run test:e2e
```

### All Tests
```bash
npm run test
```

## Test Coverage

The following functionalities are being tested:

1. **Application Initialization** - Ensures the app starts correctly
2. **Three.js Renderer** - Tests Three.js components and canvas initialization  
3. **Rapier Physics** - Verifies physics engine integration
4. **Basic TypeScript** - Checks core TypeScript functionality and types
5. **Browser Startup** - Ensures the browser application loads properly

## Test Implementation Details

### Unit Tests
- Located in `src/tests/unit/`
- Use Vitest with JSDOM environment
- Focus on individual component/module functionality

### Integration Tests  
- Located in `src/tests/integration/`
- Test interaction between components/modules
- Verify proper integration with Vite and other frameworks

### End-to-End Tests
- Located in `src/tests/e2e/`  
- Use Playwright to test browser interactions
- Simulate real user scenarios

## Development Workflow

1. Write tests that describe desired functionality (TDD approach)
2. Implement minimum code needed to pass tests
3. Run all tests to verify implementation
4. Refactor as needed while maintaining passing tests
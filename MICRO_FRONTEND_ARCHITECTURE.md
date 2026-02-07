# Micro-Frontend Architecture Setup

## Architecture Overview

```
┌─────────────────────────────────────────┐
│     Container (Root MFE)                │
│     (Port 3000)                         │
│  ┌──────────────────────────────────┐  │
│  │  App Component                   │  │
│  │  - Header                        │  │
│  │  - Lazy loads MFE1 Component     │  │
│  │  ┌────────────────────────────┐  │  │
│  │  │  MFE1 Component            │  │  │
│  │  │  (Loaded via Module Fed)   │  │  │
│  │  └────────────────────────────┘  │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
           ↓ imports from
┌─────────────────────────────────────────┐
│     MFE1 (Child MFE)                    │
│     (Port 3001)                         │
│  - Exposes ./app module                 │
│  - Shared dependencies (React, React-DOM)
└─────────────────────────────────────────┘
```

## Key Changes Made

### 1. Container Configuration (webpack.config.js)
- **Name**: "container"
- **Remote**: `mfe1@http://localhost:3001/remoteEntry.js`
- **Shared**: React and React-DOM as singletons

### 2. MFE1 Configuration (webpack.config.js)
- **Name**: "mfe1"
- **Exposes**: `./app` → `./src/App.tsx`
- **Shared**: All dependencies with React/React-DOM as singletons and eager

### 3. Container App.tsx
```tsx
const MFE1App = lazy(() => import("mfe1/app"));
// Suspense wraps the dynamic import for loading state
<Suspense fallback={<div>Loading MFE1...</div>}>
  <MFE1App />
</Suspense>
```

### 4. MFE1 App.tsx
- Properly typed React functional component
- Self-contained styling and content
- Can be consumed as a module

### 5. Bootstrap Pattern
- **index.tsx**: Uses dynamic import of bootstrap
- **bootstrap.tsx**: Handles standalone execution via bootstrap entry point
- This pattern enables both federated and standalone modes

### 6. Type Safety
- Added `types.d.ts` in container for Module Federation types
- Resolves TypeScript compilation errors for federated modules

## Running the Applications

### Start MFE1 (Child)
```bash
cd root/mfe1
npm install
npm start  # Runs on port 3001
```

### Start Container (Root)
```bash
cd root/container
npm install
npm start  # Runs on port 3000
```

Visit `http://localhost:3000` to see the container loading MFE1 dynamically.

## Benefits of This Architecture

1. **Independent Deployment**: Each MFE can be deployed separately
2. **Shared Dependencies**: React and React-DOM are singletons, reducing bundle size
3. **Lazy Loading**: MFE1 is loaded on demand with Suspense fallback
4. **Type Safety**: TypeScript declarations for federated modules
5. **Scalability**: Easy to add more MFEs following the same pattern

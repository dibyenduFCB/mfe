# Micro-Frontend Architecture with Module Federation

A production-ready micro-frontend setup using Webpack 5 Module Federation with React, TypeScript, and separate container and child MFE applications.

## 📋 Project Structure

```
root/
├── container/          # Root/Host MFE (Port 3000)
│   ├── src/
│   │   ├── App.tsx     # Main app component
│   │   ├── Header.tsx  # Header component
│   │   ├── index.tsx   # Entry point
│   │   └── types.d.ts  # Type declarations for federated modules
│   ├── webpack.config.js
│   ├── tsconfig.json
│   └── package.json
│
├── mfe1/               # Child MFE (Port 3001)
│   ├── src/
│   │   ├── App.tsx     # MFE1 app component
│   │   ├── MultiStepForm.tsx  # Multi-step form component
│   │   ├── bootstrap.tsx       # Bootstrap for standalone mode
│   │   ├── index.tsx           # Entry point with dynamic import
│   │   └── index.html
│   ├── public/
│   ├── webpack.config.js
│   ├── tsconfig.json
│   └── package.json
│
├── package.json        # Root package.json
└── MICRO_FRONTEND_ARCHITECTURE.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

1. **Install dependencies for all applications:**

```bash
# Install root dependencies
npm install

# Install container dependencies
cd container
npm install
cd ..

# Install mfe1 dependencies
cd mfe1
npm install
cd ..
```

### Running the Applications

You need to run both applications in separate terminals:

**Terminal 1 - Start MFE1 (Child Micro-Frontend):**
```bash
cd mfe1
npm start
# Runs on http://localhost:3001
# Exposes remoteEntry.js at http://localhost:3001/remoteEntry.js
```

**Terminal 2 - Start Container (Root/Host Micro-Frontend):**
```bash
cd container
npm start
# Runs on http://localhost:3000
# Loads MFE1 dynamically from port 3001
```

Visit `http://localhost:3000` in your browser to see the container with MFE1 loaded inside it.

## 🏗️ Architecture Overview

### Module Federation Configuration

#### Container (Host)
- **Name**: `container`
- **Remotes**: Loads `mfe1` from `http://localhost:3001/remoteEntry.js`
- **Shared Dependencies**: React & React-DOM (eager: true)
- **Port**: 3000

```javascript
// container/webpack.config.js
new ModuleFederationPlugin({
  name: "container",
  remotes: {
    mfe1: "mfe1@http://localhost:3001/remoteEntry.js",
  },
  shared: {
    react: { singleton: true, eager: true },
    "react-dom": { singleton: true, eager: true },
  },
})
```

#### MFE1 (Child)
- **Name**: `mfe1`
- **Exposes**: `./app` → `./src/App.tsx`
- **Shared Dependencies**: React & React-DOM (eager: false)
- **Port**: 3001

```javascript
// mfe1/webpack.config.js
new ModuleFederationPlugin({
  name: "mfe1",
  exposes: {
    "./app": "./src/App.tsx"
  },
  filename: "remoteEntry.js",
  shared: {
    react: { singleton: true, eager: false },
    "react-dom": { singleton: true, eager: false },
  },
})
```

## 🔄 How It Works

1. **Container Initialization**
   - Loads React eagerly (before any other code)
   - Loads remoteEntry.js from MFE1

2. **Dynamic Import**
   - Container uses `lazy()` and `Suspense` to load MFE1 component
   - `import("mfe1/app")` dynamically imports the exposed module

3. **Shared Dependencies**
   - React and React-DOM are shared as singletons
   - Only one instance of React runs in the entire application
   - Reduces bundle size and prevents version conflicts

4. **Standalone Mode**
   - MFE1 can run independently on port 3001
   - Bootstrap pattern allows both federated and standalone execution

## 📦 Features

✅ **Independent Deployment** - Each MFE can be deployed separately
✅ **Type Safety** - Full TypeScript support with type declarations
✅ **Lazy Loading** - Child MFEs load on-demand with Suspense
✅ **Shared Dependencies** - React is shared as singleton
✅ **Scalable** - Easy to add more child MFEs
✅ **Development Mode** - Built-in webpack dev server with hot reload
✅ **Multi-Step Form** - Included example component in MFE1

## 📝 Key Components

### Container/App.tsx
Dynamically imports and renders MFE1 with lazy loading:
```tsx
const MFE1App = lazy(() => import("mfe1/app"));

<Suspense fallback={<div>Loading MFE1...</div>}>
  <MFE1App />
</Suspense>
```

### MFE1/App.tsx
Exposes a multi-step form component that can be consumed by the host:
```tsx
<MultiStepForm />
```

### MultiStepForm.tsx
A fully functional form with:
- Step-based progression (Name → Email → Password → Summary)
- Input validation
- Error handling
- State management with useReducer

## 🔧 Configuration Files

- `webpack.config.js` - Module Federation and build configuration
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies and scripts
- `.gitignore` - Git ignore patterns

## 📚 Development Tips

1. **Hot Module Replacement** - Changes are automatically reflected without page reload
2. **Debugging** - Use browser DevTools to inspect federated modules
3. **Port Management** - Keep ports 3000 (container) and 3001 (mfe1) available
4. **CORS** - Headers are configured in webpack dev server for cross-origin requests

## 🚢 Deployment

For production deployment:

1. Build each MFE separately
2. Host MFE1's `remoteEntry.js` on a CDN or server
3. Update container's remote URL to point to production server
4. Deploy container after MFE1 is available

Example production config:
```javascript
remotes: {
  mfe1: "mfe1@https://cdn.example.com/mfe1/remoteEntry.js",
}
```

## 📄 License

MIT

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

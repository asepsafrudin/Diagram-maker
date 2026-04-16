# Architecture Documentation

## System Overview

GUI Diagram Struktur & SOP adalah aplikasi web modern yang dibangun dengan React 19, TypeScript, dan Tailwind CSS. Aplikasi ini dirancang dengan arsitektur komponen yang modular, state management yang terpusat, dan data flow yang jelas.

```
┌─────────────────────────────────────────────────────────────┐
│                    React Application                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Sidebar    │  │   Canvas     │  │   Toolbar    │      │
│  │  Navigation  │  │   Editor     │  │   Controls   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                 │                  │              │
│         └─────────────────┼──────────────────┘              │
│                           │                                 │
│         ┌─────────────────▼──────────────────┐              │
│         │     Zustand Store (Global State)   │              │
│         │  - Diagram Type & Name             │              │
│         │  - Nodes & Edges                   │              │
│         │  - Undo/Redo History               │              │
│         │  - Selection State                 │              │
│         └─────────────────┬──────────────────┘              │
│                           │                                 │
│         ┌─────────────────▼──────────────────┐              │
│         │    Custom Hooks & Utilities        │              │
│         │  - useDiagram (diagram operations) │              │
│         │  - useJsonImport (data parsing)    │              │
│         │  - Converters (format conversion)  │              │
│         └─────────────────┬──────────────────┘              │
│                           │                                 │
│         ┌─────────────────▼──────────────────┐              │
│         │    External Libraries              │              │
│         │  - React Flow (canvas)             │              │
│         │  - shadcn/ui (components)          │              │
│         │  - Tailwind CSS (styling)          │              │
│         └──────────────────────────────────────┘            │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Component Hierarchy

```
App
├── ThemeProvider
│   └── TooltipProvider
│       └── Router
│           └── Home (Main Page)
│               ├── Sidebar
│               │   ├── Diagram Type Selector
│               │   ├── Diagram Name Editor
│               │   └── Action Buttons
│               ├── Canvas
│               │   ├── ReactFlow Container
│               │   ├── Background Grid
│               │   ├── Controls
│               │   └── Nodes & Edges
│               ├── Toolbar
│               │   ├── Shape Tools
│               │   ├── Edit Tools
│               │   └── Import/Export Tools
│               ├── ImportDialog
│               │   ├── Upload Tab
│               │   └── Paste Tab
│               └── SampleDataDialog
│                   └── Sample List
```

### Component Responsibilities

#### Pages
- **Home.tsx** — Main editor page yang mengorkestra semua komponen

#### Components
- **Sidebar** — Navigation, diagram type selection, action buttons
- **Canvas** — React Flow canvas untuk diagram editing
- **Toolbar** — Floating toolbar dengan tools untuk editing
- **ImportDialog** — Dialog untuk import JSON (upload/paste)
- **SampleDataDialog** — Dialog untuk memilih sample data

#### UI Components (shadcn/ui)
- Button, Dialog, Tabs, Tooltip, Card, Input, Textarea, Select, dll.

## State Management

### Zustand Store (diagramStore.ts)

```typescript
interface DiagramState {
  // Diagram metadata
  diagramType: DiagramType;
  diagramName: string;
  
  // Canvas state
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  
  // History
  history: HistoryEntry[];
  historyIndex: number;
  
  // Actions
  setDiagramType(type: DiagramType): void;
  setDiagramName(name: string): void;
  addNode(node: DiagramNode): void;
  deleteNode(id: string): void;
  updateNode(id: string, updates: Partial<DiagramNode>): void;
  addEdge(edge: DiagramEdge): void;
  deleteEdge(id: string): void;
  setSelectedNode(id: string | null): void;
  setSelectedEdge(id: string | null): void;
  undo(): void;
  redo(): void;
  canUndo: boolean;
  canRedo: boolean;
}
```

### Data Flow

```
User Action
    │
    ▼
Component Event Handler
    │
    ▼
Store Action (setSelectedNode, addNode, etc.)
    │
    ▼
Store State Updated
    │
    ▼
Component Re-render
    │
    ▼
UI Updated
```

## Data Structures

### Diagram Types

```typescript
type DiagramType = 'flowchart' | 'orgchart' | 'bpmn';

interface DiagramNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: {
    label: string;
    [key: string]: any;
  };
  style?: CSSProperties;
}

interface DiagramEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  label?: string;
  animated?: boolean;
}
```

### JSON Import Format

```typescript
interface OrgChartData {
  struktur_organisasi_lengkap: {
    instansi: string;
    direktorat: string;
    unit_kerja: UnitKerja[];
  };
}

interface UnitKerja {
  id: string;
  nama_unit: string;
  pimpinan: Person;
  sub_unit: SubUnit[];
}

interface Person {
  nama: string;
  jabatan: string;
  pangkat: string;
  nip: string;
  jabatan_detail?: string;
}
```

## Data Processing Pipeline

### JSON Import Flow

```
Raw JSON Input
    │
    ▼
JSON Validation (Zod)
    │
    ▼
Parser (jsonToOrgChart)
    ├── Extract hierarchy
    ├── Generate node IDs
    ├── Calculate positions
    └── Create edges
    │
    ▼
Nodes & Edges Array
    │
    ▼
Store Update
    │
    ▼
Canvas Render
```

### JSON to Org Chart Converter

```typescript
export function jsonToOrgChart(data: any): {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
} {
  // 1. Traverse JSON structure
  // 2. Create node for each person/unit
  // 3. Create edges for hierarchy relationships
  // 4. Calculate hierarchical positions
  // 5. Return nodes and edges
}
```

## Styling Architecture

### Tailwind CSS 4 with Custom Theme

```css
/* Global theme variables (index.css) */
:root {
  --primary: oklch(...);
  --secondary: oklch(...);
  --accent: oklch(...);
  --background: oklch(...);
  --foreground: oklch(...);
  /* ... more colors ... */
}

/* Custom utilities */
.glass {
  @apply bg-white/10 backdrop-blur-md border border-white/20;
}

.shadow-elevation-1 {
  @apply shadow-sm;
}

.shadow-elevation-4 {
  @apply shadow-lg;
}
```

### Design System

| Layer | Purpose | Example |
|-------|---------|---------|
| **Base** | HTML resets, typography | `button`, `body` |
| **Components** | Reusable UI patterns | `.button`, `.card`, `.glass` |
| **Utilities** | Atomic styling | `flex`, `gap-2`, `bg-primary` |

## Performance Considerations

### Optimization Strategies

1. **Code Splitting** — React Router lazy loading untuk pages
2. **Component Memoization** — useMemo, useCallback untuk expensive operations
3. **State Optimization** — Zustand untuk efficient state updates
4. **Image Optimization** — CDN URLs untuk static assets
5. **Bundle Analysis** — Vite untuk optimal bundling

### Rendering Performance

- React Flow handles large diagrams efficiently dengan virtual rendering
- Zustand provides fine-grained reactivity (only affected components re-render)
- Tailwind CSS uses PurgeCSS to remove unused styles

## Error Handling

### Error Boundaries

```typescript
// ErrorBoundary component catches React errors
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### Async Error Handling

```typescript
// JSON import with try-catch
try {
  const data = await loadSampleData(filename);
  await importJson(data, diagramType);
} catch (error) {
  // Show error toast
  toast.error(error.message);
}
```

## Security Considerations

1. **Input Validation** — Zod schema validation untuk JSON input
2. **XSS Prevention** — React auto-escapes content
3. **CSRF Protection** — Same-origin requests only
4. **Content Security Policy** — Configured in deployment

## Testing Strategy

### Unit Tests
- Store actions (Zustand)
- Converter functions (jsonToOrgChart)
- Utility functions

### Integration Tests
- Component interactions
- State management flow
- Data import pipeline

### E2E Tests
- User workflows (import, edit, export)
- Keyboard shortcuts
- Error scenarios

## Deployment Architecture

### Development
```
pnpm dev → Vite Dev Server (HMR)
```

### Production
```
pnpm build → Vite Build → dist/ folder
pnpm start → Express Server → Serve dist/
```

### Environment Variables

```env
VITE_APP_TITLE=GUI Diagram Struktur & SOP
VITE_APP_LOGO=/logo.svg
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=xxx
```

## Future Architecture Improvements

### Planned Enhancements

1. **Real-time Collaboration** — WebSocket untuk multi-user editing
2. **Backend API** — Node.js/Express untuk data persistence
3. **Database** — PostgreSQL untuk storing diagrams
4. **Authentication** — OAuth2/JWT untuk user management
5. **File Storage** — S3 untuk storing exported files

### Scalability Considerations

- Microservices untuk export/rendering
- Message queue untuk async operations
- Cache layer untuk frequently accessed data
- CDN untuk static assets

## Development Workflow

### Local Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Type checking
pnpm check

# Format code
pnpm format

# Build for production
pnpm build
```

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/amazing-feature

# Make changes and commit
git commit -m "feat: Add amazing feature"

# Push to remote
git push origin feature/amazing-feature

# Create Pull Request on GitHub
```

## Code Style Guide

### TypeScript
- Strict mode enabled
- No `any` types (use `unknown` or generics)
- Explicit return types for functions

### React
- Functional components with Hooks
- Custom hooks for logic reuse
- Props destructuring

### Naming Conventions
- Components: PascalCase (e.g., `MyComponent`)
- Functions: camelCase (e.g., `myFunction`)
- Constants: UPPER_SNAKE_CASE (e.g., `MY_CONSTANT`)
- Files: kebab-case (e.g., `my-component.tsx`)

## Troubleshooting

### Common Issues

**Issue**: Canvas not rendering
- **Solution**: Check if React Flow is properly initialized, verify nodes/edges data

**Issue**: State not updating
- **Solution**: Verify Zustand store is properly subscribed, check for mutation issues

**Issue**: JSON import fails
- **Solution**: Validate JSON format against schema, check console for error messages

**Issue**: Styling issues
- **Solution**: Clear Tailwind cache, rebuild CSS, check for conflicting utilities

---

For more information, see [README.md](./README.md) and [CONTRIBUTING.md](./CONTRIBUTING.md).

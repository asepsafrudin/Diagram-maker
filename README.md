# GUI Diagram Struktur & SOP

**Aplikasi web interaktif untuk membuat, mengedit, dan mengekspor diagram organisasi, flowchart, dan BPMN dengan mudah.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.2.1-blue.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue.svg)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.14-blue.svg)](https://tailwindcss.com)

## 🎯 Fitur Utama

### Diagram Types
- **Org Chart** — Visualisasi struktur organisasi dengan hierarchy yang jelas
- **Flowchart** — Buat diagram alur proses bisnis dan algoritma
- **BPMN** — Business Process Model and Notation untuk proses kompleks

### Import & Export
- **JSON Import** — Import struktur organisasi dari file JSON atau paste langsung
- **Sample Data** — Load pre-configured sample data untuk quick start
- **Export Formats** — Export ke PDF, PNG, SVG, dan DOCX (coming soon)

### Editor Features
- **Interactive Canvas** — Drag-drop nodes, create connections, edit properties
- **Real-time Collaboration** — Undo/Redo, keyboard shortcuts, auto-save
- **Flexible Parser** — Parser yang fleksibel untuk berbagai format JSON
- **Auto-Layout** — Automatic hierarchical layout untuk org chart (coming soon)

### Design
- **Enterprise Sophistication** — Glassmorphism design dengan layered depth
- **Dark/Light Mode** — Full theme support dengan CSS variables
- **Responsive** — Mobile-friendly interface dengan touch support

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ dan pnpm 10+
- Modern browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone repository
git clone https://github.com/asepsafrudin/Diagram-maker.git
cd Diagram-maker

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Aplikasi akan tersedia di `http://localhost:3000`

### Build for Production

```bash
# Build aplikasi
pnpm build

# Preview production build
pnpm preview

# Start production server
pnpm start
```

## 📖 Dokumentasi

### Struktur Project

```
gui-diagram-sop/
├── client/                          # Frontend React application
│   ├── public/                      # Static assets & sample data
│   │   ├── sample-org-chart.json   # Sample organizational structure
│   │   └── tim_kerja_peipd.json    # Tim Kerja PEIPD sample
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── canvas/              # Canvas & diagram editor
│   │   │   ├── sidebar/             # Navigation sidebar
│   │   │   ├── toolbar/             # Floating toolbar
│   │   │   ├── panels/              # Dialog & panel components
│   │   │   └── ui/                  # shadcn/ui components
│   │   ├── hooks/                   # Custom React hooks
│   │   │   ├── useDiagram.ts       # Diagram state management
│   │   │   └── useJsonImport.ts    # JSON import logic
│   │   ├── stores/                  # Zustand state stores
│   │   │   └── diagramStore.ts     # Global diagram state
│   │   ├── utils/                   # Utility functions
│   │   │   ├── converters/          # Data converters
│   │   │   │   └── jsonToOrgChart.ts # JSON to React Flow converter
│   │   │   └── sampleData.ts       # Sample data loader
│   │   ├── types/                   # TypeScript type definitions
│   │   │   └── diagram.ts          # Diagram types
│   │   ├── pages/                   # Page components
│   │   │   └── Home.tsx            # Main editor page
│   │   ├── App.tsx                  # Root component
│   │   ├── main.tsx                 # Entry point
│   │   └── index.css                # Global styles & theme
│   └── index.html                   # HTML template
├── server/                          # Backend (placeholder for static)
├── shared/                          # Shared types & constants
├── package.json                     # Dependencies & scripts
└── tsconfig.json                    # TypeScript configuration
```

### JSON Format Specification

#### Org Chart Structure

```json
{
  "struktur_organisasi_lengkap": {
    "instansi": "Nama Instansi",
    "direktorat": "Nama Direktorat",
    "unit_kerja": [
      {
        "id": "UNIT_1",
        "nama_unit": "Nama Unit Kerja",
        "pimpinan": {
          "nama": "Nama Pimpinan",
          "jabatan": "Jabatan",
          "pangkat": "Pangkat/Golongan",
          "nip": "NIP",
          "jabatan_detail": "Detail Jabatan"
        },
        "sub_unit": [
          {
            "nama_bagian": "Nama Bagian",
            "kepala_bagian": {
              "nama": "Nama Kepala",
              "jabatan": "Jabatan",
              "nip": "NIP"
            },
            "tim_kerja": [
              {
                "nama_tim": "Nama Tim",
                "ketua": {
                  "nama": "Nama Ketua",
                  "nip": "NIP"
                },
                "anggota": [
                  {
                    "nama": "Nama Anggota",
                    "jabatan": "Jabatan",
                    "nip": "NIP",
                    "pangkat": "Pangkat"
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
}
```

### API Reference

#### JSON Import Hook

```typescript
const { importJson, isLoading, error } = useJsonImport();

// Import JSON data
await importJson(jsonData, 'orgchart');
```

#### Sample Data Loader

```typescript
import { loadSampleData, getSampleDataById } from '@/utils/sampleData';

// Load sample data by filename
const data = await loadSampleData('tim_kerja_peipd.json');

// Get sample metadata
const sample = getSampleDataById('tim-kerja-peipd');
```

#### Diagram Store

```typescript
import { useDiagramStore } from '@/stores/diagramStore';

const store = useDiagramStore();

// Access state
store.diagramType;      // Current diagram type
store.diagramName;      // Diagram name
store.nodes;            // Array of nodes
store.edges;            // Array of edges
store.selectedNodeId;   // Currently selected node

// Update state
store.setDiagramType('orgchart');
store.setDiagramName('My Diagram');
store.addNode(node);
store.deleteNode(nodeId);
store.undo();
store.redo();
```

## 🎨 Design System

### Color Palette (Enterprise Sophistication)

| Color | Usage | Value |
|-------|-------|-------|
| **Primary** | Main actions, highlights | Indigo-700 |
| **Secondary** | Alternative actions | Slate-200 |
| **Accent** | Emphasis, focus states | Emerald-600 |
| **Destructive** | Delete, error states | Red-600 |
| **Background** | Page background | White/Dark Slate |
| **Foreground** | Text, primary content | Dark Slate/White |

### Typography

- **Display Font** — Inter Bold (headings, titles)
- **Body Font** — Inter Regular (content, descriptions)
- **Monospace Font** — Fira Code (code, technical content)

### Components

Semua komponen menggunakan **shadcn/ui** dengan customization untuk Enterprise Sophistication design:

- Buttons dengan hover states dan transitions
- Dialogs dengan glassmorphism effect
- Cards dengan soft shadows dan borders
- Forms dengan proper validation dan error states

## 🔧 Development

### Available Scripts

```bash
# Development
pnpm dev              # Start dev server with HMR
pnpm check           # TypeScript type checking
pnpm format          # Format code with Prettier

# Production
pnpm build           # Build for production
pnpm preview         # Preview production build
pnpm start           # Start production server
```

### Code Style

- **Language** — TypeScript (strict mode)
- **Framework** — React 19 with Hooks
- **State Management** — Zustand
- **Styling** — Tailwind CSS 4 with custom utilities
- **UI Components** — shadcn/ui
- **Linting** — ESLint (via TypeScript)
- **Formatting** — Prettier

### Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | 19.2.1 | UI framework |
| `react-flow-renderer` | 12.10.2 | Diagram canvas |
| `zustand` | Latest | State management |
| `tailwindcss` | 4.1.14 | Styling |
| `shadcn/ui` | Latest | UI components |
| `lucide-react` | 0.453.0 | Icons |
| `zod` | 4.1.12 | Data validation |

## 📚 Usage Examples

### Import Org Chart dari JSON

```typescript
import { useJsonImport } from '@/hooks/useJsonImport';

function MyComponent() {
  const { importJson } = useJsonImport();

  const handleImport = async () => {
    const jsonData = {
      struktur_organisasi_lengkap: {
        instansi: "My Organization",
        unit_kerja: [/* ... */]
      }
    };
    
    await importJson(jsonData, 'orgchart');
  };

  return <button onClick={handleImport}>Import</button>;
}
```

### Load Sample Data

```typescript
import SampleDataDialog from '@/components/panels/SampleDataDialog';

function Editor() {
  const [open, setOpen] = useState(false);

  const handleLoad = async (data) => {
    // Process loaded data
    await importJson(data, 'orgchart');
  };

  return (
    <>
      <button onClick={() => setOpen(true)}>Load Sample</button>
      <SampleDataDialog
        open={open}
        onOpenChange={setOpen}
        onLoad={handleLoad}
      />
    </>
  );
}
```

### Create Custom Node

```typescript
import { Handle, Position } from 'reactflow';

export function CustomNode({ data }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-lg border border-slate-200">
      <Handle type="target" position={Position.Top} />
      <div className="font-semibold">{data.label}</div>
      <div className="text-sm text-gray-600">{data.jabatan}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
```

## 🚧 Roadmap

### Phase 1 (Current)
- ✅ Basic diagram editor dengan React Flow
- ✅ JSON import dengan flexible parser
- ✅ Sample data loader
- ✅ Enterprise Sophistication design

### Phase 2 (Coming Soon)
- 🔄 Hierarchical auto-layout (Dagre/ELK)
- 🔄 Custom node renderer dengan rich data
- 🔄 Properties panel untuk editing
- 🔄 Export ke PDF/DOCX

### Phase 3 (Future)
- 📋 Real-time collaboration (WebSocket)
- 📋 Advanced BPMN support
- 📋 Template library
- 📋 Version history & branching
- 📋 Team workspaces

## 🤝 Contributing

Kami menerima kontribusi dari komunitas! Silakan baca [CONTRIBUTING.md](./CONTRIBUTING.md) untuk panduan lengkap.

### Cara Berkontribusi

1. Fork repository ini
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

## 📝 License

Project ini dilisensikan di bawah MIT License — lihat file [LICENSE](./LICENSE) untuk detail.

## 👨‍💻 Author

**Asep Safrudin**
- GitHub: [@asepsafrudin](https://github.com/asepsafrudin)
- Email: asep.safrudin@example.com

## 🙏 Acknowledgments

- [React Flow](https://reactflow.dev) — Diagram canvas library
- [shadcn/ui](https://ui.shadcn.com) — UI component library
- [Tailwind CSS](https://tailwindcss.com) — Utility-first CSS framework
- [Zustand](https://github.com/pmndrs/zustand) — State management

## 📞 Support

Untuk pertanyaan atau issues, silakan buka [GitHub Issues](https://github.com/asepsafrudin/Diagram-maker/issues).

---

**Made with ❤️ by Asep Safrudin**

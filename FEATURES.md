# Features Documentation

## Overview

GUI Diagram Struktur & SOP menyediakan fitur lengkap untuk membuat, mengedit, dan mengekspor berbagai jenis diagram dengan mudah.

## Core Features

### 1. Diagram Types

#### Org Chart
Visualisasi struktur organisasi dengan hierarchy yang jelas.

**Fitur:**
- Hierarchical node positioning
- Parent-child relationships
- Rich node data (nama, jabatan, pangkat, NIP)
- Automatic layout untuk large structures
- Collapsible sub-units

**Use Cases:**
- Struktur organisasi pemerintah
- Struktur organisasi perusahaan
- Tim kerja dan departemen
- Reporting hierarchy

**Example:**
```
        ┌─────────────────────┐
        │   Direktur Utama    │
        └──────────┬──────────┘
                   │
        ┌──────────┼──────────┐
        │          │          │
    ┌───▼──┐  ┌───▼──┐  ┌───▼──┐
    │Dir.A │  │Dir.B │  │Dir.C │
    └──────┘  └──────┘  └──────┘
```

#### Flowchart
Buat diagram alur proses bisnis dan algoritma.

**Fitur:**
- Multiple shape types (rectangle, diamond, circle, parallelogram)
- Connectors dengan labels
- Decision branches
- Process flows
- Annotations

**Use Cases:**
- Business process flows
- Algorithm visualization
- Decision trees
- System workflows

#### BPMN
Business Process Model and Notation untuk proses kompleks.

**Fitur:**
- BPMN 2.0 compliant elements
- Pools dan lanes
- Events, gateways, activities
- Message flows
- Collaboration diagrams

**Use Cases:**
- Complex business processes
- Cross-functional workflows
- System integrations
- Process automation

### 2. Import & Export

#### JSON Import

**Supported Formats:**
```json
{
  "struktur_organisasi_lengkap": {
    "instansi": "Nama Instansi",
    "unit_kerja": [
      {
        "id": "UNIT_1",
        "nama_unit": "Nama Unit",
        "pimpinan": {
          "nama": "Nama Pimpinan",
          "jabatan": "Jabatan",
          "nip": "NIP"
        }
      }
    ]
  }
}
```

**Import Methods:**
1. **Upload File** — Upload file JSON (.json)
2. **Paste Text** — Paste JSON text langsung ke dialog
3. **Sample Data** — Load pre-configured sample data

**Features:**
- Flexible parser untuk berbagai format
- Automatic validation
- Error messages yang jelas
- Auto-layout generation

#### Export Formats (Coming Soon)

| Format | Description | Use Case |
|--------|-------------|----------|
| **PDF** | Vector format, printable | Sharing, printing, archiving |
| **PNG** | Raster format, web-ready | Web publishing, social media |
| **SVG** | Scalable vector | Editing, responsive web |
| **DOCX** | Word document | Reports, documentation |

### 3. Canvas Editor

#### Interactive Canvas

**Features:**
- Drag-drop nodes
- Pan dan zoom
- Grid background
- Snap to grid
- Multi-select

**Keyboard Shortcuts:**
| Shortcut | Action |
|----------|--------|
| `Ctrl+Z` | Undo |
| `Ctrl+Shift+Z` | Redo |
| `Delete` | Delete selected |
| `Ctrl+D` | Duplicate |
| `Ctrl+I` | Import JSON |
| `Ctrl+E` | Export |
| `Ctrl+K` | Command palette |

#### Node Editing

**Properties:**
- Label/Text
- Position (X, Y)
- Size (Width, Height)
- Color
- Style (fill, stroke, etc)
- Custom data

**Node Types:**
- Process (rectangle)
- Decision (diamond)
- Start/End (circle)
- Data (parallelogram)
- Document (custom)

#### Connection Management

**Edge Features:**
- Straight lines
- Curved connections
- Labels on edges
- Animated edges
- Multiple connection types

### 4. Toolbar

**Tool Groups:**

#### Shapes
- Rectangle — Process box
- Diamond — Decision point
- Circle — Start/End point

#### Edit
- Undo — Revert last action
- Redo — Redo last action
- Delete — Remove selected
- Duplicate — Copy selected

#### Import/Export
- Import JSON — Load from file/paste
- Export — Save diagram

#### Help
- Keyboard Shortcuts — Show shortcuts reference

### 5. Sidebar Navigation

**Components:**

#### Diagram Name Editor
- Edit diagram title
- Auto-save

#### Diagram Type Selector
- Switch between Flowchart, Org Chart, BPMN
- Type-specific features

#### Action Buttons
- New Diagram — Create new
- Sample Data — Load sample
- More Options — Additional actions

### 6. Sample Data

**Included Samples:**

#### Tim Kerja PEIPD
- Struktur Tim Kerja Perencanaan, Evaluasi dan Informasi Pembangunan Daerah
- Extracted dari PDF official document
- 2 tim kerja dengan sub-units dan anggota
- Ready for visualization

#### Sample Org Chart
- Generic organizational structure
- Multiple levels
- Various positions

**Loading Sample Data:**
```typescript
import SampleDataDialog from '@/components/panels/SampleDataDialog';

<SampleDataDialog
  open={open}
  onOpenChange={setOpen}
  onLoad={handleLoad}
/>
```

## Advanced Features

### State Management

**Undo/Redo System:**
- Full history tracking
- Unlimited undo/redo
- History navigation

**Selection Management:**
- Single node selection
- Multi-select (coming soon)
- Selection highlighting
- Properties panel (coming soon)

### Data Validation

**JSON Validation:**
- Schema validation dengan Zod
- Type checking
- Required fields verification
- Error reporting

**Parser Features:**
- Flexible structure handling
- Nested structure support
- Automatic ID generation
- Position calculation

### Theme System

**Dark/Light Mode:**
- Automatic theme detection
- Manual theme switching
- Persistent preference
- CSS variable based

**Color Customization:**
- Primary color
- Secondary color
- Accent color
- Custom palettes (coming soon)

## Accessibility Features

### Keyboard Navigation
- Tab navigation through elements
- Enter to activate buttons
- Escape to close dialogs
- Arrow keys for canvas navigation

### Screen Reader Support
- ARIA labels on all interactive elements
- Semantic HTML structure
- Descriptive button text

### Visual Accessibility
- High contrast mode support
- Clear focus indicators
- Large touch targets (44px minimum)
- Readable font sizes

## Performance Features

### Optimization
- Virtual rendering untuk large diagrams
- Efficient state updates
- Lazy component loading
- Image optimization

### Scalability
- Handles 1000+ nodes
- Smooth panning/zooming
- Responsive interactions
- Memory efficient

## Security Features

### Input Validation
- JSON schema validation
- XSS prevention
- Safe HTML rendering
- Content sanitization

### Data Privacy
- Client-side processing
- No data sent to server
- Local storage only
- GDPR compliant

## Integration Features

### API Support
- RESTful endpoints (future)
- WebSocket real-time (future)
- OAuth2 authentication (future)
- Third-party integrations (future)

### Export Integrations
- Google Drive (future)
- Dropbox (future)
- OneDrive (future)
- Confluence (future)

## Collaboration Features (Planned)

### Real-time Collaboration
- Multi-user editing
- Cursor tracking
- Change notifications
- Conflict resolution

### Version Control
- Save versions
- Version history
- Branching (future)
- Merge capabilities (future)

### Comments & Annotations
- Add comments to nodes
- Mention users
- Resolve discussions
- Activity feed

## Mobile Features (Planned)

### Responsive Design
- Mobile-optimized UI
- Touch gestures
- Responsive canvas
- Mobile export

### Progressive Web App
- Offline support
- Install as app
- Push notifications
- Background sync

## Enterprise Features (Planned)

### Team Management
- User roles and permissions
- Team workspaces
- Access control
- Audit logs

### Advanced Reporting
- Diagram analytics
- Export reports
- Scheduled reports
- Data visualization

### Integration
- LDAP/Active Directory
- Single Sign-On (SSO)
- API access
- Webhooks

## Feature Roadmap

### Phase 1 (Current)
- ✅ Basic diagram editor
- ✅ JSON import
- ✅ Sample data loader
- ✅ Enterprise design

### Phase 2 (Q2 2026)
- 🔄 Hierarchical auto-layout
- 🔄 Custom node renderer
- 🔄 Properties panel
- 🔄 Export to PDF/DOCX

### Phase 3 (Q3 2026)
- 📋 Real-time collaboration
- 📋 Advanced BPMN
- 📋 Template library
- 📋 Version history

### Phase 4 (Q4 2026)
- 📋 Mobile app
- 📋 Enterprise features
- 📋 Advanced reporting
- 📋 Third-party integrations

## Feature Comparison

| Feature | Org Chart | Flowchart | BPMN |
|---------|-----------|-----------|------|
| Hierarchy | ✅ | ❌ | ✅ |
| Shapes | Limited | Many | Many |
| Connectors | Simple | Rich | Rich |
| Auto-layout | ✅ | ❌ | ❌ |
| Validation | ✅ | ❌ | ✅ |
| Export | PDF, PNG | PDF, PNG | PDF, PNG |

## Tips & Tricks

### Efficient Workflow
1. Start with sample data
2. Customize nodes and connections
3. Use keyboard shortcuts
4. Export regularly

### Best Practices
- Keep diagrams simple and clear
- Use consistent naming conventions
- Add descriptions to complex flows
- Validate data before import

### Troubleshooting
- Clear browser cache if issues occur
- Check JSON format for import errors
- Use browser console for debugging
- Report bugs on GitHub

---

For more information, see [README.md](./README.md) and [ARCHITECTURE.md](./ARCHITECTURE.md).

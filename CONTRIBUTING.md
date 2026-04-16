# Contributing to GUI Diagram Struktur & SOP

Terima kasih telah tertarik untuk berkontribusi pada project ini! Panduan ini akan membantu Anda memahami cara berkontribusi dengan efektif.

## Code of Conduct

Kami berkomitmen untuk menyediakan lingkungan yang ramah dan inklusif untuk semua kontributor. Silakan baca [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) sebelum berkontribusi.

## Cara Memulai

### 1. Fork Repository

```bash
# Fork repository di GitHub
# Klik tombol "Fork" di halaman repository
```

### 2. Clone Repository Lokal

```bash
# Clone fork Anda
git clone https://github.com/YOUR_USERNAME/Diagram-maker.git
cd Diagram-maker

# Tambahkan upstream remote
git remote add upstream https://github.com/asepsafrudin/Diagram-maker.git
```

### 3. Setup Development Environment

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Type checking
pnpm check

# Format code
pnpm format
```

## Jenis Kontribusi

### Bug Reports

Jika Anda menemukan bug, silakan buka issue dengan informasi berikut:

1. **Deskripsi Bug** — Jelaskan apa yang terjadi dan apa yang seharusnya terjadi
2. **Steps to Reproduce** — Langkah-langkah untuk mereproduksi bug
3. **Expected Behavior** — Perilaku yang diharapkan
4. **Actual Behavior** — Perilaku aktual
5. **Screenshots** — Screenshot atau video jika relevan
6. **Environment** — Browser, OS, Node version

**Template:**
```markdown
## Bug Report

### Description
[Deskripsi bug]

### Steps to Reproduce
1. [Langkah 1]
2. [Langkah 2]
3. [Langkah 3]

### Expected Behavior
[Perilaku yang diharapkan]

### Actual Behavior
[Perilaku aktual]

### Environment
- Browser: [e.g., Chrome 120]
- OS: [e.g., macOS 14]
- Node: [e.g., 18.17.0]
```

### Feature Requests

Untuk fitur baru, silakan buka issue dengan:

1. **Deskripsi Fitur** — Jelaskan fitur yang ingin ditambahkan
2. **Use Case** — Jelaskan bagaimana fitur ini akan digunakan
3. **Proposed Solution** — Saran implementasi (opsional)
4. **Alternatives** — Alternatif lain yang dipertimbangkan

**Template:**
```markdown
## Feature Request

### Description
[Deskripsi fitur]

### Use Case
[Bagaimana fitur ini akan digunakan]

### Proposed Solution
[Saran implementasi]

### Alternatives
[Alternatif lain]
```

### Documentation Improvements

Dokumentasi sangat penting! Anda bisa membantu dengan:

- Memperbaiki typo atau grammar
- Menambahkan contoh kode
- Memperjelas penjelasan
- Menambahkan troubleshooting guide

## Development Workflow

### 1. Buat Feature Branch

```bash
# Update main branch
git checkout main
git pull upstream main

# Buat feature branch
git checkout -b feature/amazing-feature
```

### 2. Buat Perubahan

```bash
# Edit file sesuai kebutuhan
# Pastikan mengikuti code style guide

# Run type checking
pnpm check

# Format code
pnpm format

# Test changes
pnpm dev
```

### 3. Commit Changes

```bash
# Stage changes
git add .

# Commit dengan pesan yang deskriptif
git commit -m "feat: Add amazing feature

- Deskripsi perubahan 1
- Deskripsi perubahan 2

Closes #123"
```

### Commit Message Format

Kami menggunakan Conventional Commits:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat` — Fitur baru
- `fix` — Bug fix
- `docs` — Dokumentasi
- `style` — Formatting, missing semicolons, etc
- `refactor` — Refactoring kode
- `perf` — Performance improvement
- `test` — Menambahkan tests
- `chore` — Build, dependencies, etc

**Examples:**
```
feat(canvas): Add hierarchical auto-layout

Implement Dagre layout algorithm for automatic node positioning
in organizational charts. Nodes are now positioned hierarchically
based on parent-child relationships.

Closes #456
```

```
fix(import): Handle nested structures in JSON parser

The parser now correctly handles deeply nested organizational
structures with multiple levels of sub-units.

Fixes #789
```

### 4. Push ke Fork

```bash
git push origin feature/amazing-feature
```

### 5. Buat Pull Request

1. Buka GitHub dan navigasi ke fork Anda
2. Klik "Compare & pull request"
3. Isi PR template dengan informasi lengkap
4. Klik "Create pull request"

**PR Template:**
```markdown
## Description
[Deskripsi singkat tentang perubahan]

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Closes #[issue number]

## Testing
[Jelaskan bagaimana Anda menguji perubahan ini]

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
```

## Code Style Guide

### TypeScript

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
}

function getUserById(id: string): User | null {
  // Implementation
}

// ❌ Bad
interface User {
  id: any;
  name: any;
}

function getUserById(id) {
  // Implementation
}
```

### React Components

```typescript
// ✅ Good
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export function MyButton({ onClick, children, variant = 'primary' }: ButtonProps) {
  return (
    <button onClick={onClick} className={`button button-${variant}`}>
      {children}
    </button>
  );
}

// ❌ Bad
export function MyButton(props) {
  return <button onClick={props.onClick}>{props.children}</button>;
}
```

### Naming Conventions

```typescript
// Components: PascalCase
export function MyComponent() {}

// Functions: camelCase
export function myFunction() {}

// Constants: UPPER_SNAKE_CASE
export const MY_CONSTANT = 'value';

// Files: kebab-case
// my-component.tsx
// my-hook.ts
// my-utility.ts

// Private functions: leading underscore
function _privateHelper() {}
```

### Styling

```typescript
// ✅ Good - Using Tailwind utilities
<div className="flex gap-2 p-4 rounded-lg bg-primary text-primary-foreground">
  Content
</div>

// ❌ Bad - Inline styles or custom CSS
<div style={{ display: 'flex', gap: '8px', padding: '16px' }}>
  Content
</div>
```

## Testing Guidelines

### Unit Tests

```typescript
// Example: Testing a utility function
import { jsonToOrgChart } from '@/utils/converters/jsonToOrgChart';

describe('jsonToOrgChart', () => {
  it('should convert simple org structure to nodes and edges', () => {
    const input = {
      struktur_organisasi_lengkap: {
        unit_kerja: [/* ... */]
      }
    };

    const { nodes, edges } = jsonToOrgChart(input);

    expect(nodes.length).toBeGreaterThan(0);
    expect(edges.length).toBeGreaterThan(0);
  });
});
```

### Component Tests

```typescript
// Example: Testing a component
import { render, screen } from '@testing-library/react';
import { MyComponent } from '@/components/MyComponent';

describe('MyComponent', () => {
  it('should render with correct text', () => {
    render(<MyComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

## Documentation Standards

### Code Comments

```typescript
// ✅ Good - Explains why, not what
// Use Zustand for global state instead of Context API
// because it provides better performance with fine-grained updates
const store = useStore();

// ❌ Bad - Obvious from code
// Get the store
const store = useStore();
```

### Function Documentation

```typescript
/**
 * Convert JSON organizational structure to React Flow nodes and edges
 * 
 * @param data - Raw JSON data with struktur_organisasi_lengkap structure
 * @param diagramType - Type of diagram (orgchart, flowchart, bpmn)
 * @returns Object containing nodes and edges arrays
 * 
 * @example
 * const { nodes, edges } = jsonToOrgChart(data, 'orgchart');
 */
export function jsonToOrgChart(
  data: any,
  diagramType: DiagramType
): { nodes: DiagramNode[]; edges: DiagramEdge[] } {
  // Implementation
}
```

## Performance Considerations

### Do's
- ✅ Use `useMemo` untuk expensive calculations
- ✅ Use `useCallback` untuk event handlers
- ✅ Implement virtual scrolling untuk large lists
- ✅ Lazy load components dengan React.lazy
- ✅ Use Zustand for efficient state management

### Don'ts
- ❌ Jangan create objects/arrays di render
- ❌ Jangan pass inline functions sebagai props
- ❌ Jangan use Context API untuk frequently changing state
- ❌ Jangan render large lists tanpa virtualization

## Pull Request Review Process

1. **Automated Checks** — GitHub Actions akan menjalankan linting dan tests
2. **Code Review** — Maintainers akan review kode Anda
3. **Feedback** — Anda akan menerima feedback dan suggestions
4. **Revisions** — Update PR berdasarkan feedback
5. **Approval** — Setelah approved, PR akan di-merge

## Common Issues & Solutions

### Issue: "Cannot find module"
```bash
# Solution: Reinstall dependencies
pnpm install
```

### Issue: "Type errors"
```bash
# Solution: Run type checking
pnpm check

# Fix TypeScript errors
```

### Issue: "Formatting issues"
```bash
# Solution: Format code
pnpm format
```

### Issue: "Tests failing"
```bash
# Solution: Debug and fix tests
pnpm test --watch
```

## Getting Help

- **Issues** — Buka GitHub issue untuk questions atau bugs
- **Discussions** — Gunakan GitHub Discussions untuk general questions
- **Email** — Hubungi maintainer di asep.safrudin@example.com

## Recognition

Kami menghargai semua kontribusi! Contributors akan diakui di:
- README.md
- GitHub Contributors page
- Release notes

## License

Dengan berkontribusi, Anda setuju bahwa kontribusi Anda akan dilisensikan di bawah MIT License yang sama dengan project ini.

---

**Happy Contributing! 🎉**

Jika Anda memiliki pertanyaan atau butuh bantuan, jangan ragu untuk membuka issue atau menghubungi maintainer.

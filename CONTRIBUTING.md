# PDF Flipbook UI Design - Technical Handout for Contributors

Welcome to the **PDF Flipbook UI Design** project! This document provides a comprehensive technical overview for contributors, covering the project structure, technology stack, architecture patterns, and development guidelines.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Architecture Overview](#architecture-overview)
- [Component Breakdown](#component-breakdown)
- [Styling System](#styling-system)
- [Development Setup](#development-setup)
- [Development Guidelines](#development-guidelines)
- [Key Patterns & Conventions](#key-patterns--conventions)
- [Attributions](#attributions)

---

## 🎯 Project Overview

This project is a **PDF Flipbook UI** - an interactive digital book viewer that simulates the page-flipping experience of physical books. It was originally designed in [Figma](https://www.figma.com/design/e0kFTb0PmILXW3QPOo3mBI/PDF-Flipbook-UI-Design) and converted into a fully functional React application.

### Key Features

- 📖 **Dual/Single Page Mode** - Toggle between viewing one or two pages at a time
- 🔍 **Zoom Controls** - Zoom in/out and fit-to-screen functionality
- 📑 **Thumbnail Sidebar** - Quick navigation via page thumbnails
- 🔐 **Access Control** - Login-gated content after page 3
- 📱 **Responsive Design** - Works across different screen sizes
- 🎉 **Visual Effects** - Confetti animation on successful login
- 📊 **SEO Optimized** - Comprehensive meta tags and structured data

---

## 🛠 Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | ^18.3.1 | UI Framework |
| **Vite** | 6.3.5 | Build tool & dev server (with SWC) |
| **TypeScript** | - | Type safety (inferred from `.tsx` files) |
| **Tailwind CSS** | v4.1.3 | Utility-first CSS framework |
| **Radix UI** | Various | Accessible, unstyled UI primitives |
| **shadcn/ui** | - | Pre-built Radix-based UI components |
| **Lucide React** | ^0.487.0 | Icon library |
| **class-variance-authority** | ^0.7.1 | Component variant management |
| **tailwind-merge** | * | Tailwind class deduplication |
| **clsx** | * | Conditional class names |

### Other Notable Libraries

- **Motion** - Animation library
- **Recharts** - Chart components
- **React Hook Form** - Form handling
- **Sonner** - Toast notifications
- **Vaul** - Drawer component
- **Embla Carousel** - Carousel functionality
- **React Day Picker** - Date selection
- **React Resizable Panels** - Resizable layouts
- **next-themes** - Theme management

---

## 📁 Project Structure

```
PDF Flipbook UI Design/
├── index.html              # Entry HTML file
├── package.json            # Dependencies & scripts
├── vite.config.ts          # Vite configuration
├── README.md               # Basic project readme
├── CONTRIBUTING.md         # This file
│
└── src/
    ├── main.tsx            # Application entry point
    ├── App.tsx             # Root component with state management
    ├── index.css           # Tailwind CSS v4 compiled styles
    ├── Attributions.md     # License attributions
    │
    ├── styles/
    │   └── globals.css     # Global custom styles
    │
    └── components/
        ├── bookData.ts            # Book content data
        ├── FlipbookViewer.tsx     # Main viewer container
        ├── PageSpread.tsx         # Page display component
        ├── ThumbnailSidebar.tsx   # Sidebar navigation
        ├── BottomToolbar.tsx      # Toolbar with controls
        ├── ControlPanel.tsx       # Extended controls overlay
        ├── EbookInfoPanel.tsx     # Ebook information panel
        ├── EbookMetadata.tsx      # SEO metadata component
        ├── LoginModal.tsx         # Authentication modal
        ├── ConfettiEffect.tsx     # Celebration animation
        │
        ├── figma/                 # Figma-specific components
        │   └── ...
        │
        └── ui/                    # shadcn/ui component library
            ├── utils.ts           # cn() utility function
            ├── button.tsx
            ├── dialog.tsx
            ├── input.tsx
            ├── card.tsx
            ├── scroll-area.tsx
            ├── tooltip.tsx
            ├── use-mobile.ts      # Mobile detection hook
            └── ... (48 UI components)
```

---

## 🏗 Architecture Overview

### Component Hierarchy

```
App
├── EbookMetadata          (SEO & structured data)
├── FlipbookViewer         (Main container)
│   ├── ThumbnailSidebar   (Page navigation)
│   ├── PageSpread         (Content display)
│   ├── ControlPanel       (Extended options)
│   ├── BottomToolbar      (Navigation controls)
│   └── EbookInfoPanel     (About modal)
├── LoginModal             (Authentication)
└── ConfettiEffect         (Celebration)
```

### State Management

State is managed using React's built-in `useState` hook at the `App` component level and passed down via props. Key state includes:

| State | Type | Description |
|-------|------|-------------|
| `isLoggedIn` | `boolean` | User authentication status |
| `showLoginModal` | `boolean` | Login modal visibility |
| `isOpen` | `boolean` | Flipbook open/closed state |
| `showConfetti` | `boolean` | Confetti effect trigger |
| `currentPage` | `number` | Current page index |
| `zoom` | `number` | Zoom level (50-200%) |
| `isSinglePageMode` | `boolean` | Single vs dual page view |
| `soundEnabled` | `boolean` | Sound effects toggle |
| `showGrid` | `boolean` | Grid overlay toggle |
| `showInfoPanel` | `boolean` | Info panel visibility |

### Data Flow

```
bookData.ts (content) ──┐
                        │
App.tsx (state) ────────┼──> FlipbookViewer ──> PageSpread
                        │         │
        Props: isLoggedIn,        ├──> ThumbnailSidebar
        onClose,                  │
        onLoginRequired           ├──> BottomToolbar
                                  │
                                  └──> ControlPanel
```

---

## 🧩 Component Breakdown

### Core Components

#### `App.tsx`
**Root component** managing global application state including authentication, modal visibility, and confetti effects.

```typescript
// Key handlers:
handleLogin(email, password)      // Authenticate user
handleLoginRequired()             // Show login modal
```

#### `FlipbookViewer.tsx`
**Main container** for the flipbook experience. Manages:
- Page navigation state
- Zoom controls
- View mode (single/dual)
- Sound and grid toggles

```typescript
interface FlipbookViewerProps {
  isLoggedIn: boolean;
  onClose: () => void;
  onLoginRequired: () => void;
}
```

#### `PageSpread.tsx`
**Content display component** rendering either one or two pages based on the view mode.

#### `ThumbnailSidebar.tsx`
**Navigation sidebar** with page previews. Enforces access restrictions on pages beyond page 3 for non-authenticated users.

#### `BottomToolbar.tsx`
**Control bar** at the bottom of the viewer. Includes:
- Page navigation (prev/next)
- Zoom controls (in/out/fit)
- Grid toggle
- Share functionality
- More options menu

#### `LoginModal.tsx`
**Authentication modal** for user login. Currently uses mock authentication.

#### `EbookMetadata.tsx`
**SEO component** that dynamically injects:
- Meta description and keywords
- Open Graph tags
- Twitter Card tags
- JSON-LD structured data

### UI Components (`src/components/ui/`)

Pre-built [shadcn/ui](https://ui.shadcn.com/) components based on Radix UI primitives. All components follow these patterns:

- Use `class-variance-authority` for variants
- Accept `className` prop for customization
- Export with `data-slot` attributes for styling hooks

**Key utility:**
```typescript
// src/components/ui/utils.ts
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## 🎨 Styling System

### Tailwind CSS v4

This project uses **Tailwind CSS v4.1.3** with the new CSS-first configuration. Styles are pre-compiled in `src/index.css`.

#### CSS Layers

```css
@layer properties { /* CSS custom properties fallbacks */ }
@layer theme { /* Design tokens */ }
@layer base { /* Reset & base styles */ }
@layer utilities { /* Utility classes */ }
```

#### Design Tokens (Theme)

Key CSS variables defined in `:root`:

```css
--color-green-600: oklch(.627 .194 149.214);
--color-green-900: oklch(.393 .095 152.535);
--color-slate-900: oklch(.208 .042 265.755);
--spacing: 0.25rem;
--radius-2xl: 1rem;
--text-sm: 0.875rem;
--font-weight-medium: 500;
```

### Color Palette

The primary color scheme uses **green** tones with slate accents:

| Color | Usage |
|-------|-------|
| `green-950` | Primary background |
| `green-900` | Secondary background |
| `green-800` | Button backgrounds |
| `green-600` | Primary accent |
| `slate-900` | Gradient endpoint |
| `white/90` | Header buttons |

### Component Variants (CVA)

Button variants example:
```typescript
const buttonVariants = cva("base-classes", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground",
      destructive: "bg-destructive text-white",
      outline: "border bg-background",
      secondary: "bg-secondary",
      ghost: "hover:bg-accent",
      link: "text-primary underline-offset-4",
    },
    size: {
      default: "h-9 px-4 py-2",
      sm: "h-8 rounded-md px-3",
      lg: "h-10 rounded-md px-6",
      icon: "size-9 rounded-md",
    },
  },
});
```

---

## 🚀 Development Setup

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** or **pnpm**

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd "PDF Flipbook UI Design"

# Install dependencies
npm install

# Start development server
npm run dev
```

The development server runs on **http://localhost:3000** with auto-open enabled.

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `vite` | Start development server |
| `build` | `vite build` | Build for production |

### Build Configuration

Located in `vite.config.ts`:

```typescript
export default defineConfig({
  plugins: [react()],  // Uses @vitejs/plugin-react-swc
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
});
```

---

## 📝 Development Guidelines

### File Naming Conventions

- **Components**: `PascalCase.tsx` (e.g., `FlipbookViewer.tsx`)
- **Utilities**: `camelCase.ts` (e.g., `utils.ts`)
- **Data files**: `camelCase.ts` (e.g., `bookData.ts`)
- **Hooks**: `use-kebab-case.ts` (e.g., `use-mobile.ts`)

### Component Guidelines

1. **Use TypeScript interfaces** for props:
   ```typescript
   interface ComponentProps {
     prop1: string;
     prop2?: number;
   }
   ```

2. **Export named functions** (not default exports for reusable components):
   ```typescript
   export function MyComponent({ ... }: MyComponentProps) { }
   ```

3. **Use the `cn()` utility** for conditional classes:
   ```typescript
   className={cn("base-classes", isActive && "active-classes")}
   ```

4. **Add data-slot attributes** for CSS targeting:
   ```tsx
   <button data-slot="button" ... />
   ```

### Icon Usage

Use [Lucide React](https://lucide.dev/) for icons:

```typescript
import { ChevronLeft, ZoomIn, Share2 } from 'lucide-react';

<ZoomIn className="w-5 h-5" />
```

### Adding New Pages/Content

Modify `src/components/bookData.ts`:

```typescript
export const bookPages: BookPage[] = [
  {
    id: 1,
    title: 'Page Title',
    content: `Page content here...`,
    imageUrl: 'optional-image-url',
    bgColor: 'bg-gradient-to-br from-amber-50 to-orange-100',
  },
  // Add more pages...
];
```

---

## 🔧 Key Patterns & Conventions

### Access Control Pattern

Pages after index 3 are gated behind authentication:

```typescript
const handlePageChange = (page: number): boolean => {
  if (page >= 3 && !isLoggedIn) {
    onLoginRequired();
    return false;
  }
  setCurrentPage(page);
  return true;
};
```

### SEO Implementation

The `EbookMetadata` component handles all SEO concerns:

1. **Document title** - `document.title`
2. **Meta tags** - description, keywords
3. **Open Graph** - og:title, og:description, og:type
4. **Twitter Cards** - twitter:card, twitter:title
5. **JSON-LD** - Schema.org structured data for "Book" type
6. **Hidden content** - Accessible content for screen readers and LLMs

### Responsive Design

Use Tailwind's responsive prefixes:
```css
className="w-full md:w-1/2 lg:w-1/3"
```

Mobile detection hook available:
```typescript
import { useMobile } from './ui/use-mobile';

const isMobile = useMobile();
```

---

## 📜 Attributions

This project uses:

- **[shadcn/ui](https://ui.shadcn.com/)** - Component library under [MIT License](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md)
- **[Unsplash](https://unsplash.com)** - Photos under [Unsplash License](https://unsplash.com/license)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes following the guidelines above
4. Commit with descriptive messages: `git commit -m "feat: add new feature"`
5. Push to your fork: `git push origin feature/my-feature`
6. Open a Pull Request

### Commit Message Format

Use conventional commits:
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

---

## ❓ FAQ

**Q: How do I add a new UI component?**
A: Use the shadcn/ui CLI or copy from the [shadcn/ui repository](https://github.com/shadcn-ui/ui) and place in `src/components/ui/`.

**Q: How do I modify the color scheme?**
A: Update the CSS variables in `src/index.css` under the `:root` selector in the `@layer theme` block.

**Q: How do I change access control?**
A: Modify the page gate logic in `FlipbookViewer.tsx` in the `handlePageChange` function.

**Q: How do I add real authentication?**
A: Replace the mock login in `App.tsx`'s `handleLogin` function with your authentication service (e.g., Supabase, Firebase, Auth0).

---

## 📞 Support

For questions or issues, please open a GitHub issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Node version, browser)

---

*Happy coding! 🎉*

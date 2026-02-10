# PDF Flipbook UI - Developer Documentation

A comprehensive guide to the PDF Flipbook UI architecture, design system, and development patterns.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Design System](#design-system)
5. [Component Architecture](#component-architecture)
6. [State Management](#state-management)
7. [Data Flow](#data-flow)
8. [Responsive Design Strategy](#responsive-design-strategy)
9. [Development Guidelines](#development-guidelines)
10. [Authentication Flow](#authentication-flow)

---

## 🎯 Project Overview

An **interactive PDF flipbook viewer** with ebook details page, featuring a paywall-style login system, WhatsApp sharing, and responsive design optimized for mobile-first experiences.

### Key Features

- 📖 **Dual/Single Page Flipbook** - Magazine-style page turning
- 🎨 **Ebook Details Page** - Hero section, carousel, summary, and metadata
- 🔐 **Paywall Login System** - 3-step authentication flow (value prop → phone → OTP)
- 📱 **Mobile-First Responsive** - Optimized for all screen sizes
- 🌐 **Social Sharing** - WhatsApp integration with Open Graph tags
- 🎨 **Premium Design** - Dark green gradients, 3D effects, glassmorphism
- 📊 **SEO Optimized** - Comprehensive meta tags and structured data

---

## 🛠 Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | ^18.3.1 | UI Framework |
| **Vite** | 6.3.5 | Build tool with SWC for fast dev/build |
| **TypeScript** | - | Type safety (`.tsx` files) |
| **Radix UI** | Various | Accessible UI primitives |
| **Lucide React** | ^0.487.0 | Icon library |
| **Framer Motion** | - | Animations (`motion` package) |
| **class-variance-authority** | ^0.7.1 | Component variants |
| **clsx** + **tailwind-merge** | * | Conditional classnames |

### Additional Libraries

- **Embla Carousel** - Ebook suggestions carousel
- **React Hook Form** - Form validation
- **Sonner** - Toast notifications
- **Vaul** - Bottom sheet/drawer

---

## 📁 Project Structure

```
PDF Flipbook UI Design/
├── index.html                 # Entry point with Open Graph meta tags
├── package.json               # Dependencies & scripts
├── vite.config.ts             # Vite config (outDir: 'build')
├── vercel.json                # Vercel deployment config
│
└── src/
    ├── main.tsx               # React entry point
    ├── App.tsx                # Root component with global state
    ├── index.css              # Compiled styles (Tailwind-like)
    │
    ├── hooks/
    │   └── useResponsive.ts   # Custom responsive breakpoint hook
    │
    └── components/
        ├── bookData.ts             # Static ebook content data
        │
        ├── EbookDetailsView.tsx    # Ebook landing page component
        ├── FlipbookViewer.tsx      # Main flipbook container
        ├── PageSpread.tsx          # Page rendering logic
        ├── ThumbnailSidebar.tsx    # Thumbnail navigation
        ├── BottomToolbar.tsx       # Flipbook controls
        ├── ControlPanel.tsx        # Extended options overlay
        ├── LoginModal.tsx          # 3-step authentication UI
        ├── ConfettiEffect.tsx      # Success celebration
        ├── EbookInfoPanel.tsx      # Info popover
        │
        └── ui/                     # Reusable UI components
            ├── utils.ts            # cn() utility
            ├── button.tsx
            ├── dialog.tsx
            ├── input.tsx
            └── ... (48 components)
```

---

## 🎨 Design System

### Color Palette

The app uses a **dark green health/wellness theme** with premium accents:

| Token | Hex | Usage |
|-------|-----|-------|
| **Primary Dark Green** | `#0a1f0f` | Main background gradients |
| **Deep Green** | `#051208` | Gradient midpoint |
| **Forest Green** | `#1e7145` | Primary CTA buttons (Preview, Continue Reading) |
| **WhatsApp Green** | `#25D366` | Share button |
| **Golden Accent** | `#d4a04a` | Premium buttons (Login, etc.) |
| **Text Primary** | `white` | Headings and body text |
| **Text Secondary** | `rgba(255,255,255,0.7)` | Subtitles and less prominent text |
| **Text Subtle** | `rgba(255,255,255,0.5)` | Ebook titles below previews |

### Typography

| Element | Font Weight | Size (Mobile / Desktop) |
|---------|-------------|-------------------------|
| **Page Title (H1)** | 700 | 24px / 28px |
| **Section Headings (H2)** | 700 | 20px / 24px |
| **Ebook Title (Hero)** | 500 | 16px / 18px |
| **Body Text** | 400-500 | 14px / 15px |
| **Buttons** | 600-700 | 15px / 16px |
| **Subtle Labels** | 400 | 13px / 14px |

### Spacing Scale

Uses a consistent spacing system:
- **Micro**: 8px, 12px (gaps, padding)
- **Small**: 16px, 20px, 24px (section spacing)
- **Medium**: 32px, 40px (hero padding)
- **Large**: 60px, 80px (page padding)

### Border Radius

- **Buttons**: 8px-12px (modern, approachable)
- **Cards**: 12px-16px
- **Images**: 8px (ebook covers)

### Shadows

Layered shadows for depth:
```css
/* 3D Ebook Cover Effect */
box-shadow: 
  0 25px 60px rgba(0, 0, 0, 0.7),       /* Deep shadow */
  0 10px 30px rgba(16, 185, 129, 0.15), /* Green glow mid */
  0 5px 15px rgba(16, 185, 129, 0.1),   /* Green glow inner */
  0 0 0 1px rgba(255,255,255,0.1);      /* Subtle border */

/* Premium Button Shadow */
box-shadow: 0 4px 12px rgba(30, 113, 69, 0.3);
```

### Effects

1. **3D Transform** - Ebook cover lift
   ```css
   transform: perspective(1000px) translateY(-8px) rotateX(2deg);
   ```

2. **Glassmorphism** - Navbar/modals
   ```css
   background: rgba(10, 31, 15, 0.95);
   backdrop-filter: blur(12px);
   ```

3. **Gradient Backgrounds**
   ```css
   background: linear-gradient(to bottom, #0a1f0f, #051208, #020a05);
   ```

---

## 🏗 Component Architecture

### Component Hierarchy

```
App (Global State)
│
├── EbookDetailsView               # Landing Page (Closed State)
│   ├── Navbar (fixed)
│   │   ├── Back Button
│   │   └── WhatsApp Share Button
│   │
│   ├── Hero Section
│   │   ├── 3D Ebook Cover
│   │   ├── Title (subtle, below cover)
│   │   ├── Subtitle (Publisher · Date)
│   │   └── Preview Button (green CTA)
│   │
│   ├── Discover Other Ebooks
│   │   └── Horizontal Carousel
│   │
│   ├── In This Ebook (Summary)
│   └── About Section (Metadata)
│
└── FlipbookViewer                 # Open Flipbook (Reading State)
    ├── ThumbnailSidebar
    │   ├── Desktop: Always visible
    │   └── Mobile: Overlay drawer
    │
    ├── Top Bar
    │   ├── Menu Button (mobile)
    │   ├── Close Button
    │   ├── WhatsApp Share Icon
    │   └── Download Icon
    │
    ├── Page Spread Area
    │   ├── PageSpread (Single or Dual)
    │   └── Ebook Title (below, subtle)
    │
    ├── BottomToolbar
    │   ├── Page Navigation
    │   ├── Zoom Controls
    │   ├── Grid Toggle
    │   └── More Options
    │
    ├── ControlPanel (Overlay)
    └── LoginModal (Overlay)
        ├── Step 1: Value Proposition
        ├── Step 2: Phone Input
        └── Step 3: OTP Verification
```

### Key Components

#### `App.tsx` - State Container

**Responsibilities:**
- Global state management (authentication, modals)
- Route control (details page <-> flipbook)
- Confetti trigger on successful login

**Key State:**
```typescript
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [showLoginModal, setShowLoginModal] = useState(false);
const [isOpen, setIsOpen] = useState(false);  // Flipbook open state
const [showConfetti, setShowConfetti] = useState(false);
```

#### `EbookDetailsView.tsx` - Landing Page

**Responsibilities:**
- Display ebook information and preview
- Hero section with 3D cover
- Social sharing integration
- Dark green gradient theming

**Props:**
```typescript
interface EbookDetailsViewProps {
  onOpenEbook: () => void;  // Open flipbook viewer
}
```

**Key Features:**
- Responsive hero layout (mobile stacked, desktop centered)
- Horizontal carousel with touch support
- WhatsApp share with pre-filled text

#### `FlipbookViewer.tsx` - Reading Experience

**Responsibilities:**
- Page navigation state
- Zoom controls
- Single/dual page mode
- Access control (pages 0-2 free, 3+ requires login)

**Props:**
```typescript
interface FlipbookViewerProps {
  isLoggedIn: boolean;
  onClose: () => void;
  onLoginRequired: () => void;
  onShowEbookDetails: () => void;
}
```

**State:**
```typescript
const [currentPage, setCurrentPage] = useState(0);
const [zoom, setZoom] = useState(100);
const [isSinglePageMode, setSinglePageMode] = useState(false);
const [showSidebar, setShowSidebar] = useState(false);
```

#### `LoginModal.tsx` - Authentication UI

**Responsibilities:**
- 3-step login flow
- Phone number validation
- OTP input (6 digits)
- Success state with "Continue Reading" CTA

**State Flow:**
```
Step 1 (intro) 
  → User sees value props
  → Clicks "Get Started"
  
Step 2 (phone)
  → User enters 10-digit phone
  → Clicks "Send OTP"
  
Step 3 (otp)
  → User enters 6-digit OTP
  → Mock validation (any 6 digits)
  → Success state appears
  → User clicks "Continue Reading"
```

**Design:**
- **Mobile**: Bottom sheet (slides up)
- **Desktop**: Centered modal
- **Dark theme** with golden CTAs
- **Ebook cover visual** for brand consistency

#### `PageSpread.tsx` - Content Display

**Responsibilities:**
- Render single or dual pages
- Apply zoom level
- Show grid overlay (optional)
- Handle paywall blur for non-authenticated users

**Logic:**
```typescript
// Single page mode or mobile
if (isSinglePageMode || isMobile) {
  return <Page page={currentPage} />;
}

// Dual page mode
return (
  <>
    <Page page={currentPage} />
    <Page page={currentPage + 1} />
  </>
);
```

---

## 🔄 State Management

### Top-Level State (`App.tsx`)

| State Variable | Type | Default | Description |
|----------------|------|---------|-------------|
| `isLoggedIn` | `boolean` | `false` | User authentication status |
| `showLoginModal` | `boolean` | `false` | Login modal visibility |
| `isOpen` | `boolean` | `false` | Flipbook viewer open/closed |
| `showConfetti` | `boolean` | `false` | Celebration effect trigger |

### Flipbook State (`FlipbookViewer.tsx`)

| State Variable | Type | Default | Description |
|----------------|------|---------|-------------|
| `currentPage` | `number` | `0` | Active page index (0-based) |
| `zoom` | `number` | `100` | Zoom level (50-200) |
| `isSinglePageMode` | `boolean` | `false` | Single vs dual page view |
| `soundEnabled` | `boolean` | `false` | Page flip sound toggle |
| `showGrid` | `boolean` | `false` | Grid overlay toggle |
| `showControlPanel` | `boolean` | `false` | Extended controls visibility |
| `showSidebar` | `boolean` | `false` | Thumbnail sidebar (mobile) |

### Login State (`LoginModal.tsx`)

| State Variable | Type | Default | Description |
|----------------|------|---------|-------------|
| `step` | `'intro' \| 'phone' \| 'otp' \| 'success'` | `'intro'` | Current login step |
| `phoneNumber` | `string` | `''` | User's 10-digit phone |
| `otp` | `string` | `''` | 6-digit OTP code |
| `isLoading` | `boolean` | `false` | Loading state during validation |

---

## 📊 Data Flow

### 1. Initial Load

```
User visits page
  ↓
App.tsx renders
  ↓
EbookDetailsView shown (isOpen = false)
  ↓
bookData.ts provides ebook metadata
  ↓
Hero section displays cover + info
```

### 2. Opening Flipbook

```
User clicks "Preview" button
  ↓
onOpenEbook() called in App.tsx
  ↓
setIsOpen(true)
  ↓
FlipbookViewer mounts
  ↓
Pages 0-2 visible (free content)
```

### 3. Login Required

```
User tries to navigate to page 3+
  ↓
handlePageChange() in FlipbookViewer
  ↓
if (page >= 3 && !isLoggedIn)
  ↓
onLoginRequired() → App sets showLoginModal = true
  ↓
LoginModal appears (step: 'intro')
  ↓
User completes 3-step flow
  ↓
onLoginSuccess() → App sets isLoggedIn = true, showConfetti = true
  ↓
User can now access all pages
```

### 4. Sharing Flow

```
User clicks WhatsApp share button
  ↓
handleShare() constructs URL
  ↓
const shareText = `Check out this ebook: ${title}\n\n${url}`;
  ↓
window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`);
  ↓
WhatsApp opens with pre-filled message
```

### Data Sources

**Static Data (`bookData.ts`):**
```typescript
export const bookPages: BookPage[] = [ /* 24 pages */ ];
export const ebookMetadata = { title, description, author, ... };
export const suggestedEbooks = [ /* Carousel items */ ];
```

**Props Flow:**
```
App (source of truth)
  ↓ props
FlipbookViewer
  ↓ props
PageSpread, ThumbnailSidebar, BottomToolbar, etc.
```

---

## 📱 Responsive Design Strategy

### Breakpoint System

Uses a custom `useResponsive` hook:

```typescript
// src/hooks/useResponsive.ts
export const useResponsive = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  return {
    isMobile: windowWidth < 768,
    isTablet: windowWidth >= 768 && windowWidth < 1024,
    isDesktop: windowWidth >= 1024,
  };
};
```

### Responsive Patterns

#### 1. **Mobile-First Layouts**

Start with mobile design, enhance for larger screens:

```typescript
// Mobile (default)
padding: isMobile ? '12px' : '16px'
fontSize: isMobile ? '14px' : '16px'

// Conditional rendering
{!isMobile && <DesktopOnlyFeature />}
{(isMobile || isTablet) && <MobileTabletFeature />}
```

#### 2. **Adaptive Page Modes**

```typescript
// Always single page on mobile
const effectiveMode = isMobile ? true : isSinglePageMode;
```

#### 3. **Sidebar Behavior**

- **Desktop**: Always visible sidebar (fixed position)
- **Mobile/Tablet**: Overlay drawer (opened via menu button)

```typescript
{showMobileSidebar ? (
  <ThumbnailSidebar isOpen={showSidebar} onClose={...} />  // Overlay
) : (
  <ThumbnailSidebar />  // Fixed
)}
```

#### 4. **Navbar Adaptation**

```typescript
// Desktop: Show text + icon
<button>
  <Share2 />
  {!isMobile && <span>Share</span>}
</button>

// Mobile: Icon only
<button>
  <Share2 />
</button>
```

### Touch Optimization

- **Minimum tap targets**: 44px x 44px
- **Swipe gestures**: Carousel supports touch drag (Embla)
- **Bottom sheets**: Login modal as bottom sheet on mobile

---

## 📝 Development Guidelines

### File Naming

- **Components**: `PascalCase.tsx` (`EbookDetailsView.tsx`)
- **Hooks**: `camelCase.ts` (`useResponsive.ts`)
- **Utils**: `camelCase.ts` (`utils.ts`)
- **Data**: `camelCase.ts` (`bookData.ts`)

### Component Structure

```typescript
// 1. Imports
import { useState } from 'react';
import { Share2, Download } from 'lucide-react';

// 2. Types/Interfaces
interface MyComponentProps {
  title: string;
  onAction: () => void;
}

// 3. Component
export function MyComponent({ title, onAction }: MyComponentProps) {
  // 4. Hooks
  const { isMobile } = useResponsive();
  const [state, setState] = useState(false);
  
  // 5. Handlers
  const handleClick = () => {
    setState(true);
    onAction();
  };
  
  // 6. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

### Styling Best Practices

#### 1. **Inline Styles for Dynamic Values**

Use inline styles when values depend on state/props:

```typescript
<div
  style={{
    width: isMobile ? '100%' : '768px',
    padding: `${spacing}px`,
    backgroundColor: isActive ? '#1e7145' : 'transparent',
  }}
>
```

#### 2. **Consistent Units**

- Use `px` for precise sizing
- Use `%` for responsive widths
- Use `rem` for accessible font sizing (if needed)

#### 3. **Z-Index Hierarchy**

```
Modals/Overlays: 100+
Fixed Navbar: 50+
Dropdowns: 40+
Default: 1-10
```

### Animation Guidelines

Use **Framer Motion** for smooth interactions:

```typescript
import { motion } from 'motion';

<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.97 }}
  transition={{ duration: 0.2 }}
>
  Click Me
</motion.button>
```

### Icon Usage

**Lucide React** for consistent iconography:

```typescript
import { ChevronLeft, ZoomIn, Share2 } from 'lucide-react';

<ZoomIn style={{ width: 20, height: 20, color: '#fff' }} />
```

**Sizing:**
- **Small**: 16px
- **Default**: 20px
- **Large**: 24px

---

## 🔐 Authentication Flow

### Current Implementation (Mock)

```typescript
// App.tsx
const handleLogin = (phone: string, otp: string) => {
  // Mock validation (accepts any 6-digit OTP)
  if (otp.length === 6) {
    setIsLoggedIn(true);
    setShowLoginModal(false);
    setShowConfetti(true);
    
    setTimeout(() => setShowConfetti(false), 5000);
  }
};
```

### Login Modal Steps

#### Step 1: Value Proposition

- Displays ebook cover
- Lists 3 key benefits
- "Get Started" button

#### Step 2: Phone Number Input

- Country code dropdown (+91)
- 10-digit phone input
- "Send OTP" button (disabled until 10 digits entered)

#### Step 3: OTP Verification

- 6-digit OTP input boxes
- Mock validation (any 6 digits)
- "Verify OTP" button

#### Step 4: Success

- Checkmark icon
- Success message
- "Continue Reading" CTA (green button)

### Future: Real Authentication

Replace mock with actual backend:

```typescript
const handleLogin = async (phone: string, otp: string) => {
  try {
    const response = await fetch('/api/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone, otp }),
    });
    
    if (response.ok) {
      const { token } = await response.json();
      localStorage.setItem('authToken', token);
      setIsLoggedIn(true);
    }
  } catch (error) {
    // Handle error
  }
};
```

---

## 🚀 Development Workflow

### Setup

```bash
# Install dependencies
npm install

# Start dev server (port 3000)
npm run dev

# Build for production
npm run build
```

### Adding New Features

#### 1. **Add a new page to flipbook**

Edit `src/components/bookData.ts`:

```typescript
export const bookPages: BookPage[] = [
  {
    id: 25,
    title: 'New Page Title',
    content: `Page content here...`,
    bgColor: 'bg-gradient-to-br from-green-50 to-teal-100',
  },
  // ...
];
```

#### 2. **Add a new section to details page**

Edit `src/components/EbookDetailsView.tsx`:

```typescript
{/* New Section */}
<div style={{ padding: '32px 16px' }}>
  <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'white' }}>
    New Section Title
  </h2>
  {/* Section content */}
</div>
```

#### 3. **Customize colors**

Update color variables throughout components:

```typescript
backgroundColor: '#1e7145',  // Primary green
color: 'rgba(255, 255, 255, 0.7)',  // Text secondary
```

---

## 🎨 Design Tokens Reference

### Colors

```typescript
const colors = {
  // Backgrounds
  bgPrimaryDark: '#0a1f0f',
  bgSecondaryDark: '#051208',
  bgDeepDark: '#020a05',
  
  // Buttons
  primaryGreen: '#1e7145',
  whatsappGreen: '#25D366',
  goldenAccent: '#d4a04a',
  
  // Text
  textPrimary: 'white',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  textSubtle: 'rgba(255, 255, 255, 0.5)',
};
```

### Spacing

```typescript
const spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
```

### Typography

```typescript
const typography = {
  h1: { fontSize: 28, fontWeight: 700 },
  h2: { fontSize: 24, fontWeight: 700 },
  h3: { fontSize: 20, fontWeight: 600 },
  body: { fontSize: 15, fontWeight: 400 },
  button: { fontSize: 16, fontWeight: 700 },
};
```

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/my-feature`
3. **Follow** the guidelines above
4. **Commit** with clear messages: `git commit -m "feat: add new carousel"`
5. **Push** to your fork: `git push origin feature/my-feature`
6. **Open** a Pull Request

### Commit Conventions

- `feat:` New features
- `fix:` Bug fixes
- `style:` UI/styling updates
- `refactor:` Code restructuring
- `docs:` Documentation changes
- `chore:` Build/config changes

---

## 📞 Support

For questions or issues:
- Open a GitHub issue
- Provide clear reproduction steps
- Include screenshots if UI-related

---

**Happy Coding! 🚀**

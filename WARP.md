# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Core Development
```bash
# Start development server (runs on localhost:8080)
npm run dev

# Build for production
npm run build

# Build for development (with dev optimizations)
npm run build:dev

# Preview production build locally
npm run preview

# Run linting
npm run lint
```

### Package Management
```bash
# Install dependencies
npm install

# Add a new dependency
npm install <package-name>

# Add a dev dependency
npm install -D <package-name>
```

## Project Architecture

### Technology Stack
- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite with SWC for fast compilation
- **Styling**: TailwindCSS with custom design system
- **UI Components**: shadcn/ui components built on Radix UI primitives
- **Routing**: React Router Dom v6
- **State Management**: TanStack Query for server state
- **Development Platform**: Integrated with Lovable for AI-assisted development

### Project Structure
```
src/
├── components/
│   └── ui/           # shadcn/ui components with custom variants
├── pages/            # Route components (Index.tsx, NotFound.tsx)
├── lib/              # Utility functions (utils.ts with cn helper)
├── hooks/            # Custom React hooks (use-mobile, use-toast)
├── assets/           # Static assets (images, etc.)
├── App.tsx           # Root application component with providers
├── main.tsx          # React app entry point
└── index.css         # Global styles with design system tokens
```

### Design System Architecture
The project uses a sophisticated design system defined in `src/index.css` with:

- **Color System**: HSL-based with semantic naming (primary, secondary, accent)
- **Extended Palette**: Light variants, glow effects, and contextual colors
- **Custom Gradients**: Pre-defined gradient combinations for consistent branding
- **Shadow System**: Tiered shadows from subtle to glow effects
- **Typography**: Poppins (headings) and Inter (body) with font-feature-settings
- **Animation System**: Custom keyframes for floating, fading, scaling, and shimmer effects
- **Spacing System**: CSS custom properties for consistent spacing (xs through 5xl)

### Component Architecture
- **UI Components**: Located in `@/components/ui/` following shadcn/ui patterns
- **Custom Variants**: Extended button variants (hero, premium, glass, outline-primary)
- **Utility Integration**: Uses `cn()` utility for conditional classes with twMerge
- **Icon System**: Lucide React for consistent iconography
- **Form Handling**: React Hook Form with Zod validation ready

### Configuration Details
- **Path Aliases**: `@/*` resolves to `./src/*` for clean imports
- **TypeScript**: Configured with relaxed settings for rapid development
- **Vite**: Custom server config (host: "::", port: 8080)
- **TailwindCSS**: Extended theme with custom animations and design tokens

## Development Guidelines

### Styling Approach
- Use the established design system tokens defined in `index.css`
- Leverage custom gradients (`gradient-primary`, `gradient-hero`, etc.)
- Apply consistent shadow system (`shadow-soft`, `shadow-glow`, etc.)
- Use semantic color names rather than arbitrary values
- Employ custom animations for enhanced UX (`animate-fade-in-up`, `animate-shimmer`)

### Component Development
- Follow shadcn/ui patterns for new UI components
- Use the `cn()` utility for conditional styling
- Implement proper TypeScript interfaces for component props
- Leverage Radix UI primitives for accessibility compliance

### Code Organization
- Place reusable UI components in `@/components/ui/`
- Keep page components in `@/pages/`
- Store utility functions in `@/lib/`
- Custom hooks belong in `@/hooks/`

### AlgoAir-Specific Context
This is a landing page for AlgoAir, a decentralized air quality monitoring platform that uses:
- Algorand blockchain for data integrity
- Community-powered sensor networks
- Token incentives for participation
- Real-time environmental data collection

The design emphasizes environmental themes with green/teal color schemes, emphasizes trust and transparency, and includes sections for problem/solution narrative, community engagement, and developer API access.

### Lovable Integration
This project is integrated with Lovable platform for AI-assisted development. Changes made via Lovable are automatically committed to the repository, and local changes push back to Lovable.

### Performance Considerations
- Uses Vite with SWC for fast compilation
- Implements proper code splitting through React Router
- Utilizes TanStack Query for efficient data fetching
- Custom animations are GPU-accelerated where possible
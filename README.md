# AlgoAir 🌱

> Decentralized Air Quality Monitoring Platform

AlgoAir is a revolutionary decentralized platform that leverages the Algorand blockchain to create a transparent, community-powered air quality monitoring network. By combining IoT sensors, blockchain technology, and token incentives, AlgoAir empowers communities to take control of their environmental data.

## 🚀 Features

- **Decentralized Monitoring**: Community-powered sensor networks for real-time air quality data
- **Blockchain Integrity**: Algorand blockchain ensures data transparency and immutability
- **Token Incentives**: Reward participants for contributing to the network
- **Real-time Dashboard**: Live environmental data visualization
- **Developer API**: Easy integration for third-party applications
- **Community Governance**: Decentralized decision making for network improvements

## 🛠 Technology Stack

### Frontend
- **React 18** with TypeScript for type-safe development
- **Vite** with SWC for lightning-fast builds
- **TailwindCSS** with custom design system
- **shadcn/ui** components built on Radix UI primitives
- **React Router Dom v6** for client-side routing
- **TanStack Query** for efficient server state management

### Blockchain
- **Algorand** blockchain for data integrity and smart contracts
- **Token Economics** for incentivizing network participation

### Design System
- Custom HSL-based color system with semantic naming
- Extended palette with light variants and glow effects
- Pre-defined gradient combinations for consistent branding
- Tiered shadow system from subtle to glow effects
- Typography using Poppins (headings) and Inter (body)
- Custom keyframes for floating, fading, scaling, and shimmer animations

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js 18+ and npm (or install with [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/brolab-io/algoair.git

# Navigate to the project directory
cd algoair

# Install dependencies
npm install

# Start development server (runs on localhost:8080)
npm run dev
```

## 📋 Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev    # Build for development with optimizations
npm run preview      # Preview production build locally
npm run lint         # Run ESLint

# Package Management
npm install <package>      # Add dependency
npm install -D <package>   # Add dev dependency
```

## 📁 Project Structure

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

## 🎨 Design System

AlgoAir features a sophisticated design system with:

- **Environmental Theme**: Green/teal color schemes emphasizing nature
- **Custom Gradients**: `gradient-primary`, `gradient-hero`, `gradient-accent`
- **Shadow System**: `shadow-soft`, `shadow-glow`, `shadow-xl`
- **Animations**: `animate-fade-in-up`, `animate-shimmer`, `animate-float`
- **Component Variants**: Extended button styles (hero, premium, glass, outline-primary)

## 🌍 Environmental Impact

AlgoAir addresses critical environmental challenges:

- **Data Transparency**: Immutable air quality records on blockchain
- **Community Empowerment**: Local communities control their environmental data
- **Incentivized Participation**: Token rewards encourage widespread adoption
- **Real-time Monitoring**: Immediate alerts for air quality changes
- **Global Network**: Connecting environmental sensors worldwide

## 🔧 Development Guidelines

### Styling Approach
- Use established design system tokens from `index.css`
- Leverage custom gradients and shadow system
- Apply semantic color names over arbitrary values
- Employ custom animations for enhanced UX

### Component Development
- Follow shadcn/ui patterns for consistency
- Use `cn()` utility for conditional styling
- Implement proper TypeScript interfaces
- Ensure accessibility with Radix UI primitives

## 🚀 Deployment

This project is optimized for modern deployment platforms:

- **Vite Build**: Optimized production builds
- **Static Hosting**: Compatible with Vercel, Netlify, GitHub Pages
- **Environment Variables**: Configured for different deployment stages

## 🤝 Contributing

We welcome contributions to AlgoAir! Please read our contributing guidelines and feel free to submit issues, feature requests, or pull requests.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Links

- **Live Demo**: https://algoair.vercel.app/
- **GitHub**: https://github.com/brolab-io/algoair
- **Documentation**: Coming soon
- **Community**: Join our Discord (Coming soon)

---

**Built with ❤️ for a cleaner, more transparent world**

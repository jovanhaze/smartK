# Smart Klix Agency Website

## Overview

Smart Klix is a digital services agency website built as a modern, responsive React application. The platform showcases the agency's services including web design, website fixes, business automation, and digital brand services. The site is designed to attract small business clients and convert them into customers through a professional, trust-building online presence.

The application is built with a full-stack TypeScript architecture using React for the frontend, Express for the backend, and PostgreSQL (via Drizzle ORM) for data persistence. The design system is based on Tailwind CSS with shadcn/ui components, following a professional agency aesthetic inspired by modern design leaders like Webflow, Linear, and Vercel.

## Recent Changes

**October 26, 2025 - Digital Brand Services Section**
- Created BrandServicesSection component (client/src/components/BrandServicesSection.tsx) with creative studio aesthetic
- Light background gradient (gray-50 to white) contrasting with dark AutomationSection above
- Two-column 40/60 layout: text content left (40%), brand elements visualization right (60%)
- BrandElements sub-component: Floating logo sketches (2 gold "S" symbols), color palette cards (navy/gold/gray circles), typography sample ("Aa"), product mockup (white box with logo)
- SVG orbit paths: 3 curved connection lines with glow filters (feGaussianBlur stdDeviation="3") linking elements
- Orbit trail animation: Continuous glow effect traveling along paths (4s loop, staggered 0s/1.5s/3s delays)
- Ambient light layer: 2 moving radial gradients (gold top-right 15s drift, navy bottom-left 18s drift, opacity 0.15)
- Gold particle drift: 15 floating particles with random positioning and timing (15-25s loops)
- CSS animations: logo-slow-rotate (25s continuous), palette-card-enter (0.2s stagger), char-fade-in (typewriter effect 0.15s apart), product-breathe (0.95→1 scale 4.5s loop), orbit-flow (4s trail), ambient-drift (15s/18s), particle-drift (20s)
- Button hover effects: Gold gradient sweep (::before -100%→100%), glow (box-shadow), subtle lift (translateY -2px)
- Typography: "Your Brand, Engineered to Impress" headline (Poppins Bold), subheadline with SmartKlix mention, gold CTA "See Branding Work"
- IntersectionObserver entrance: Text fade+slide-up (0.3s delay), visuals fade+slide-up (0.5s delay for parallax)
- Mobile performance optimization: All animations disabled on screens < 768px (logo rotation, product breathing, orbit trails, ambient lights, particles, palette stagger, typewriter, entrance transitions)
- Button hover disabled on mobile (no transform, box-shadow, or gradient sweep)
- Accessibility: prefers-reduced-motion support disables all animations
- Responsive: Single column layout on mobile, static brand elements presentation
- Positioned in ServicesPage after AutomationSection, before ProcessSteps

**October 26, 2025 - Business Automation Section**
- Created AutomationSection component (client/src/components/AutomationSection.tsx) with dark tech aesthetic
- Dark gradient background (#0D1B2A → #122A4A → #0D1B2A) with particle effects
- Two-column 40/60 layout: text content left (40%), network hub visualization right (60%)
- NetworkHub sub-component: SVG-based animated network with central gold node + 6 orbiting integration nodes
- Orbiting nodes: CRM (gold), Email (blue), Analytics (blue), Phone (blue), Chatbot (gold), Calendar (blue)
- Nodes arranged in 160px radius circle at 60° intervals with icon labels
- Animated connection lines: SVG paths with pulsing light traveling from hub to each node (3s loop)
- SVG filters for gold/blue glow effects (feGaussianBlur) on central and orbiting nodes
- ParticleBackground: 30 floating particles with 20s upward drift animation + diagonal grid overlay
- CSS animations: node-pulse (5s scale+glow for central hub), node-pulse-slow (6s for orbiting nodes), line-pulse-flow (3s traveling light), particle-float-up (20s drift)
- Hover interactions: orbiting nodes scale(1.08) on hover, gold CTA button with glow + lift
- Typography: White headline (Poppins Bold), light gray subheadline (text-gray-300), WCAG contrast verified
- IntersectionObserver entrance: fade + slide-up with staggered delays (text 0.3s, hub 0.5s)
- Mobile performance optimization: All animations disabled on screens < 768px for static visualization
- Accessibility: prefers-reduced-motion support disables all animations
- Responsive: single column layout on mobile, network hub scales responsively
- Positioned in ServicesPage after WebDevelopmentSection, before BrandServicesSection

**October 26, 2025 - Website Development Section**
- Created WebDevelopmentSection component (client/src/components/WebDevelopmentSection.tsx) with premium Webflow-quality design
- Two-column 40/60 layout: text content left (40%), 3D device mockups right (60%)
- FloatingDeviceMockups sub-component: desktop (400px), tablet (280px), mobile (140px) with z-index layering
- 3D perspective transforms (rotateY, rotateX) with independent floating animations (8s, 7s, 6s loops)
- CodeOverlay background layer with scrolling code snippets (opacity 0.05, 20s loop)
- Multi-layer scroll parallax: background moves at 50% speed, mockups at 100% speed for depth perception
- Light sweep diagonal gradient animation (10s ease-in-out infinite loop)
- IntersectionObserver entrance animations: fade + slide-up with staggered delays (text 0.3s, mockups 0.5s)
- Gold CTA button with hover glow (box-shadow) and lift effect (translateY)
- Performance optimizations: requestAnimationFrame, will-change hints, passive scroll listeners
- Responsive mobile layout: single column, reduced device sizes, adaptive breakpoints
- Accessibility: prefers-reduced-motion support disables all animations and parallax
- Positioned in ServicesPage after ServicesOverview, before AutomationSection

**October 26, 2025 - Services Page Overview Section**
- Created ServicesOverview component (client/src/components/ServicesOverview.tsx) with Webflow-quality two-tier layout
- Top tier: Left-aligned impact headline "Smart Systems That Save Time, Money, and Build Brands That Scale" + subheadline + BlueGradientOrb decoration (right side with floating dots)
- Bottom tier: 4-card responsive grid showcasing core services (4→2x2→stacked layout)
- Service cards: White backgrounds, 20px border radius, soft shadows with gold glow on hover (rgba(244, 180, 0, 0.3))
- Gold Lucide icons (56px centered): Monitor, Zap, Palette, Rocket with pulse + tilt animations
- Scroll-triggered IntersectionObserver entrance with staggered 150ms delays per card
- Card hover effects: scale(1.02), gold shadow glow, icon 5° tilt rotation
- CSS animations added: pulse-slow/slower, float variants, slide-up-fade, icon-pulse/tilt
- Accessibility: prefers-reduced-motion support disables all animations
- Positioned after ServicesHero in ServicesPage.tsx

**October 26, 2025 - Services Page Hero Section**
- Created new ServicesHero component for Services Page (client/src/components/ServicesHero.tsx)
- Webflow-quality two-column hero layout with generous 140px vertical spacing
- Left column: Bold stacked headline "Websites. Automation. Branding." + descriptive subheadline + dual CTAs
- Right column: Geometric icosahedron sphere visualization (12 vertices, gold wireframe, 3 labeled service pillars)
- ServicesSphere sub-component with SVG-based wireframe and Framer Motion animations
- Labeled nodes: "Website Development", "Automation Hub (AI Receptionists, GPT Systems, Integrations)", "Brand Services"
- Buttons: "Explore Our Services" (scroll to #services) + "Get a Free Consultation" (navigate to /contact)
- Light gradient background matching homepage design system
- Responsive: sphere hidden on mobile, text content stacks
- Replaced old PageHeader component in ServicesPage.tsx
- Added id="services" to services section for scroll anchor functionality

**Previous Updates**
- Contact page reorganization: Moved ContactUs component from HomePage to ContactPage
- ContactPage structure: ContactHero → ContactInfoHours (glassmorphic cards) → ContactUs (form + sphere) → FAQ → Footer
- HomePage simplified: Removed ContactUs section, now ends with CTA → Footer
- Both pages use shared FAQAccordion component for consistency

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Client-side routing using Wouter (lightweight alternative to React Router)
- Path aliases configured for clean imports (@/, @shared/, @assets/)

**Component Architecture:**
- Component-based architecture with reusable UI components
- Page-level components (HomePage, ServicesPage, AboutPage, ContactPage)
- Shared layout components (Header, Footer, Hero, CTASection)
- Business-specific components (ServiceCard, TeamCard, FAQAccordion, ContactForm)
- Hero components: Hero (homepage), ServicesHero (services page with geometric sphere), ContactHero (contact page dark hero)
- Overview sections: ServicesOverview (services page two-tier layout with impact headline and 4-card grid)
- Premium sections: WebDevelopmentSection (3D device mockups with multi-layer parallax and floating animations), AutomationSection (dark tech network hub with animated connections), BrandServicesSection (creative studio aesthetic with floating brand elements)
- Visualization components: SmartKlixSphere (ContactUs 3D network), ServicesSphere (ServicesHero icosahedron), BlueGradientOrb (ServicesOverview decoration), FloatingDeviceMockups (WebDevelopmentSection 3D devices), CodeOverlay (WebDevelopmentSection scrolling code background), NetworkHub (AutomationSection animated network with central node and orbiting integrations), ParticleBackground (AutomationSection floating particles and grid), BrandElements (BrandServicesSection floating logo sketches, color palette, typography, product mockup with orbit paths and ambient lighting)
- shadcn/ui component library for UI primitives (buttons, cards, dialogs, forms)
- All components are located in `client/src/components/` with example usage in `client/src/components/examples/`

**Design System:**
- Custom Tailwind configuration with brand-specific color palette
- HSL-based color system for theme flexibility
- CSS variables for dynamic theming (light/dark mode support)
- Typography using Google Fonts: Poppins (headings) and Inter (body)
- Brand colors: Deep Navy (#0D1B2A), Gold Accent (#F4B400), Cool Gray, Light backgrounds
- Consistent spacing scale using Tailwind utilities (4, 8, 12, 16, 20, 24, 32)
- Responsive grid layouts (mobile-first approach)

**State Management:**
- React Query (TanStack Query) for server state management
- Custom hooks for UI state (use-toast, use-mobile)
- Form state managed locally with React hooks
- Query client configured for API requests with proper error handling

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- HTTP server creation using Node's built-in http module
- Middleware for JSON parsing and URL-encoded data
- Custom request/response logging middleware
- Session management ready (connect-pg-simple package included)

**Storage Layer:**
- Dual storage strategy: In-memory (MemStorage) and Database (Drizzle ORM)
- Storage interface pattern for easy switching between implementations
- Generic IStorage interface defining CRUD operations
- Current implementation: MemStorage for development/testing
- Database schema defined in `shared/schema.ts` using Drizzle ORM

**API Design:**
- RESTful API architecture (routes prefixed with /api)
- Routes registered in `server/routes.ts`
- Centralized error handling middleware
- Proper HTTP status codes and JSON responses

**Development Setup:**
- Vite development middleware integrated with Express
- Hot module replacement (HMR) for development
- Runtime error overlay for better debugging
- Replit-specific plugins for development environment
- Build process: Vite for client, esbuild for server

### Database Design

**ORM & Migration System:**
- Drizzle ORM for type-safe database operations
- PostgreSQL as the database (via @neondatabase/serverless)
- Migration files stored in `./migrations` directory
- Schema definitions co-located with TypeScript types
- Drizzle-Zod integration for runtime validation

**Schema Design:**
- Users table with UUID primary keys
- Username/password authentication fields
- Zod schemas for input validation (insertUserSchema)
- Type inference for Select/Insert operations
- Database URL configuration via environment variables

### External Dependencies

**UI Component Libraries:**
- @radix-ui primitives (accordion, dialog, dropdown, navigation, popover, etc.)
- shadcn/ui component system (pre-configured in components.json)
- Lucide React for iconography
- Embla Carousel for carousel functionality

**Development Tools:**
- Drizzle Kit for database migrations and schema management
- Replit-specific plugins (cartographer, dev-banner, runtime-error-modal)
- PostCSS with Tailwind CSS and Autoprefixer

**Form Handling:**
- React Hook Form with @hookform/resolvers
- Zod for schema validation
- Integration with shadcn/ui form components

**Data Fetching:**
- TanStack React Query for async state management
- Custom fetch wrapper (apiRequest) with error handling
- Credentials-included fetch for session management

**Type Safety:**
- Shared types between client and server via @shared path alias
- Drizzle-Zod for database schema validation
- TypeScript strict mode enabled across the project

**Static Assets:**
- HTML templates from previous static site (attached_assets/)
- Brand guidelines documented in design_guidelines.md
- Logo and brand assets referenced in assets/ directory
- Legacy JavaScript (main.js) and CSS (style.css) available for reference
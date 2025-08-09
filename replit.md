# Overview

This is a full-stack personal portfolio application for "ShouldCalPaul" - a professional public speaker, AI advocate, and software developer. The application is built with a modern React frontend and Express.js backend, featuring a sophisticated UI built with shadcn/ui components and Tailwind CSS styling. The portfolio showcases services, accomplishments, skills, technologies, and provides a contact form for potential clients.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development and bundling
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion for smooth transitions and interactions
- **Build Tool**: Vite with custom configuration for development and production

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware with structured error responses
- **Logging**: Custom request/response logging middleware
- **Development**: Hot reload with Vite middleware integration

## Data Storage
- **Database**: PostgreSQL with Neon Database serverless connection
- **ORM**: Drizzle ORM with type-safe query builder
- **Schema**: Comprehensive database schema for profiles, services, accomplishments, skills, technologies, social links, and contact messages
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Fallback**: In-memory storage implementation for development/testing

## Component Architecture
- **Design System**: Consistent component library with variant-based styling
- **Layout**: Section-based layout with navigation, hero, services, accomplishments, skills, and contact sections
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## Development Tools
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared schemas
- **Code Quality**: ESLint and Prettier configuration
- **Build Process**: Separate client and server builds with production optimization
- **Development Experience**: Hot reload, error overlays, and source maps

# External Dependencies

## Database & ORM
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migrations and schema management

## Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **framer-motion**: Animation library for smooth interactions
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation integration
- **wouter**: Lightweight routing library
- **zod**: Runtime type validation and schema definition

## UI & Styling
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional class name utility
- **lucide-react**: Icon library
- **embla-carousel-react**: Carousel/slider component

## Development Tools
- **vite**: Build tool and development server
- **typescript**: Static type checking
- **esbuild**: Fast JavaScript bundler for production
- **postcss**: CSS processing with autoprefixer
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit integration for development

## Backend Dependencies
- **express**: Web application framework
- **connect-pg-simple**: PostgreSQL session store
- **nanoid**: URL-safe unique ID generator
- **date-fns**: Date utility library
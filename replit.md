# Multi-Tenant Invoice & Quote Management System

## Overview

A professional multi-tenant web application for managing invoices, quotes, inventory, and business analytics. Built with React frontend and Express backend, using PostgreSQL with Drizzle ORM for data persistence. The system provides complete tenant isolation, role-based access control, and comprehensive business dashboards for tracking sales, profits, inventory, and transactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Client-side routing using Wouter (lightweight React router)
- TanStack Query (React Query) for server state management with aggressive caching (`staleTime: Infinity`)

**UI Component System**
- shadcn/ui components based on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Dark mode as the primary theme with optional light mode support
- Design system inspired by Linear/productivity tools emphasizing clarity over decoration
- Custom color palette: Deep navy backgrounds (217 33% 17%) with white content cards for high contrast

**State Management Strategy**
- Server state: TanStack Query with custom `queryClient` configuration
- Form state: React Hook Form with Zod schema validation
- Theme state: React Context (ThemeProvider)
- Authentication state: Query-based with `/api/auth/user` endpoint
- No global client state management library (Redux/Zustand) - relies on React Query cache

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- RESTful API design pattern
- Custom middleware for request logging with duration tracking
- Error handling middleware for consistent error responses

**Authentication & Authorization**
- Replit Auth (OpenID Connect) for user authentication
- Session-based authentication using `express-session` with PostgreSQL session store
- Passport.js with OpenID Client strategy
- Multi-tenant isolation enforced at the database query level via `companyId`
- Role-based access control: `admin` and `staff` roles (enum-based)

**API Structure**
- Resource-based endpoints: `/api/companies`, `/api/products`, `/api/customers`, `/api/invoices`, `/api/quotes`, `/api/transactions`
- Authentication check via `isAuthenticated` middleware
- Zod schema validation for all incoming data
- Consistent JSON response format

### Data Storage

**Database: PostgreSQL (Neon Serverless)**
- Drizzle ORM for type-safe database queries
- Schema-first approach with `shared/schema.ts`
- WebSocket connection pooling via `@neondatabase/serverless`

**Schema Design**
- Multi-tenant architecture with `companies` as the tenant root
- User authentication tied to Replit user IDs (sub from OIDC claims)
- Core entities: `users`, `companies`, `products`, `customers`, `invoices`, `quotes`, `transactions`, `invoiceItems`, `quoteItems`
- Session storage table for Replit Auth (`sessions` table with TTL)
- Enums for constrained values: `user_role`, `invoice_status`, `transaction_status`, `payment_method`
- Cascading deletes configured for tenant data isolation

**Data Isolation Strategy**
- All tenant-specific queries filter by `companyId`
- Storage layer enforces tenant boundaries in all CRUD operations
- Users can only access data belonging to their company

### External Dependencies

**Authentication Service**
- Replit Auth (OpenID Connect provider)
- Issuer URL: `https://replit.com/oidc` (configurable via `ISSUER_URL`)
- Required environment variables: `REPL_ID`, `SESSION_SECRET`, `REPLIT_DOMAINS`
- Session TTL: 7 days

**Database Service**
- Neon PostgreSQL (serverless)
- Connection via `DATABASE_URL` environment variable
- WebSocket support for serverless connections
- Session persistence using `connect-pg-simple`

**UI Component Library**
- shadcn/ui (Radix UI primitives)
- Recharts for data visualization (sales trends, analytics)
- Lucide React for icons
- date-fns for date formatting and manipulation

**Development Tools**
- Replit-specific Vite plugins for development (cartographer, dev-banner, runtime-error-modal)
- ESBuild for server bundling in production
- Drizzle Kit for database migrations and schema management

**Key Dependencies**
- Form handling: `react-hook-form` with `@hookform/resolvers` for Zod integration
- Validation: `zod` with `drizzle-zod` for schema generation
- Styling utilities: `clsx`, `tailwind-merge`, `class-variance-authority`
- Session management: `express-session`, `connect-pg-simple`
- Authentication: `passport`, `openid-client`
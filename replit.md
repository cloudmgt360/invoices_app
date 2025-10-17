# Multi-Tenant Invoice Management System

## Overview

A professional multi-tenant web application for managing invoices, inventory, customers, and business analytics. Built with React frontend and Express backend, using PostgreSQL with Drizzle ORM for data persistence. The system provides complete tenant isolation, role-based access control, and comprehensive business dashboards for tracking sales, profits, and inventory.

## Recent Changes (October 17, 2025)

- **Stripe Subscription System**: Implemented full subscription billing for multi-tenant SaaS model
  - Schema: Added subscription fields (stripeCustomerId, stripeSubscriptionId, subscriptionStatus, subscriptionPlan) to companies table
  - Backend: Created `/api/create-subscription` and `/api/stripe-webhook` endpoints with proper signature verification
  - Frontend: Built Subscribe page with Stripe Elements for payment processing, checking for existing subscriptions before creating new ones
  - Settings: Added subscription status display showing plan type and status badges with upgrade button
  - Security: Backend rejects duplicate subscription attempts for companies with active subscriptions
  - Deployment: Created comprehensive VERCEL_DEPLOYMENT.md with all environment variables and setup instructions
- **Migrated to Supabase Authentication**: Replaced Replit Auth with Supabase authentication system
  - Frontend: Created Supabase client, AuthProvider context, and custom Auth page with email/password login
  - Backend: Implemented JWT token verification middleware using Supabase
  - Removed all Replit Auth dependencies (passport, openid-client, sessions)
  - Updated all API endpoints to use Supabase user tokens
  - **Critical Fix**: Updated all mutations in Products, Customers, Invoices, and CreateInvoice pages to use `apiRequest()` helper instead of raw `fetch()` to properly include Supabase JWT authentication tokens
- **Removed Quotes Feature**: Completely removed quote functionality including sidebar navigation, routes, API endpoints, database tables, and storage methods
- **Removed Transactions Feature**: Completely removed transaction tracking including sidebar navigation, routes, API endpoints, database tables, and storage methods
- **Settings Page**: Implemented Settings page showing company information (name, currency) and user profile details
- **Dashboard Updates**: Updated dashboard metrics to show "Total Invoices" count instead of transactions; removed transaction table display
- **Code Quality**: Fixed all unused imports and replaced emoji with Calendar icon from lucide-react
- **Database Schema**: Successfully updated schema with `db:push` after removing quotes and transactions tables

## Application Name

The application is branded as "INVOICE & QUOTES" (displayed in the sidebar).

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
- Design system: Dark navy sidebar (#0F1729), white content cards, Arial fonts
- Custom color palette: Deep navy backgrounds (217 33% 17%) with white content cards for high contrast

**State Management Strategy**
- Server state: TanStack Query with custom `queryClient` configuration
- Form state: React Hook Form with Zod schema validation
- Theme state: React Context (ThemeProvider)
- Authentication state: Query-based with `/api/auth/user` endpoint
- No global client state management library (Redux/Zustand) - relies on React Query cache

**Page Structure**
- Dashboard: Business overview with metrics (Total Sales, Total Invoices, Profit, Items Sold), sales trends chart, payment methods, and low stock alerts
- Products: Inventory management with product listing and creation
- Customers: Customer management
- Invoices: Invoice creation and management
- Settings: Company settings and user profile information

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- RESTful API design pattern
- Custom middleware for request logging with duration tracking
- Error handling middleware for consistent error responses

**Authentication & Authorization**
- Supabase Auth for user authentication (email/password, OAuth providers)
- JWT token-based authentication with Bearer tokens
- Token verification on backend using Supabase client
- Multi-tenant isolation enforced at the database query level via `companyId`
- Role-based access control: `admin` and `staff` roles (enum-based)

**API Structure**
- Resource-based endpoints: `/api/companies`, `/api/products`, `/api/customers`, `/api/invoices`, `/api/dashboard/metrics`, `/api/dashboard/low-stock`, `/api/dashboard/sales-trends`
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
- Core entities: `users`, `companies`, `products`, `customers`, `invoices`, `invoiceItems`
- Session storage table for Replit Auth (`sessions` table with TTL)
- Enums for constrained values: `user_role`, `invoice_status`, `payment_method`
- Cascading deletes configured for tenant data isolation

**Data Isolation Strategy**
- All tenant-specific queries filter by `companyId`
- Storage layer enforces tenant boundaries in all CRUD operations
- Users can only access data belonging to their company

### External Dependencies

**Authentication Service**
- Supabase Auth for authentication and user management
- Required environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- JWT token-based authentication
- Frontend: Supabase client with React Context (AuthProvider)
- Backend: JWT verification middleware

**Database Service**
- Neon PostgreSQL (serverless)
- Connection via `DATABASE_URL` environment variable
- WebSocket support for serverless connections
- Session persistence using `connect-pg-simple`

**Payment Processing**
- Stripe for subscription billing and payment processing
- Required environment variables: `VITE_STRIPE_PUBLIC_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `STRIPE_WEBHOOK_SECRET`
- Subscription-based SaaS model: Companies subscribe monthly to access the platform
- Webhook handling for subscription lifecycle events (updates, deletions, payment success)
- Frontend: Stripe Elements with React integration for payment forms
- Backend: Signature verification for webhook security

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
- Authentication: `@supabase/supabase-js` for both frontend and backend

## Important Implementation Notes

**Invoice Discount/Tax Handling**
- Discount and tax fields in invoices use absolute dollar amounts (not percentages)
- Backend calculates final totals based on these absolute values

**Dashboard Metrics**
- Total Sales: Sum of all invoice totals
- Total Invoices: Count of all invoices
- Profit: Sum of all invoice totals (to be enhanced with cost tracking)
- Items Sold: Count of all invoice items

**Multi-Tenant Data Flow**
1. User authenticates via Replit Auth
2. User's company is determined from database lookup
3. All queries automatically filter by user's `companyId`
4. Storage layer enforces this isolation at the method level

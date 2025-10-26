# Product Catalog Admin

## Overview
A Next.js 14 Product Catalog Admin application with role-based access control (RBAC) built for managing products with different user permissions. This application simulates real-world functionality similar to admin modules in business applications.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Form Management**: React Hook Form
- **Validation**: Zod
- **API**: Next.js API Routes (in-memory data store)

## Features
1. **Authentication & RBAC**
   - Simple login system with three roles:
     - **Admin**: Full access (create, edit, publish, archive products)
     - **Editor**: Can create and edit draft products only
     - **Viewer**: Read-only access
   - JWT-like token simulation for session management

2. **Product Management**
   - Complete CRUD operations
   - Product list with pagination, sorting, and filtering
   - Search by name or SKU
   - Filter by category and status
   - Version tracking (auto-increment on edit)
   - Timestamps (createdAt, updatedAt)

3. **Status Workflow**
   - Draft → Published → Archived
   - Only admins can change product status
   - Archived products cannot be edited

4. **Form Validation**
   - Required field validation
   - Positive price validation
   - Unsaved changes warning

## Data Model
Each product includes:
- id: string (auto-generated)
- name: string (required)
- category: string (required, options: Electronics, Books)
- price: number (required, must be > 0)
- currency: 'INR' | 'USD' (required)
- sku: string (required, unique identifier)
- status: 'draft' | 'published' | 'archived'
- version: number (auto-incremented on edit)
- createdAt: string (ISO timestamp)
- updatedAt: string (ISO timestamp)

## Project Structure
```
/app
  /api
    /auth/login          - Authentication endpoint
    /products            - Product CRUD endpoints
  /login                 - Login page
  /products              - Product list page
    /new                 - Create product page
    /[id]                - Product detail page
      /edit              - Edit product page
  layout.tsx             - Root layout
  page.tsx               - Home page (redirects to login)
  globals.css            - Global styles
/components
  Navbar.tsx             - Navigation bar with user info
  ProductFilters.tsx     - Search and filter controls
  ProductTable.tsx       - Product list table
  ProductForm.tsx        - Create/edit product form
  Pagination.tsx         - Pagination controls
/lib
  types.ts               - TypeScript type definitions
  auth.ts                - Authentication utilities
  validation.ts          - Zod schemas for validation
  api.ts                 - API client functions

## Test Accounts
- Admin: username: `admin`, password: `admin123`
- Editor: username: `editor`, password: `editor123`
- Viewer: username: `viewer`, password: `viewer123`

## Recent Changes
- 2025-01-26: Initial project setup with Next.js 14, TypeScript, and Tailwind CSS
- 2025-01-26: Implemented authentication system with role-based access control
- 2025-01-26: Created product management with CRUD operations
- 2025-01-26: Added pagination, filtering, and search functionality
- 2025-01-26: Implemented status workflow and version tracking
- 2025-01-26: Added unsaved changes warning for forms

## Development
- Run development server: `npm run dev`
- Server runs on port 5000
- All data is stored in-memory (resets on server restart)

## User Preferences
None yet

## Architecture Notes
- Uses Next.js App Router with React Server Components where applicable
- Client-side state management with React hooks
- In-memory data store for simplicity (production would use database)
- Role-based UI rendering to show/hide features based on permissions
- Form validation using Zod schemas with React Hook Form integration

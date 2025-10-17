# Design Guidelines: Multi-Tenant Invoice & Quote Management Application

## Design Approach

**Selected Approach**: Design System + Business Dashboard Reference  
**Justification**: This is a utility-focused, data-intensive business application requiring efficiency, clarity, and professional aesthetics. Drawing inspiration from modern productivity tools (Linear, Notion) and financial dashboards (Stripe, QuickBooks) while following user-provided UI specifications.

**Core Principles**:
- Clarity over decoration - every element serves a functional purpose
- Information hierarchy through strategic use of contrast and spacing
- Consistent, predictable patterns for efficiency
- Professional, trustworthy aesthetic for business users

---

## Color Palette

### Dark Mode (Primary Theme per requirements)
- **Background Primary**: 217 33% 17% (Deep navy blue - main application background)
- **Background Secondary**: 217 33% 12% (Darker navy - sidebar, secondary panels)
- **Surface/Cards**: 0 0% 100% (Pure white cards for content contrast)
- **Surface Elevated**: 217 20% 25% (Slightly lighter navy for hover states)
- **Border Subtle**: 217 20% 30% (Muted borders for card separation)
- **Text Primary**: 0 0% 100% (White text on dark backgrounds)
- **Text Secondary**: 217 15% 70% (Muted white for secondary information)
- **Text On White**: 217 33% 17% (Dark navy text on white cards)

### Accent Colors
- **Primary Action**: 210 100% 50% (Vibrant blue for CTAs, links)
- **Success**: 142 76% 36% (Green for positive metrics, success states)
- **Warning**: 38 92% 50% (Amber for low stock alerts)
- **Danger**: 0 84% 60% (Red for delete actions, critical alerts)
- **Info**: 199 89% 48% (Cyan for informational elements)

---

## Typography

**Font Families**:
- Primary: 'Inter', system-ui, sans-serif (clean, professional, excellent readability)
- Monospace: 'JetBrains Mono', monospace (for SKU, invoice numbers, numerical data)

**Type Scale**:
- Display/Dashboard Headers: text-3xl font-bold (30px)
- Section Titles: text-xl font-semibold (20px)
- Card Headers: text-lg font-semibold (18px)
- Body Text: text-sm font-normal (14px)
- Small/Meta: text-xs font-medium (12px)
- Numeric Data: text-base font-mono (16px monospace)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16  
- Component padding: p-4 to p-6
- Card spacing: p-6
- Section gaps: gap-6 to gap-8
- Page margins: p-8

**Grid Structure**:
- Dashboard metrics: 4-column grid (grid-cols-4) on desktop, 2-col on tablet, 1-col mobile
- Sidebar: Fixed 256px width (w-64)
- Main content: Flex-grow with max-width constraints (max-w-7xl)
- Tables: Full-width within containers

---

## Component Library

### Navigation
- **Sidebar**: Fixed left, dark navy background (217 33% 12%), icon + label navigation items, active state with blue accent bar
- **Top Header**: White background, search bar (w-96), user avatar, notification bell, logout button
- **Breadcrumbs**: Text-sm with chevron separators on secondary pages

### Dashboard Metrics Cards
- **Stat Cards**: White background, rounded-lg, p-6, shadow-sm
- **Structure**: Icon (top-left, colored), Metric value (text-3xl font-bold), Label (text-sm text-muted), Trend indicator (small percentage with arrow)
- **Metrics**: Total Sales, Total Transactions, Profit, Items Sold

### Data Tables
- **Container**: White card background, rounded-lg
- **Header**: bg-gray-50, border-b, text-xs font-semibold uppercase tracking-wide
- **Rows**: border-b hover:bg-gray-50, text-sm
- **Actions**: Icon buttons (edit, delete, view) aligned right
- **Pagination**: Bottom-aligned, showing "1-10 of 100", prev/next buttons

### Forms
- **Invoice/Quote Forms**: 2-column layout, white card container
- **Input Fields**: border-gray-300, rounded-md, focus:ring-blue-500, h-10
- **Labels**: text-sm font-medium mb-2
- **Line Items Table**: Embedded table for products/services with add/remove rows
- **Calculation Summary**: Right-aligned section showing subtotal, tax, discount, total

### Charts
- **Sales & Profit Trends**: Line chart, dual-axis, date range selector (7d, 30d, 90d, 1y)
- **Colors**: Blue for sales, green for profit
- **Container**: White card, p-6, min-height of 320px

### Alerts
- **Low Stock Alert**: Amber warning icon, product name, current stock, bordered-l-4 with warning color
- **Toast Notifications**: Top-right, auto-dismiss, colored border for type (success/error/info)

### Buttons
- **Primary**: bg-blue-600 hover:bg-blue-700, text-white, px-4 py-2, rounded-md
- **Secondary**: border border-gray-300, hover:bg-gray-50, px-4 py-2, rounded-md
- **Danger**: bg-red-600 hover:bg-red-700, text-white
- **Icon Buttons**: p-2, rounded-md, hover:bg-gray-100

### Modals & Overlays
- **Modal Container**: max-w-2xl, bg-white, rounded-lg, shadow-xl
- **Backdrop**: bg-black/50, backdrop-blur-sm
- **Header**: border-b, pb-4, with close button
- **Footer**: border-t, pt-4, action buttons right-aligned

### Search
- **Global Search**: Top header, w-96, bg-white, border-gray-300, with search icon prefix
- **Results Dropdown**: Absolute positioned, white bg, shadow-lg, grouped by type (Customers, Invoices, Products)

---

## Page-Specific Layouts

### Dashboard
- 4-column metrics grid at top
- 2-column layout below: Recent Transactions (left, 8/12) + Low Stock Alerts (right, 4/12)
- Full-width chart section at bottom
- Payment methods as card grid

### Invoice/Quote Pages
- List view: Table with columns (Number, Customer, Date, Amount, Status, Actions)
- Create/Edit: Form layout with customer dropdown, line items table, calculation summary, save draft/finalize buttons
- PDF Preview: Modal with A4 preview, download/print buttons

### Product Management
- Grid view option for products with image thumbnails
- Table view with sortable columns (SKU, Name, Stock, Price, Category)
- Stock badges: Green (in stock), Amber (low stock), Red (out of stock)

### Role-Based UI
- Admin: Full sidebar menu, employee management section
- Staff: Limited menu items, no employee management access
- Conditional rendering of action buttons based on permissions

---

## Responsive Behavior
- Desktop (≥1024px): Full sidebar, 4-column metrics, 2-column content splits
- Tablet (768-1023px): Collapsible sidebar, 2-column metrics, single-column content
- Mobile (<768px): Hidden sidebar (hamburger menu), 1-column everything, sticky header

---

## Animations
Use sparingly for functional feedback only:
- Sidebar collapse/expand: transition-all duration-200
- Hover states: transition-colors duration-150
- Modal entry: fade-in with scale (duration-200)
- No decorative animations

---

## Images
This application does NOT use hero images. Product thumbnails only:
- **Product Images**: Square aspect ratio, 80x80px in tables, 200x200px in detail views
- **User Avatars**: 32x32px (header), 40x40px (profile pages)
- **Placeholder**: Gray background with icon when no image available
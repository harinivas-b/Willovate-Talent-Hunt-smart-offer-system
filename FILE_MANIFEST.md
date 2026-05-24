# Project File Manifest

## Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Quick start guide, installation, basic overview |
| `FEATURE_AUDIT.md` | Complete feature checklist, scoring breakdown |
| `SUBMISSION_GUIDE.md` | How to submit to hackathon, what judges expect |
| `BACKEND_INTEGRATION_GUIDE.md` | Detailed .NET 8 backend setup instructions |
| `WINNING_STRATEGY.md` | Comprehensive strategy guide to win |
| `FILE_MANIFEST.md` | This file - file organization reference |
| `.env.example` | Environment variables template |

## Application Files

### Root Configuration
- `app/layout.tsx` - Root layout with providers (Auth, Theme)
- `app/page.tsx` - Root page, redirects to public offers
- `app/globals.css` - Global styles with Tailwind theme
- `tailwind.config.ts` - Tailwind configuration with custom colors
- `tsconfig.json` - TypeScript configuration
- `next.config.js` - Next.js configuration
- `package.json` - Dependencies and scripts

### Pages - Authentication

#### Admin Login
- `app/login/page.tsx` - Login form with demo credentials

### Pages - Admin Panel

#### Dashboard
- `app/admin/layout.tsx` - Admin layout with sidebar
- `app/admin/dashboard/page.tsx` - Dashboard with metrics (8 cards)

#### Business Profile
- `app/admin/business/page.tsx` - Create/edit business profile

#### Offers Management
- `app/admin/offers/page.tsx` - List offers with filters
- `app/admin/offers/create/page.tsx` - Create new offer form

#### Slots Management
- `app/admin/slots/page.tsx` - Create/manage offer slots

#### Bookings Management
- `app/admin/bookings/page.tsx` - List and manage bookings with CSV export

### Pages - Public

#### Public Layout
- `app/(public)/layout.tsx` - Public layout with navbar & footer

#### Offer Browsing
- `app/(public)/page.tsx` - Public offer listing with filters
- `app/(public)/offers/[id]/page.tsx` - Offer detail page
- `app/(public)/offers/[id]/book/page.tsx` - Booking form page

#### Booking Confirmation
- `app/(public)/bookings/confirmation/[id]/page.tsx` - Confirmation page

## Components

### Admin Components
- `components/admin/sidebar.tsx` - Admin panel sidebar navigation
- `components/admin/topbar.tsx` - Top bar with greeting and logout
- `components/admin/dashboard-stats.tsx` - 8 metrics cards
- `components/admin/recent-bookings-table.tsx` - Recent bookings table
- `components/admin/offer-card.tsx` - Offer card with edit/delete/QR
- `components/admin/offer-form.tsx` - Comprehensive offer creation form
- `components/admin/notification-log.tsx` - Mock notification history
- `components/admin/waitlist-management.tsx` - Waitlist queue management (Bonus)

### Public Components
- `components/public/navbar.tsx` - Public site navbar with theme toggle
- `components/public/footer.tsx` - Public site footer
- `components/public/offer-card.tsx` - Offer card for listing page

### Shared Components
- `components/shared/qr-code-modal.tsx` - QR code display modal (Bonus)
- `components/shared/countdown-timer.tsx` - Countdown timer component (Bonus)
- `components/shared/reviews-section.tsx` - Customer reviews display

### UI Components (shadcn/ui)
- `components/ui/button.tsx` - Button component
- `components/ui/card.tsx` - Card component
- `components/ui/badge.tsx` - Badge component
- `components/ui/input.tsx` - Input component
- `components/ui/select.tsx` - Select/dropdown component
- (plus other standard UI components)

## Library Files

### API & Types
- `lib/api-client.ts` - Complete API client with mock data
  - login, getOffers, createOffer, editOffer, deleteOffer
  - getSlots, createSlot, updateSlot, deleteSlot
  - getBookings, createBooking, updateBooking
  - getActiveOffers, getDashboardSummary
  - getNotificationLog, sendNotification

- `lib/types.ts` - TypeScript interfaces
  - User, Business, Offer, OfferSlot, Booking
  - Booking status enums, Offer status enums, etc.

- `lib/auth-context.tsx` - Authentication context provider
  - useAuth hook for client components
  - Session management
  - Logout functionality

### Utilities
- `lib/utils.ts` - Common utility functions
  - cn() for classname merging
  - Date formatting
  - Price calculations
  - Validation helpers

## Dependencies

### Core
- `next` - React framework
- `react` - UI library
- `react-dom` - DOM rendering
- `typescript` - Type safety

### Styling & UI
- `tailwindcss` - Utility CSS framework
- `@tailwindcss/postcss` - PostCSS plugin
- `lucide-react` - Icon library
- `next-themes` - Dark mode support

### Features
- `qrcode.react` - QR code generation
- `papaparse` - CSV parsing and generation

## File Count Summary

- Pages: 11
- Components: 15+
- UI Components: 8+
- Library files: 3
- Configuration files: 6
- Documentation: 6
- **Total: ~50 files**

## Code Organization by Feature

### Authentication Flow
```
app/login/page.tsx → lib/auth-context.tsx → app/admin/layout.tsx
```

### Offer Management Flow
```
app/admin/offers/page.tsx ↔ app/admin/offers/create/page.tsx
                        ↔ components/admin/offer-form.tsx
                        ↔ components/admin/offer-card.tsx
                        ↔ lib/api-client.ts (createOffer, editOffer, etc.)
```

### Public Booking Flow
```
app/(public)/page.tsx → app/(public)/offers/[id]/page.tsx
                      → app/(public)/offers/[id]/book/page.tsx
                      → app/(public)/bookings/confirmation/[id]/page.tsx
```

### Admin Dashboard Flow
```
app/admin/dashboard/page.tsx → components/admin/dashboard-stats.tsx
                             → components/admin/recent-bookings-table.tsx
                             → lib/api-client.ts (getDashboardSummary)
```

## Key Features by File

### Business Logic
- `lib/api-client.ts` - All calculations, validations, business rules
- `components/admin/offer-form.tsx` - Form validation, discount calculation
- `app/(public)/offers/[id]/book/page.tsx` - Booking validation

### UI/UX Enhancements
- `app/globals.css` - Theme system, animations, utilities
- `tailwind.config.ts` - Custom color palette
- `components/shared/countdown-timer.tsx` - Auto-updating timer
- `components/public/navbar.tsx` - Dark mode toggle

### Bonus Features
- `components/shared/qr-code-modal.tsx` - QR code generation
- `app/admin/bookings/page.tsx` - CSV export functionality
- `components/admin/notification-log.tsx` - Mock notifications
- `components/admin/waitlist-management.tsx` - Waitlist feature
- `components/shared/reviews-section.tsx` - Customer reviews

## Deployment Files

### For Frontend Deployment
- `next.config.js` - Next.js build configuration
- `.env.example` - Environment variables template
- `vercel.json` - (Optional) Vercel deployment config

### For Backend Integration (When Built)
- `BACKEND_INTEGRATION_GUIDE.md` - Instructions to build .NET API
- `lib/api-client.ts` - Update API_BASE_URL to live endpoint

## Quick Reference

### To Test All Screens
1. Public listing: `http://localhost:3000`
2. Offer detail: Click "Book Now" on any offer
3. Admin login: `http://localhost:3000/login`
4. Admin dashboard: `http://localhost:3000/admin/dashboard`
5. Create offer: Dashboard → "Create Offer" button
6. Manage offers: Admin sidebar → "Offers"
7. Manage bookings: Admin sidebar → "Bookings"
8. Business profile: Admin sidebar → "Business Profile"

### To Modify Features
- Colors: `tailwind.config.ts` and `app/globals.css`
- API endpoints: `lib/api-client.ts`
- Form validation: `components/admin/offer-form.tsx`
- UI elements: `components/ui/`

### To Add Backend
Follow `BACKEND_INTEGRATION_GUIDE.md` step by step

---

**Last Updated:** 2026-05-24
**Version:** 1.0.0
**Status:** Frontend Complete, Ready for Backend Integration

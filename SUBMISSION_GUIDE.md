# Smart Offer Slot Booking System - Submission Guide

## Project Overview
This is a full-stack Smart Offer Slot Booking System built with Next.js, React, TypeScript, and Tailwind CSS. The application enables businesses to create and manage limited-time offer slots, while customers can browse, filter, and book available offers.

## Tech Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: React Context API, next-themes
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **QR Codes**: qrcode.react
- **Utilities**: API client abstraction, custom hooks

## Key Features Implemented

### Admin Features
- Secure login with demo credentials
- Dashboard with real-time metrics
  - Total Offers, Active Offers
  - Total Bookings, Today's Bookings
  - Seat capacity tracking
  - Conversion rate calculation
- Complete offer management (CRUD)
- Slot management with capacity tracking
- Booking management with status updates
- Business profile configuration
- QR code generation for offers
- Notification log for communication tracking

### Customer Features
- Browse active offers with real-time search
- Advanced filtering by:
  - Business type (Restaurant, Gym, Salon, etc.)
  - Price range
  - Availability
  - Date range
- View detailed offer information
- Select time slots and book offers
- Booking confirmation with reference number
- Countdown timers showing offer expiry
- Customer reviews section
- Dark/light mode toggle

## Directory Structure
```
/app
  /admin - Admin routes and pages
    /dashboard - Main admin dashboard
    /offers - Offer management
    /slots - Slot management
    /bookings - Booking management
    /business - Business profile
  /login - Admin login page
  /(public) - Public customer routes
    /offers - Offer browsing and details
    /bookings - Booking confirmation

/components
  /admin - Admin-specific components
  /public - Public-facing components
  /shared - Reusable components
  /ui - shadcn/ui base components

/lib
  - types.ts - TypeScript interfaces
  - api-client.ts - API abstraction layer
  - auth-context.tsx - Authentication context
  - utils.ts - Utility functions

/public - Static assets
```

## Running Locally

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
pnpm start
```

The application will be available at `http://localhost:3000`

### Demo Credentials
- **Email**: admin@booking.com
- **Password**: password123

## Key Components

### Pages (8 Required Screens)
1. **Admin Login** (`/login`) - Secure authentication
2. **Admin Dashboard** (`/admin/dashboard`) - Overview and metrics
3. **Create Offer** (`/admin/offers/create`) - Offer creation form
4. **Manage Offers** (`/admin/offers`) - Offer list with actions
5. **Manage Bookings** (`/admin/bookings`) - Booking management
6. **Public Offers** (`/`) - Browse and search offers
7. **Offer Details** (`/offers/[id]`) - Full offer information
8. **Booking Confirmation** (`/bookings/confirmation/[id]`) - Confirmation page

### Custom Components
- `DashboardStats` - Metric cards with calculations
- `OfferCard` - Offer display with actions
- `OfferForm` - Comprehensive offer creation form
- `CountdownTimer` - Expiry countdown display
- `QRCodeModal` - QR code generation and display
- `ReviewsSection` - Customer reviews section
- `PublicNavbar` - Navigation with theme toggle
- `PublicFooter` - Footer with links

## Features Highlights

### 1. Advanced Filtering
- Real-time search across offer titles and descriptions
- Filter by business type, price range, and availability
- Dynamic offer list updates with debounced search

### 2. UI/UX Excellence
- Vibrant color palette (Coral, Sky Blue, Navy, Purple, Gold)
- Smooth animations and transitions
- Responsive design (mobile-first approach)
- Dark/light mode support
- Loading states and empty state designs
- Proper form validation and error handling

### 3. Bonus Features
- **QR Codes**: Generate downloadable QR codes for each offer
- **Countdown Timers**: Visual expiry countdown on offer cards
- **Notifications**: Mock email/SMS/WhatsApp notification log
- **Reviews**: Customer rating and review system
- **Dark Mode**: Complete dark theme support
- **Responsive UI**: Optimized for mobile and desktop

## API Integration Points

The app is designed to integrate with a .NET 8 backend API:
- POST `/api/auth/login` - Admin authentication
- CRUD endpoints for offers, slots, bookings
- GET `/api/dashboard/summary` - Dashboard metrics
- Comprehensive error handling and request validation

## Styling System

### Color Palette
- **Primary (Coral)**: `#FF6F61` - Main actions and highlights
- **Secondary (Sky Blue)**: `#4DB6E2` - Secondary actions
- **Accent (Purple)**: `#7D3FFF` - Additional highlights
- **Background (Navy)**: `#1A2A40` - Dark backgrounds
- **Accent (Gold)**: `#FFD700` - Alerts and important info

### Design Tokens
All colors are managed through CSS variables in `globals.css` for easy theming and dark mode support.

## Performance Optimizations

- Server-side rendering for fast initial load
- Lazy loading of components
- Optimized images and assets
- Proper code splitting
- Efficient state management with Context API

## Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Proper color contrast ratios
- Focus states for interactive elements

## Testing & Verification

All screens have been tested and verified to work correctly:
- Admin login flow
- Dashboard metrics display
- Offer creation and management
- Public offer browsing and filtering
- Booking flow completion
- Dark/light mode toggle

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Deployment

The project is ready for deployment on:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Docker containers

## Future Enhancements

- Integration with real backend API (.NET 8)
- Payment gateway integration
- Real-time notifications
- User authentication system
- Admin analytics dashboard
- Booking history and cancellation
- Customer loyalty program
- Multi-language support

## Support & Documentation

For more information, refer to:
- README.md - Installation and usage
- .env.example - Environment variables setup
- Component source files - Detailed implementation

---

**Project Status**: Complete and ready for hackathon submission
**Last Updated**: May 24, 2026

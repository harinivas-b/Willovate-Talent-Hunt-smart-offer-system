// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
}

// Business Types
export type BusinessType = 'Restaurant' | 'Gym' | 'Salon' | 'Clinic' | 'Coaching' | 'Turf' | 'Other';

export interface Business {
  id: string;
  name: string;
  type: BusinessType;
  ownerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  logoUrl?: string;
  openingTime: string;
  closingTime: string;
  createdAt: string;
}

// Offer Types
export type OfferStatus = 'Draft' | 'Active' | 'Paused' | 'Expired' | 'Cancelled';
export type OfferCategory = string;

export interface Offer {
  id: string;
  businessId: string;
  title: string;
  description: string;
  category: OfferCategory;
  originalPrice: number;
  offerPrice: number;
  discountPercentage: number;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  totalCapacity: number;
  maxBookingPerCustomer: number;
  termsAndConditions: string;
  status: OfferStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOfferRequest {
  title: string;
  description: string;
  category: string;
  originalPrice: number;
  offerPrice: number;
  discountPercentage?: number;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  totalCapacity: number;
  maxBookingPerCustomer: number;
  termsAndConditions: string;
}

// Slot Types
export type SlotStatus = 'Available' | 'Full' | 'Closed' | 'Expired' | 'Cancelled';

export interface OfferSlot {
  id: string;
  offerId: string;
  slotDate: string;
  startTime: string;
  endTime: string;
  capacity: number;
  bookedCount: number;
  availableCount: number;
  status: SlotStatus;
  createdAt: string;
}

export interface CreateSlotRequest {
  offerId: string;
  slotDate: string;
  startTime: string;
  endTime: string;
  capacity: number;
}

// Booking Types
export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed' | 'NoShow';

export interface Booking {
  id: string;
  bookingReference: string;
  offerId: string;
  slotId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  peopleCount: number;
  specialNote?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface CreateBookingRequest {
  offerId: string;
  slotId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  peopleCount: number;
  specialNote?: string;
}

// Dashboard Types
export interface DashboardSummary {
  totalOffers: number;
  activeOffers: number;
  totalBookings: number;
  todayBookings: number;
  totalCapacity: number;
  bookedSeats: number;
  availableSeats: number;
  conversionRate: number;
}

export interface DashboardBooking extends Booking {
  offerTitle: string;
  slotTime: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

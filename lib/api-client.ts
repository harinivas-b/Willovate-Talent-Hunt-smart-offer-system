// Mock API Client - In production, this would connect to the .NET 8 backend
import * as Types from './types';

// Mock database
const mockDatabase = {
  users: [
    { id: '1', email: 'admin@booking.com', password: 'password123', name: 'Admin User', role: 'admin' as const },
    { id: '2', email: 'user@customer.com', password: 'pass123', name: 'Demo Customer', role: 'customer' as const }
  ],
  businesses: [] as Types.Business[],
  businesses: [
    {
      id: '1',
      name: 'Demo Restaurant',
      type: 'Restaurant' as Types.BusinessType,
      ownerName: 'Owner One',
      phone: '9999999999',
      email: 'demo@restaurant.com',
      address: '123 Demo Street',
      city: 'Demo City',
      openingTime: '09:00',
      closingTime: '21:00',
      createdAt: new Date().toISOString(),
    } as Types.Business
  ],
  offers: [
    {
      id: 'off_1',
      businessId: '1',
      title: 'Weekend Buffet - 50% Off',
      description: 'All-you-can-eat buffet for the family',
      category: 'Food',
      originalPrice: 1000,
      offerPrice: 500,
      discountPercentage: 50,
      startDate: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString().split('T')[0],
      endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString().split('T')[0],
      startTime: '11:00',
      endTime: '15:00',
      totalCapacity: 100,
      maxBookingPerCustomer: 2,
      termsAndConditions: 'Standard terms apply',
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'off_2',
      businessId: '1',
      title: 'Morning Coffee Combo',
      description: 'Coffee + pastry at a special price',
      category: 'Beverage',
      originalPrice: 250,
      offerPrice: 150,
      discountPercentage: 40,
      startDate: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString().split('T')[0],
      endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString().split('T')[0],
      startTime: '07:00',
      endTime: '11:00',
      totalCapacity: 50,
      maxBookingPerCustomer: 1,
      termsAndConditions: 'Valid on weekdays',
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'off_3',
      businessId: '1',
      title: 'Gym Intro Session',
      description: 'One introductory training session',
      category: 'Fitness',
      originalPrice: 800,
      offerPrice: 400,
      discountPercentage: 50,
      startDate: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString().split('T')[0],
      endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString().split('T')[0],
      startTime: '06:00',
      endTime: '22:00',
      totalCapacity: 30,
      maxBookingPerCustomer: 1,
      termsAndConditions: 'One per customer',
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ] as Types.Offer[],
  slots: [
    {
      id: 'slot_off_1_1',
      offerId: 'off_1',
      slotDate: new Date().toISOString().split('T')[0],
      startTime: '11:00',
      endTime: '12:00',
      capacity: 50,
      bookedCount: 2,
      availableCount: 48,
      status: 'Available',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'slot_off_2_1',
      offerId: 'off_2',
      slotDate: new Date().toISOString().split('T')[0],
      startTime: '08:00',
      endTime: '09:00',
      capacity: 30,
      bookedCount: 1,
      availableCount: 29,
      status: 'Available',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'slot_off_3_1',
      offerId: 'off_3',
      slotDate: new Date().toISOString().split('T')[0],
      startTime: '18:00',
      endTime: '19:00',
      capacity: 20,
      bookedCount: 0,
      availableCount: 20,
      status: 'Available',
      createdAt: new Date().toISOString(),
    }
  ] as Types.OfferSlot[],
  bookings: [
    {
      id: 'book_1',
      bookingReference: 'BR10000001',
      offerId: 'off_1',
      slotId: 'slot_off_1_1',
      customerName: 'Demo Customer',
      customerPhone: '8888888888',
      customerEmail: 'user@customer.com',
      peopleCount: 2,
      specialNote: 'Please prepare a high chair',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'book_2',
      bookingReference: 'BR10000002',
      offerId: 'off_2',
      slotId: 'slot_off_2_1',
      customerName: 'Demo Customer',
      customerPhone: '8888888888',
      customerEmail: 'user@customer.com',
      peopleCount: 1,
      specialNote: '',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    }
  ] as Types.Booking[],
  bookings: [] as Types.Booking[],
};

export class ApiClient {
  private static token: string | null = null;

  private static generateBookingReference(): string {
    let reference = '';
    do {
      reference = `BR${Math.floor(10000000 + Math.random() * 90000000)}`;
    } while (mockDatabase.bookings.some(b => b.bookingReference === reference));
    return reference;
  }

  // Auth APIs
  static async login(email: string, password: string): Promise<Types.AuthResponse> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = mockDatabase.users.find(u => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    this.token = `token_${Date.now()}`;
    return {
      token: this.token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  static setToken(token: string | null) {
    this.token = token;
  }

  static getToken(): string | null {
    return this.token;
  }

  // Business APIs
  static async createBusiness(data: Omit<Types.Business, 'id' | 'createdAt'>): Promise<Types.Business> {
    await new Promise(resolve => setTimeout(resolve, 300));

    const business: Types.Business = {
      id: `bus_${Date.now()}`,
      ...data,
      createdAt: new Date().toISOString(),
    };

    mockDatabase.businesses.push(business);
    return business;
  }

  static async getBusiness(id?: string): Promise<Types.Business | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    if (!id) {
      return mockDatabase.businesses[0] || null;
    }
    return mockDatabase.businesses.find(b => b.id === id) || null;
  }

  static async updateBusiness(id: string, data: Partial<Types.Business>): Promise<Types.Business> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockDatabase.businesses.findIndex(b => b.id === id);
    if (index === -1) {
      throw new Error('Business not found');
    }
    const updated = { ...mockDatabase.businesses[index], ...data };
    mockDatabase.businesses[index] = updated;
    return updated;
  }

  // Offer APIs
  static async createOffer(businessId: string, data: Types.CreateOfferRequest): Promise<Types.Offer> {
    await new Promise(resolve => setTimeout(resolve, 300));

    if (data.offerPrice >= data.originalPrice) {
      throw new Error('Offer price must be less than original price');
    }

    const discountPercentage = data.discountPercentage || 
      Math.round(((data.originalPrice - data.offerPrice) / data.originalPrice) * 100);

    const offer: Types.Offer = {
      id: `off_${Date.now()}`,
      businessId,
      ...data,
      discountPercentage,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockDatabase.offers.push(offer);
    return offer;
  }

  static async getOffers(businessId?: string, filters?: {
    status?: Types.OfferStatus;
    category?: string;
    searchTerm?: string;
  }): Promise<Types.Offer[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    let results = mockDatabase.offers;

    if (businessId) {
      results = results.filter(o => o.businessId === businessId);
    }

    if (filters?.status) {
      results = results.filter(o => o.status === filters.status);
    }

    if (filters?.category) {
      results = results.filter(o => o.category === filters.category);
    }

    if (filters?.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      results = results.filter(o =>
        o.title.toLowerCase().includes(term) ||
        o.description.toLowerCase().includes(term)
      );
    }

    return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  static async getOffer(id: string): Promise<Types.Offer> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const offer = mockDatabase.offers.find(o => o.id === id);
    if (!offer) {
      throw new Error('Offer not found');
    }
    return offer;
  }

  static async updateOffer(id: string, data: Partial<Types.Offer>): Promise<Types.Offer> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockDatabase.offers.findIndex(o => o.id === id);
    if (index === -1) {
      throw new Error('Offer not found');
    }
    const updated = {
      ...mockDatabase.offers[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    mockDatabase.offers[index] = updated;
    return updated;
  }

  static async deleteOffer(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    mockDatabase.offers = mockDatabase.offers.filter(o => o.id !== id);
  }

  // Slot APIs
  static async createSlot(data: Types.CreateSlotRequest): Promise<Types.OfferSlot> {
    await new Promise(resolve => setTimeout(resolve, 300));

    const slot: Types.OfferSlot = {
      id: `slot_${Date.now()}`,
      ...data,
      bookedCount: 0,
      availableCount: data.capacity,
      status: 'Available',
      createdAt: new Date().toISOString(),
    };

    mockDatabase.slots.push(slot);
    return slot;
  }

  static async getSlots(offerId?: string): Promise<Types.OfferSlot[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    let results = mockDatabase.slots;
    if (offerId) {
      results = results.filter(s => s.offerId === offerId);
    }
    return results.sort((a, b) => new Date(a.slotDate).getTime() - new Date(b.slotDate).getTime());
  }

  static async getSlot(id: string): Promise<Types.OfferSlot> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const slot = mockDatabase.slots.find(s => s.id === id);
    if (!slot) {
      throw new Error('Slot not found');
    }
    return slot;
  }

  static async updateSlot(id: string, data: Partial<Types.OfferSlot>): Promise<Types.OfferSlot> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockDatabase.slots.findIndex(s => s.id === id);
    if (index === -1) {
      throw new Error('Slot not found');
    }
    const updated = { ...mockDatabase.slots[index], ...data };
    mockDatabase.slots[index] = updated;
    return updated;
  }

  static async deleteSlot(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    mockDatabase.slots = mockDatabase.slots.filter(s => s.id !== id);
  }

  static async getOfferSlots(offerId: string): Promise<Types.OfferSlot[]> {
    return this.getSlots(offerId);
  }

  // Booking APIs
  static async createBooking(data: Types.CreateBookingRequest): Promise<Types.Booking> {
    await new Promise(resolve => setTimeout(resolve, 300));

    // Validate slot
    const slot = mockDatabase.slots.find(s => s.id === data.slotId);
    if (!slot) {
      throw new Error('Slot not found');
    }
    if (slot.offerId !== data.offerId) {
      throw new Error('Selected slot does not belong to this offer');
    }
    if (slot.status !== 'Available' || slot.availableCount < data.peopleCount) {
      throw new Error('Slot is not available');
    }

    // Validate offer
    const offer = mockDatabase.offers.find(o => o.id === data.offerId);
    if (!offer) {
      throw new Error('Offer not found');
    }

    const today = new Date().toISOString().split('T')[0];
    const isDateExpired = offer.endDate < today;
    if (offer.status !== 'Active' || isDateExpired || offer.status === 'Cancelled' || offer.status === 'Expired') {
      throw new Error('Offer is not available');
    }

    const existingBookings = mockDatabase.bookings.filter(
      b => b.customerPhone === data.customerPhone && b.offerId === data.offerId && b.status !== 'Cancelled'
    );
    if (existingBookings.length >= offer.maxBookingPerCustomer) {
      throw new Error(`Maximum ${offer.maxBookingPerCustomer} booking(s) per customer reached`);
    }

    // Create booking
    const booking: Types.Booking = {
      id: `book_${Date.now()}`,
      bookingReference: this.generateBookingReference(),
      ...data,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    // Update slot
    const updatedSlot = {
      ...slot,
      bookedCount: slot.bookedCount + data.peopleCount,
      availableCount: slot.availableCount - data.peopleCount,
      status: (slot.availableCount - data.peopleCount) === 0 ? 'Full' as const : 'Available' as const,
    };
    const slotIndex = mockDatabase.slots.findIndex(s => s.id === data.slotId);
    mockDatabase.slots[slotIndex] = updatedSlot;

    mockDatabase.bookings.push(booking);
    return booking;
  }

  static async getBookings(offerId?: string, filters?: {
    status?: Types.BookingStatus;
    customerPhone?: string;
  }): Promise<Types.Booking[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    let results = mockDatabase.bookings;

    if (offerId) {
      results = results.filter(b => b.offerId === offerId);
    }

    if (filters?.status) {
      results = results.filter(b => b.status === filters.status);
    }

    if (filters?.customerPhone) {
      results = results.filter(b => b.customerPhone === filters.customerPhone);
    }

    return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  static async getBooking(id: string): Promise<Types.Booking> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const booking = mockDatabase.bookings.find(b => b.id === id);
    if (!booking) {
      throw new Error('Booking not found');
    }
    return booking;
  }

  static async updateBookingStatus(id: string, status: Types.BookingStatus): Promise<Types.Booking> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockDatabase.bookings.findIndex(b => b.id === id);
    if (index === -1) {
      throw new Error('Booking not found');
    }
    const updated = { ...mockDatabase.bookings[index], status };
    mockDatabase.bookings[index] = updated;
    return updated;
  }

  static async updateBooking(id: string, data: Partial<Types.Booking>): Promise<Types.Booking> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockDatabase.bookings.findIndex(b => b.id === id);
    if (index === -1) {
      throw new Error('Booking not found');
    }
    const updated = { ...mockDatabase.bookings[index], ...data };
    mockDatabase.bookings[index] = updated;
    return updated;
  }

  // Dashboard APIs
  static async getDashboardSummary(businessId: string): Promise<Types.DashboardSummary> {
    await new Promise(resolve => setTimeout(resolve, 300));

    const offers = mockDatabase.offers.filter(o => o.businessId === businessId);
    const offersIds = offers.map(o => o.id);
    const bookings = mockDatabase.bookings.filter(b => offersIds.includes(b.offerId));
    const slots = mockDatabase.slots.filter(s => offersIds.includes(s.offerId));

    const today = new Date().toISOString().split('T')[0];
    const todayBookings = bookings.filter(b => b.createdAt.startsWith(today));

    const totalCapacity = slots.reduce((sum, s) => sum + s.capacity, 0);
    const bookedSeats = slots.reduce((sum, s) => sum + s.bookedCount, 0);
    const availableSeats = totalCapacity - bookedSeats;

    return {
      totalOffers: offers.length,
      activeOffers: offers.filter(o => o.status === 'Active').length,
      totalBookings: bookings.length,
      todayBookings: todayBookings.length,
      totalCapacity,
      bookedSeats,
      availableSeats,
      conversionRate: totalCapacity > 0 ? Math.round((bookedSeats / totalCapacity) * 100) : 0,
    };
  }

  // Public APIs for customers
  static async getActiveOffers(filters?: {
    businessType?: Types.BusinessType;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    availableOnly?: boolean;
    date?: string;
  }): Promise<Array<Types.Offer & { business: Types.Business; availableSlots: number }>> {
    await new Promise(resolve => setTimeout(resolve, 300));

    const today = new Date().toISOString().split('T')[0];
    let activeOffers = mockDatabase.offers.filter(
      o => o.status === 'Active' && o.startDate <= today && o.endDate >= today
    );

    if (filters?.businessType) {
      const businessIds = mockDatabase.businesses
        .filter(b => b.type === filters.businessType)
        .map(b => b.id);
      activeOffers = activeOffers.filter(o => businessIds.includes(o.businessId));
    }

    if (filters?.category) {
      activeOffers = activeOffers.filter(o => o.category === filters.category);
    }

    if (filters?.minPrice !== undefined) {
      activeOffers = activeOffers.filter(o => o.offerPrice >= filters.minPrice!);
    }

    if (filters?.maxPrice !== undefined) {
      activeOffers = activeOffers.filter(o => o.offerPrice <= filters.maxPrice!);
    }

    const offersWithDetails = activeOffers.map(offer => {
      const business = mockDatabase.businesses.find(b => b.id === offer.businessId);
      if (!business) {
        return null;
      }
      const offerSlots = mockDatabase.slots.filter(s => s.offerId === offer.id);
      
      let availableSlots = 0;
      if (filters?.date) {
        availableSlots = offerSlots
          .filter(s => s.slotDate === filters.date && (s.status === 'Available'))
          .reduce((sum, s) => sum + s.availableCount, 0);
      } else {
        availableSlots = offerSlots
          .filter(s => s.status === 'Available')
          .reduce((sum, s) => sum + s.availableCount, 0);
      }

      return { ...offer, business, availableSlots };
    }).filter((offer): offer is (Types.Offer & { business: Types.Business; availableSlots: number }) => Boolean(offer));

    if (filters?.availableOnly) {
      return offersWithDetails.filter(o => o.availableSlots > 0);
    }

    return offersWithDetails;
  }
}

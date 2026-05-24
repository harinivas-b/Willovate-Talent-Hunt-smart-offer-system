'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { Booking, Offer, OfferSlot, Business } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter, useParams } from 'next/navigation';
import { CheckCircle, Download, MapPin, Phone, Mail, Calendar, Clock, Users, Home } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ConfirmationPage() {
  const router = useRouter();
  const params = useParams();
  const bookingId = params.id as string;

  const [booking, setBooking] = useState<Booking | null>(null);
  const [offer, setOffer] = useState<Offer | null>(null);
  const [slot, setSlot] = useState<OfferSlot | null>(null);
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookingDetails();
  }, [bookingId]);

  const loadBookingDetails = async () => {
    try {
      const bookingData = await ApiClient.getBooking(bookingId);
      setBooking(bookingData);

      const offerData = await ApiClient.getOffer(bookingData.offerId);
      setOffer(offerData);

      const slotData = await ApiClient.getSlot(bookingData.slotId);
      setSlot(slotData);

      const businessData = await ApiClient.getBusiness(offerData.businessId);
      setBusiness(businessData);
    } catch (error) {
      console.error('Failed to load booking:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-card">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading confirmation...</p>
        </div>
      </div>
    );
  }

  if (!booking || !offer || !slot) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-card p-4">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">Confirmation Not Found</h2>
          <p className="text-muted-foreground mb-6">Could not load booking confirmation.</p>
          <Button onClick={() => router.push('/')} className="btn-vibrant">
            Back to Home
          </Button>
        </Card>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card py-8 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 bg-green-100 dark:bg-green-900/20 rounded-full animate-pulse"></div>
              <div className="relative w-full h-full flex items-center justify-center">
                <CheckCircle className="w-16 h-16 text-green-500 animate-bounce" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl font-bold mb-2 text-gradient">Booking Confirmed!</h1>
          <p className="text-lg text-muted-foreground">
            Your reservation has been successfully booked
          </p>
        </div>

        {/* Reference Number */}
        <Card className="p-8 card-elevated mb-8 border-2 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/20">
          <p className="text-sm text-muted-foreground mb-2 text-center">BOOKING REFERENCE</p>
          <p className="text-4xl font-bold text-center text-coral mb-4">{booking.bookingReference}</p>
          <p className="text-xs text-muted-foreground text-center">
            Please keep this reference number for your records
          </p>
        </Card>

        {/* Booking Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Offer Details */}
          <Card className="p-6 card-elevated">
            <h2 className="text-xl font-bold mb-4">Offer Details</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Offer</p>
                <p className="font-semibold text-foreground">{offer.title}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Category</p>
                <Badge variant="outline">{offer.category}</Badge>
              </div>
              {business && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Business Name</p>
                  <p className="font-semibold text-foreground">{business.name}</p>
                </div>
              )}
              <div className="pt-4 border-t border-border">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Original Price</p>
                    <p className="font-semibold line-through opacity-60">₹{offer.originalPrice}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Offer Price</p>
                    <p className="font-bold text-coral text-lg">₹{offer.offerPrice}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Booking Details */}
          <Card className="p-6 card-elevated">
            <h2 className="text-xl font-bold mb-4">Booking Details</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Customer Name</p>
                <p className="font-semibold text-foreground">{booking.customerName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone Number</p>
                <p className="font-semibold text-foreground">{booking.customerPhone}</p>
              </div>
              {booking.customerEmail && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-semibold text-foreground">{booking.customerEmail}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                  {booking.status}
                </Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Slot Details */}
        <Card className="p-6 card-elevated mb-8">
          <h2 className="text-xl font-bold mb-4">Slot Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-coral/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-coral" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-semibold text-foreground">{slot.slotDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sky/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-sky" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="font-semibold text-foreground">{slot.startTime} - {slot.endTime}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">People</p>
                <p className="font-semibold text-foreground">{booking.peopleCount}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Total Price */}
        <Card className="p-6 card-elevated mb-8 bg-gradient-to-r from-coral/10 to-sky/10 border border-coral/30 dark:border-coral/20">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-foreground">Total Amount</span>
            <span className="text-3xl font-bold text-coral">
              ₹{(offer.offerPrice * booking.peopleCount).toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-green-600 dark:text-green-400 mt-2">
            ✓ You saved ₹{((offer.originalPrice - offer.offerPrice) * booking.peopleCount).toLocaleString()}
          </p>
        </Card>

        {/* Special Note */}
        {booking.specialNote && (
          <Card className="p-6 card-elevated mb-8">
            <h2 className="text-lg font-bold mb-2">Special Note</h2>
            <p className="text-foreground">{booking.specialNote}</p>
          </Card>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handlePrint}
            variant="outline"
            className="flex-1 gap-2 border-coral text-coral hover:bg-coral/10"
          >
            <Download className="w-4 h-4" />
            Print Confirmation
          </Button>
          <Button
            onClick={() => router.push('/')}
            className="flex-1 btn-vibrant gap-2"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Button>
        </div>

        {/* Footer Message */}
        <Card className="p-6 card-elevated mt-8 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
          <h3 className="font-bold text-foreground mb-2">What happens next?</h3>
          <ul className="space-y-2 text-sm text-foreground">
            <li>✓ A confirmation email will be sent shortly</li>
            <li>✓ You can view your bookings anytime</li>
            <li>✓ Your booking is confirmed and ready to use</li>
            <li>✓ Show your booking reference on the day of your visit</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

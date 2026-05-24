'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ApiClient } from '@/lib/api-client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Booking, BookingStatus, Offer, OfferSlot } from '@/lib/types';

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [offer, setOffer] = useState<Offer | null>(null);
  const [slot, setSlot] = useState<OfferSlot | null>(null);

  useEffect(() => {
    const loadBooking = async () => {
      try {
        const bookingData = await ApiClient.getBooking(bookingId);
        setBooking(bookingData);

        const [offerData, slotData] = await Promise.all([
          ApiClient.getOffer(bookingData.offerId),
          ApiClient.getSlot(bookingData.slotId),
        ]);

        setOffer(offerData);
        setSlot(slotData);
      } catch (error) {
        console.error('Failed to load booking detail:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBooking();
  }, [bookingId]);

  const updateStatus = async (status: BookingStatus) => {
    if (!booking) return;
    setUpdating(true);
    try {
      const updated = await ApiClient.updateBookingStatus(booking.id, status);
      setBooking(updated);
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Failed to update booking status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4 text-coral" />
          <p className="text-muted-foreground">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!booking || !offer || !slot) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground mb-4">Booking not found</p>
        <Button onClick={() => router.push('/admin/bookings')} variant="outline">
          Back to Bookings
        </Button>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6 bg-gradient-to-br from-background via-card to-background min-h-screen">
      <div className="flex items-center gap-4">
        <Button onClick={() => router.back()} variant="outline" size="sm" className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <div>
          <h1 className="text-4xl font-bold text-gradient">Booking Details</h1>
          <p className="text-muted-foreground">Reference: {booking.bookingReference}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 card-elevated lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Customer & Slot Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Customer Name</p>
              <p className="font-semibold">{booking.customerName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-semibold">{booking.customerPhone}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-semibold">{booking.customerEmail || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">People Count</p>
              <p className="font-semibold">{booking.peopleCount}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Offer</p>
              <p className="font-semibold">{offer.title}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Slot</p>
              <p className="font-semibold">{slot.slotDate} | {slot.startTime} - {slot.endTime}</p>
            </div>
          </div>

          {booking.specialNote && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">Special Note</p>
              <p className="font-medium">{booking.specialNote}</p>
            </div>
          )}
        </Card>

        <Card className="p-6 card-elevated">
          <h2 className="text-xl font-bold mb-4">Status</h2>
          <Badge className="mb-4">{booking.status}</Badge>
          <div className="space-y-2">
            {(['Pending', 'Confirmed', 'Cancelled', 'Completed', 'NoShow'] as BookingStatus[]).map(status => (
              <Button
                key={status}
                disabled={updating || booking.status === status}
                onClick={() => updateStatus(status)}
                variant={booking.status === status ? 'default' : 'outline'}
                className="w-full"
              >
                Mark as {status}
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

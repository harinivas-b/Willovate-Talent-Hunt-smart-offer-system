'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ApiClient } from '@/lib/api-client';
import { Booking, Offer, OfferSlot } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar, Clock, Users, Ticket, ArrowRight } from 'lucide-react';

interface BookingView extends Booking {
  offerTitle: string;
  slotLabel: string;
}

export default function MyBookingsPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [bookings, setBookings] = useState<BookingView[]>([]);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    setError('');
    setSearched(true);

    if (!phone.trim()) {
      setError('Please enter your phone number');
      setBookings([]);
      return;
    }

    setLoading(true);
    try {
      const results = await ApiClient.getBookings(undefined, { customerPhone: phone.trim() });

      const enriched = await Promise.all(
        results.map(async (booking) => {
          let offerTitle = 'Unknown Offer';
          let slotLabel = 'N/A';

          try {
            const offer: Offer = await ApiClient.getOffer(booking.offerId);
            offerTitle = offer.title;
          } catch {
            // Keep fallback text when related data is missing.
          }

          try {
            const slot: OfferSlot = await ApiClient.getSlot(booking.slotId);
            slotLabel = `${slot.slotDate} | ${slot.startTime} - ${slot.endTime}`;
          } catch {
            // Keep fallback text when related data is missing.
          }

          return {
            ...booking,
            offerTitle,
            slotLabel,
          };
        })
      );

      setBookings(enriched);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to fetch bookings');
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-card to-background py-10 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="p-6 card-elevated">
          <h1 className="text-3xl font-bold text-gradient mb-2">My Bookings</h1>
          <p className="text-muted-foreground mb-6">
            Enter the phone number used while booking to view your reservations.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="flex-1"
            />
            <Button onClick={handleSearch} disabled={loading} className="btn-vibrant gap-2">
              <Search className="w-4 h-4" />
              {loading ? 'Searching...' : 'Find Bookings'}
            </Button>
          </div>

          {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
        </Card>

        {searched && !loading && bookings.length === 0 && !error && (
          <Card className="p-8 text-center card-elevated">
            <p className="text-muted-foreground">No bookings found for this phone number.</p>
          </Card>
        )}

        <div className="space-y-4">
          {bookings.map((booking) => (
            <Card key={booking.id} className="p-5 card-elevated">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-2">
                  <p className="font-semibold text-foreground">{booking.offerTitle}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Ticket className="w-4 h-4" />
                    <span>Ref: {booking.bookingReference}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{booking.slotLabel}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{booking.peopleCount} {booking.peopleCount === 1 ? 'person' : 'people'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-coral" />
                    <span className="font-medium text-coral">Status: {booking.status}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={() => router.push(`/bookings/confirmation/${booking.id}`)}
                  className="gap-2"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

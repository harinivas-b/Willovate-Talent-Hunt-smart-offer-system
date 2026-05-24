'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { Offer, Business, OfferSlot } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, MapPin, Clock, Users, Calendar, TrendingDown, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function OfferDetailPage() {
  const router = useRouter();
  const params = useParams();
  const offerId = params.id as string;

  const [offer, setOffer] = useState<Offer | null>(null);
  const [business, setBusiness] = useState<Business | null>(null);
  const [slots, setSlots] = useState<OfferSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOfferDetails();
  }, [offerId]);

  const loadOfferDetails = async () => {
    try {
      const offerData = await ApiClient.getOffer(offerId);
      setOffer(offerData);

      const businessData = await ApiClient.getBusiness(offerData.businessId);
      if (businessData) setBusiness(businessData);

      const slotsData = await ApiClient.getSlots(offerId);
      const availableSlots = slotsData.filter(s => s.status === 'Available' && s.availableCount > 0);
      setSlots(availableSlots);

      if (availableSlots.length > 0) {
        setSelectedSlot(availableSlots[0].id);
      }
    } catch (error) {
      console.error('Failed to load offer:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading offer details...</p>
        </div>
      </div>
    );
  }

  if (!offer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">Offer Not Found</h2>
          <p className="text-muted-foreground mb-6">The offer you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/')} className="btn-vibrant">
            Back to Offers
          </Button>
        </Card>
      </div>
    );
  }

  const discount = Math.round(((offer.originalPrice - offer.offerPrice) / offer.originalPrice) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Header */}
      <div className="bg-gradient-to-r from-coral to-sky text-white py-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Button
            onClick={() => router.back()}
            variant="ghost"
            className="text-white hover:bg-white/20 gap-2 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{offer.title}</h1>
          <p className="text-lg text-white/80">{offer.category}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card className="p-6 card-elevated">
              <h2 className="text-2xl font-bold mb-4">About this Offer</h2>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {offer.description}
              </p>
            </Card>

            {/* Business Info */}
            {business && (
              <Card className="p-6 card-elevated">
                <h2 className="text-2xl font-bold mb-4">Business Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-coral to-sky rounded-lg flex items-center justify-center text-2xl">
                      {business.name[0]}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground">{business.name}</h3>
                      <Badge className="mt-2">{business.type}</Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Owner</p>
                      <p className="font-semibold text-foreground">{business.ownerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Phone</p>
                      <p className="font-semibold text-foreground">{business.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Address</p>
                      <p className="font-semibold text-foreground">{business.address}, {business.city}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Hours</p>
                      <p className="font-semibold text-foreground">{business.openingTime} - {business.closingTime}</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Terms and Conditions */}
            {offer.termsAndConditions && (
              <Card className="p-6 card-elevated">
                <h2 className="text-2xl font-bold mb-4">Terms & Conditions</h2>
                <p className="text-foreground leading-relaxed whitespace-pre-line">
                  {offer.termsAndConditions}
                </p>
              </Card>
            )}
          </div>

          {/* Sidebar - Booking Form */}
          <div className="lg:col-span-1">
            <Card className="p-6 card-elevated sticky top-24 space-y-6">
              {/* Price Card */}
              <div className="bg-gradient-to-br from-coral to-sky text-white rounded-xl p-6">
                <p className="text-sm opacity-90 mb-2">Offer Price</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold">₹{offer.offerPrice}</span>
                  <span className="text-lg opacity-75 line-through ml-2">₹{offer.originalPrice}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 py-2">
                  <TrendingDown className="w-4 h-4" />
                  <span className="font-semibold">Save ₹{offer.originalPrice - offer.offerPrice} ({discount}%)</span>
                </div>
              </div>

              {/* Key Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-5 h-5 text-coral" />
                  <div>
                    <p className="text-muted-foreground">Valid</p>
                    <p className="font-semibold text-foreground">{offer.startDate} to {offer.endDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="w-5 h-5 text-sky" />
                  <div>
                    <p className="text-muted-foreground">Time</p>
                    <p className="font-semibold text-foreground">{offer.startTime} - {offer.endTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Users className="w-5 h-5 text-purple" />
                  <div>
                    <p className="text-muted-foreground">Capacity</p>
                    <p className="font-semibold text-foreground">{offer.totalCapacity} seats</p>
                  </div>
                </div>
              </div>

              {/* Available Slots */}
              <div className="border-t border-border pt-6">
                <h3 className="font-semibold mb-3">Available Slots</h3>
                {slots.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No available slots</p>
                ) : (
                  <div className="space-y-2">
                    {slots.map(slot => (
                      <label
                        key={slot.id}
                        className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition"
                      >
                        <input
                          type="radio"
                          name="slot"
                          value={slot.id}
                          checked={selectedSlot === slot.id}
                          onChange={(e) => setSelectedSlot(e.target.value)}
                          className="w-4 h-4"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{slot.slotDate}</p>
                          <p className="text-sm text-muted-foreground">{slot.startTime} - {slot.endTime}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {slot.availableCount} left
                        </Badge>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Book Button */}
              <Button
                onClick={() => router.push(`/offers/${offerId}/book?slotId=${selectedSlot}`)}
                disabled={!selectedSlot || slots.length === 0}
                className="w-full btn-vibrant text-base font-semibold py-3 gap-2"
              >
                <Check className="w-4 h-4" />
                Proceed to Booking
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Limited time offer. Book now before slots fill up!
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { Offer, OfferSlot, Booking } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, Phone, Mail, Users, AlertCircle, Loader2 } from 'lucide-react';

export default function BookingPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const offerId = params.id as string;
  const slotId = searchParams.get('slotId') || '';

  const [offer, setOffer] = useState<Offer | null>(null);
  const [slot, setSlot] = useState<OfferSlot | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    peopleCount: 1,
    specialNote: '',
  });

  useEffect(() => {
    loadData();
  }, [offerId, slotId]);

  const loadData = async () => {
    try {
      const offerData = await ApiClient.getOffer(offerId);
      setOffer(offerData);

      if (slotId) {
        const slotData = await ApiClient.getSlot(slotId);
        setSlot(slotData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load booking details');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'peopleCount' ? parseInt(value) || 1 : value,
    }));
  };

  const validateForm = (): boolean => {
    const today = new Date().toISOString().split('T')[0];

    if (offer && (offer.status !== 'Active' || offer.endDate < today)) {
      setError('This offer is no longer active');
      return false;
    }

    if (!slot || slot.status !== 'Available') {
      setError('Selected slot is not available');
      return false;
    }

    if (!formData.customerName.trim()) {
      setError('Please enter your name');
      return false;
    }
    if (!formData.customerPhone.trim()) {
      setError('Please enter your phone number');
      return false;
    }
    if (formData.peopleCount < 1) {
      setError('Number of people must be at least 1');
      return false;
    }
    if (slot && formData.peopleCount > slot.availableCount) {
      setError(`Only ${slot.availableCount} seats available in this slot`);
      return false;
    }
    if (offer && formData.peopleCount > offer.totalCapacity) {
      setError(`Maximum capacity is ${offer.totalCapacity}`);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setSubmitting(true);

    try {
      const booking = await ApiClient.createBooking({
        offerId,
        slotId,
        customerName: formData.customerName,
        customerPhone: formData.customerPhone,
        customerEmail: formData.customerEmail || undefined,
        peopleCount: formData.peopleCount,
        specialNote: formData.specialNote || undefined,
      });

      // Redirect to confirmation
      router.push(`/bookings/confirmation/${booking.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create booking');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-card">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading booking form...</p>
        </div>
      </div>
    );
  }

  if (!offer || !slot) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-card p-4">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">Booking Not Available</h2>
          <p className="text-muted-foreground mb-6">The offer or slot you're trying to book doesn't exist.</p>
          <Button onClick={() => router.push('/')} className="btn-vibrant">
            Back to Home
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-card to-background py-8 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <Button
          onClick={() => router.back()}
          variant="ghost"
          className="gap-2 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        <h1 className="text-4xl font-bold text-gradient mb-2">Complete Your Booking</h1>
        <p className="text-muted-foreground mb-8">Enter your details to reserve this offer</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Form */}
          <div className="md:col-span-2">
            <Card className="p-8 card-elevated">
              {error && (
                <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg mb-6">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                  <span className="text-red-600 dark:text-red-400">{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <Input
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      name="customerPhone"
                      value={formData.customerPhone}
                      onChange={handleInputChange}
                      placeholder="+91 XXXXXXXXXX"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">Email (Optional)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      name="customerEmail"
                      value={formData.customerEmail}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Number of People */}
                <div>
                  <label className="block text-sm font-medium mb-2">Number of People *</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="number"
                      name="peopleCount"
                      value={formData.peopleCount}
                      onChange={handleInputChange}
                      min="1"
                      max={slot.availableCount}
                      className="pl-10"
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {slot.availableCount} seats available in this slot
                  </p>
                </div>

                {/* Special Note */}
                <div>
                  <label className="block text-sm font-medium mb-2">Special Note (Optional)</label>
                  <textarea
                    name="specialNote"
                    value={formData.specialNote}
                    onChange={handleInputChange}
                    placeholder="Any special requests or allergies..."
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-vibrant text-base font-semibold py-3 gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Confirming Booking...
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </Button>
              </form>
            </Card>
          </div>

          {/* Summary */}
          <div>
            <Card className="p-6 card-elevated sticky top-24">
              <h2 className="text-xl font-bold mb-6">Booking Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Offer</p>
                  <p className="font-semibold text-foreground">{offer.title}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Date & Time</p>
                  <p className="font-semibold text-foreground">{slot.slotDate}</p>
                  <p className="text-sm text-muted-foreground">{slot.startTime} - {slot.endTime}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">People</p>
                  <p className="font-semibold text-foreground">{formData.peopleCount} {formData.peopleCount === 1 ? 'person' : 'people'}</p>
                </div>
              </div>

              {/* Price Summary */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Original Price</span>
                  <span className="line-through text-muted-foreground">₹{offer.originalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Offer Price</span>
                  <span className="font-semibold text-foreground">₹{offer.offerPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Quantity</span>
                  <span className="text-foreground">x{formData.peopleCount}</span>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-coral">
                    ₹{(offer.offerPrice * formData.peopleCount).toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                  ✓ You save ₹{((offer.originalPrice - offer.offerPrice) * formData.peopleCount).toLocaleString()}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

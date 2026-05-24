'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ApiClient } from '@/lib/api-client';
import OfferForm from '@/components/admin/offer-form';
import { Button } from '@/components/ui/button';
import { Offer, OfferSlot } from '@/lib/types';

export default function EditOfferPage() {
  const params = useParams();
  const router = useRouter();
  const offerId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [offer, setOffer] = useState<Offer | null>(null);
  const [slots, setSlots] = useState<OfferSlot[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const offerData = await ApiClient.getOffer(offerId);
        const slotData = await ApiClient.getSlots(offerId);
        setOffer(offerData);
        setSlots(slotData);
      } catch (error) {
        console.error('Failed to load offer:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [offerId]);

  const handleSubmit = async (formData: any) => {
    if (!offer) return;

    setSaving(true);
    try {
      await ApiClient.updateOffer(offer.id, {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        originalPrice: formData.originalPrice,
        offerPrice: formData.offerPrice,
        discountPercentage: formData.discountPercentage,
        startDate: formData.startDate,
        endDate: formData.endDate,
        startTime: formData.startTime,
        endTime: formData.endTime,
        totalCapacity: formData.totalCapacity,
        maxBookingPerCustomer: formData.maxBookingPerCustomer,
        termsAndConditions: formData.termsAndConditions,
      });

      const incomingSlots = formData.slots || [];
      const incomingIds = new Set(incomingSlots.filter((s: any) => s.id).map((s: any) => s.id));

      for (const existingSlot of slots) {
        if (!incomingIds.has(existingSlot.id)) {
          await ApiClient.deleteSlot(existingSlot.id);
        }
      }

      for (const slot of incomingSlots) {
        if (slot.id) {
          await ApiClient.updateSlot(slot.id, {
            slotDate: slot.slotDate,
            startTime: slot.startTime,
            endTime: slot.endTime,
            capacity: slot.capacity,
            availableCount: Math.max(slot.capacity - (slots.find(s => s.id === slot.id)?.bookedCount || 0), 0),
          });
        } else {
          await ApiClient.createSlot({
            offerId,
            slotDate: slot.slotDate,
            startTime: slot.startTime,
            endTime: slot.endTime,
            capacity: slot.capacity,
          });
        }
      }

      router.push('/admin/offers');
    } catch (error) {
      console.error('Failed to update offer:', error);
      alert(error instanceof Error ? error.message : 'Failed to update offer');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4 text-coral" />
          <p className="text-muted-foreground">Loading offer details...</p>
        </div>
      </div>
    );
  }

  if (!offer) {
    return (
      <div className="p-8">
        <p className="text-muted-foreground mb-4">Offer not found</p>
        <Button onClick={() => router.push('/admin/offers')} variant="outline">
          Back to Offers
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
          <h1 className="text-4xl font-bold text-gradient">Edit Offer</h1>
          <p className="text-muted-foreground">Update offer details and slots</p>
        </div>
      </div>

      <OfferForm
        onSubmit={handleSubmit}
        loading={saving}
        initialData={{
          ...offer,
          slots: slots.map(slot => ({
            id: slot.id,
            slotDate: slot.slotDate,
            startTime: slot.startTime,
            endTime: slot.endTime,
            capacity: slot.capacity,
          })),
        }}
      />
    </div>
  );
}

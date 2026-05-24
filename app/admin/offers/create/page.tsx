'use client';

import React, { useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import OfferForm from '@/components/admin/offer-form';
import { ArrowLeft } from 'lucide-react';

export default function CreateOfferPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData: any) => {
    setLoading(true);
    try {
      const businessId = localStorage.getItem('businessId') || '1';
      const offer = await ApiClient.createOffer(businessId, formData);

      // Create initial slots if provided
      if (formData.slots && formData.slots.length > 0) {
        for (const slot of formData.slots) {
          await ApiClient.createSlot({
            offerId: offer.id,
            ...slot,
          });
        }
      }

      // Update status to Active
      await ApiClient.updateOffer(offer.id, { status: 'Active' });

      router.push('/admin/offers');
    } catch (error) {
      console.error('Failed to create offer:', error);
      alert(error instanceof Error ? error.message : 'Failed to create offer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-6 bg-gradient-to-br from-background via-card to-background min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          onClick={() => router.back()}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <div>
          <h1 className="text-4xl font-bold text-gradient">Create New Offer</h1>
          <p className="text-muted-foreground">Set up a new limited-time offer for your business</p>
        </div>
      </div>

      {/* Form */}
      <OfferForm onSubmit={handleSubmit} loading={loading} />
    </div>
  );
}

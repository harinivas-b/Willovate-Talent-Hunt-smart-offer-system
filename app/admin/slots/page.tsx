'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { OfferSlot, Offer } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Plus, Calendar, Clock, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function SlotsPage() {
  const router = useRouter();
  const [slots, setSlots] = useState<OfferSlot[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSlots();
  }, []);

  const loadSlots = async () => {
    try {
      const businessId = localStorage.getItem('businessId') || '1';
      const offersData = await ApiClient.getOffers(businessId);
      setOffers(offersData);

      const slotsData = await ApiClient.getSlots();
      const filteredSlots = slotsData.filter(slot =>
        offersData.some(offer => offer.id === slot.offerId)
      );
      setSlots(filteredSlots);
    } catch (error) {
      console.error('Failed to load slots:', error);
    } finally {
      setLoading(false);
    }
  };

  const getOfferTitle = (offerId: string) => {
    return offers.find(o => o.id === offerId)?.title || 'Unknown Offer';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Full':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Closed':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      case 'Expired':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8 space-y-6 bg-gradient-to-br from-background via-card to-background min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gradient mb-2">Manage Slots</h1>
          <p className="text-muted-foreground">View and manage offer slots</p>
        </div>
        <Button
          onClick={() => router.push('/admin/offers')}
          className="btn-vibrant gap-2 self-start"
        >
          <Plus className="w-4 h-4" />
          Create Offer with Slots
        </Button>
      </div>

      {/* Slots Table */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading slots...</p>
          </div>
        </div>
      ) : slots.length === 0 ? (
        <Card className="p-12 card-elevated text-center">
          <p className="text-muted-foreground mb-4">No slots found. Create offers first to add slots.</p>
          <Button
            onClick={() => router.push('/admin/offers/create')}
            className="btn-vibrant gap-2"
          >
            <Plus className="w-4 h-4" />
            Create First Offer
          </Button>
        </Card>
      ) : (
        <Card className="card-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Offer</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Date</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Time</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Capacity</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Booked</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Available</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((slot) => (
                  <tr key={slot.id} className="border-b border-border hover:bg-muted/30 transition">
                    <td className="py-4 px-6">
                      <p className="font-medium text-foreground">{getOfferTitle(slot.offerId)}</p>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground">{slot.slotDate}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-foreground">{slot.startTime} - {slot.endTime}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-semibold text-foreground">{slot.capacity}</td>
                    <td className="py-4 px-6 font-semibold text-coral">{slot.bookedCount}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="font-semibold text-foreground">{slot.availableCount}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className={getStatusColor(slot.status)}>
                        {slot.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

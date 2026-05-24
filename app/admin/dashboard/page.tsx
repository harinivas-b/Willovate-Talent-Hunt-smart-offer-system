'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { DashboardSummary, DashboardBooking } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DashboardStats from '@/components/admin/dashboard-stats';
import RecentBookingsTable from '@/components/admin/recent-bookings-table';
import { useRouter } from 'next/navigation';
import { Plus, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recentBookings, setRecentBookings] = useState<DashboardBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const businessId = localStorage.getItem('businessId') || '1';
        const summaryData = await ApiClient.getDashboardSummary(businessId);
        setSummary(summaryData);

        const bookingsData = await ApiClient.getBookings();
        const offers = await ApiClient.getOffers(businessId);
        const slots = await ApiClient.getSlots();
        
        const dashboardBookings: DashboardBooking[] = bookingsData.slice(0, 5).map(booking => {
          const offer = offers.find(o => o.id === booking.offerId);
          const slot = slots.find(s => s.id === booking.slotId);
          return {
            ...booking,
            offerTitle: offer?.title || 'Unknown Offer',
            slotTime: slot ? `${slot.startTime} - ${slot.endTime}` : 'N/A',
          };
        });
        
        setRecentBookings(dashboardBookings);
      } catch (error) {
        console.error('Failed to load dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gradient mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your business performance</p>
        </div>
        <Button
          onClick={() => router.push('/admin/offers/create')}
          className="btn-vibrant gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Offer
        </Button>
      </div>

      {/* Stats Grid */}
      {summary && <DashboardStats summary={summary} />}

      {/* Recent Bookings */}
      <Card className="p-6 card-elevated">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-coral" />
            Recent Bookings
          </h2>
          <Button
            variant="outline"
            onClick={() => router.push('/admin/bookings')}
          >
            View All
          </Button>
        </div>
        <RecentBookingsTable bookings={recentBookings} />
      </Card>
    </div>
  );
}

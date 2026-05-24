'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, ShoppingBag, LogOut } from 'lucide-react';
import { ApiClient } from '@/lib/api-client';
import PublicOfferCard from '@/components/public/offer-card';
import { Offer, Business } from '@/lib/types';

export default function CustomerPanelPage() {
  const router = useRouter();
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [offers, setOffers] = useState<Array<Offer & { business: Business; availableSlots: number }>>([]);
  const [offersLoading, setOffersLoading] = useState(true);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
      return;
    }

    if (!loading && isAuthenticated && user?.role === 'admin') {
      router.push('/admin/dashboard');
    }
  }, [loading, isAuthenticated, user, router]);

  if (loading || !isAuthenticated || user?.role !== 'customer') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  useEffect(() => {
    const load = async () => {
      try {
        const data = await ApiClient.getActiveOffers();
        setOffers(data.slice(0, 6));
      } catch (err) {
        console.error('Failed to load offers for customer panel', err);
      } finally {
        setOffersLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-card to-background py-10 px-4 md:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <Card className="p-8 card-elevated">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-coral to-sky flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gradient">Customer Panel</h1>
              <p className="text-muted-foreground">Welcome, {user.name}</p>
            </div>
          </div>

          <p className="text-muted-foreground mb-6">
            Explore available offers and make your next booking from here.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={() => router.push('/')} className="btn-vibrant gap-2">
              <ShoppingBag className="w-4 h-4" />
              Browse Offers
            </Button>
            <Button onClick={handleLogout} variant="outline" className="gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </Card>

        <div className="max-w-6xl mx-auto mt-8">
          <h2 className="text-2xl font-bold mb-4">Recommended Offers</h2>
          {offersLoading ? (
            <p className="text-muted-foreground">Loading offers...</p>
          ) : offers.length === 0 ? (
            <p className="text-muted-foreground">No offers available right now.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.map(o => (
                <PublicOfferCard key={o.id} offer={o} onBook={() => router.push(`/offers/${o.id}`)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

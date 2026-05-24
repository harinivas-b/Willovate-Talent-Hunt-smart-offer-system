'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { Offer, Business, BusinessType } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { Search, Filter, Zap } from 'lucide-react';
import PublicOfferCard from '@/components/public/offer-card';
import PublicNavbar from '@/components/public/navbar';
import PublicFooter from '@/components/public/footer';

const BUSINESS_TYPES: BusinessType[] = ['Restaurant', 'Gym', 'Salon', 'Clinic', 'Coaching', 'Turf', 'Other'];

export default function HomePage() {
  const router = useRouter();
  const [offers, setOffers] = useState<Array<Offer & { business: Business; availableSlots: number }>>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBusinessType, setSelectedBusinessType] = useState<BusinessType | ''>('');
  const [priceRange, setPriceRange] = useState<{ min: number | ''; max: number | '' }>({ min: '', max: '' });
  const [availableOnly, setAvailableOnly] = useState(false);

  useEffect(() => {
    loadOffers();
  }, [selectedBusinessType, priceRange, availableOnly]);

  const loadOffers = async () => {
    try {
      const data = await ApiClient.getActiveOffers({
        businessType: selectedBusinessType || undefined,
        minPrice: typeof priceRange.min === 'number' ? priceRange.min : undefined,
        maxPrice: typeof priceRange.max === 'number' ? priceRange.max : undefined,
        availableOnly,
      });

      let filtered = data;
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = data.filter(o =>
          o.title.toLowerCase().includes(term) ||
          o.description.toLowerCase().includes(term) ||
          o.business.name.toLowerCase().includes(term)
        );
      }

      setOffers(filtered);
    } catch (error) {
      console.error('Failed to load offers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadOffers();
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <PublicNavbar />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-background via-card to-background">
          {/* Hero Section */}
          <div className="relative overflow-hidden pt-20 pb-16 px-4 md:px-8">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-20 w-96 h-96 bg-coral opacity-10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 right-20 w-96 h-96 bg-sky opacity-10 rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-coral/10 border border-coral/30 rounded-full px-4 py-2 mb-6">
                <Zap className="w-4 h-4 text-coral" />
                <span className="text-coral font-semibold text-sm">Discover Amazing Deals</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">
                Limited-Time Offers
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Book your favorite services at unbeatable prices. From restaurants to gyms, find the best deals near you.
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-7xl mx-auto mb-12">
              <div className="relative">
                <Search className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search offers, businesses, categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 py-3 text-base"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="max-w-7xl mx-auto">
              <Card className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Business Type</label>
                    <select
                      value={selectedBusinessType}
                      onChange={(e) => setSelectedBusinessType(e.target.value as BusinessType | '')}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
                    >
                      <option value="">All Types</option>
                      {BUSINESS_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Max Price (₹)</label>
                    <Input
                      type="number"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value === '' ? '' : parseInt(e.target.value) })}
                      min="0"
                      max="100000"
                      step="100"
                    />
                  </div>

                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={availableOnly}
                        onChange={(e) => setAvailableOnly(e.target.checked)}
                        className="w-4 h-4 rounded border-border"
                      />
                      <span className="text-sm font-medium">Available Only</span>
                    </label>
                  </div>

                  <div className="flex items-end">
                    <Button
                      onClick={loadOffers}
                      className="w-full gap-2"
                      style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                    >
                      <Filter className="w-4 h-4" />
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Offers Grid */}
          <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Loading offers...</p>
                </div>
              </div>
            ) : offers.length === 0 ? (
              <Card className="p-20 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">No Offers Found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search terms to find more offers.
                </p>
                <Button onClick={loadOffers}>
                  Clear Filters
                </Button>
              </Card>
            ) : (
              <div>
                <p className="text-muted-foreground mb-6">
                  Found <span className="font-bold text-coral">{offers.length}</span> amazing offers for you
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {offers.map((offer) => (
                    <PublicOfferCard
                      key={offer.id}
                      offer={offer}
                      onBook={() => router.push(`/offers/${offer.id}`)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

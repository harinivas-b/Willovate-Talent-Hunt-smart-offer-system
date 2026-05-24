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

const BUSINESS_TYPES: BusinessType[] = ['Restaurant', 'Gym', 'Salon', 'Clinic', 'Coaching', 'Turf', 'Other'];

export default function HomePage() {
  const router = useRouter();
  const [offers, setOffers] = useState<Array<Offer & { business: Business; availableSlots: number }>>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBusinessType, setSelectedBusinessType] = useState<BusinessType | ''>('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [priceRange, setPriceRange] = useState<{ min: number | ''; max: number | '' }>({ min: '', max: '' });
  const [availableOnly, setAvailableOnly] = useState(false);
  const [apiReturned, setApiReturned] = useState<number | null>(null);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBusinessType('');
    setSelectedCategory('');
    setSelectedDate('');
    setPriceRange({ min: '', max: '' });
    setAvailableOnly(false);
  };

  const categories = React.useMemo(() => {
    return Array.from(new Set(offers.map(offer => offer.category))).sort();
  }, [offers]);

  useEffect(() => {
    loadOffers();
  }, [selectedBusinessType, selectedCategory, selectedDate, priceRange, availableOnly]);

  const loadOffers = async () => {
    try {
      const data = await ApiClient.getActiveOffers({
        businessType: selectedBusinessType || undefined,
        category: selectedCategory || undefined,
        date: selectedDate || undefined,
        minPrice: typeof priceRange.min === 'number' ? priceRange.min : undefined,
        maxPrice: typeof priceRange.max === 'number' ? priceRange.max : undefined,
        availableOnly,
      });

      setApiReturned(data.length);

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
    <div className="bg-gradient-to-b from-background via-card to-background min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 pb-16 px-4 md:px-8">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-20 w-96 h-96 bg-coral opacity-10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-sky opacity-10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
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
          <Card className="p-6 card-elevated">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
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
                <label className="block text-sm font-medium mb-2">Category</label>
                <Input
                  placeholder="e.g. Fitness"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  list="offer-categories"
                />
                <datalist id="offer-categories">
                  {categories.map(category => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Date</label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Min Price (₹)</label>
                <Input
                  type="number"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value === '' ? '' : parseInt(e.target.value) })}
                  min="0"
                  max="100000"
                  step="100"
                />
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
                  className="w-full btn-vibrant gap-2"
                >
                  <Filter className="w-4 h-4" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </Card>
          {apiReturned !== null && (
            <p className="text-sm text-muted-foreground mt-2">API returned: {apiReturned} offers</p>
          )}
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
          <Card className="p-20 card-elevated text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No Offers Found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or search terms to find more offers.
            </p>
            <Button onClick={resetFilters} className="btn-vibrant">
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
  );
}

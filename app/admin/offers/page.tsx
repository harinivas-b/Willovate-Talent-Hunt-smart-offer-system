'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { Offer, OfferStatus } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Plus, Search, Filter } from 'lucide-react';
import OfferCard from '@/components/admin/offer-card';
import { Input } from '@/components/ui/input';
import QRCodeModal from '@/components/shared/qr-code-modal';

export default function OffersPage() {
  const router = useRouter();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<OfferStatus | ''>('');
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedOfferForQR, setSelectedOfferForQR] = useState<Offer | null>(null);

  useEffect(() => {
    loadOffers();
  }, []);

  const loadOffers = async () => {
    try {
      const businessId = localStorage.getItem('businessId') || '1';
      const data = await ApiClient.getOffers(businessId, {
        status: statusFilter || undefined,
        searchTerm: searchTerm || undefined,
      });
      setOffers(data);
    } catch (error) {
      console.error('Failed to load offers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOffers();
  }, [searchTerm, statusFilter]);

  const handleDeleteOffer = async (offerId: string) => {
    if (confirm('Are you sure you want to delete this offer?')) {
      try {
        await ApiClient.deleteOffer(offerId);
        setOffers(offers.filter(o => o.id !== offerId));
      } catch (error) {
        console.error('Failed to delete offer:', error);
      }
    }
  };

  const handleShowQR = (offer: Offer) => {
    setSelectedOfferForQR(offer);
    setShowQRModal(true);
  };

  return (
    <div className="p-8 space-y-6 bg-gradient-to-br from-background via-card to-background min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gradient mb-2">Manage Offers</h1>
          <p className="text-muted-foreground">Create and manage your limited-time offers</p>
        </div>
        <Button
          onClick={() => router.push('/admin/offers/create')}
          className="btn-vibrant gap-2 self-start"
        >
          <Plus className="w-4 h-4" />
          New Offer
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4 card-elevated">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search offers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as OfferStatus | '')}
            className="px-4 py-2 border border-border rounded-lg bg-card text-foreground"
          >
            <option value="">All Status</option>
            <option value="Draft">Draft</option>
            <option value="Active">Active</option>
            <option value="Paused">Paused</option>
            <option value="Expired">Expired</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </Card>

      {/* Offers Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading offers...</p>
          </div>
        </div>
      ) : offers.length === 0 ? (
        <Card className="p-12 card-elevated text-center">
          <p className="text-muted-foreground mb-4">No offers found</p>
          <Button
            onClick={() => router.push('/admin/offers/create')}
            className="btn-vibrant gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Your First Offer
          </Button>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                onDelete={() => handleDeleteOffer(offer.id)}
                onEdit={() => router.push(`/admin/offers/${offer.id}/edit`)}
                onShowQR={() => handleShowQR(offer)}
              />
            ))}
          </div>

          {showQRModal && selectedOfferForQR && (
            <QRCodeModal
              offerId={selectedOfferForQR.id}
              offerTitle={selectedOfferForQR.title}
              onClose={() => {
                setShowQRModal(false);
                setSelectedOfferForQR(null);
              }}
            />
          )}
        </>
      )}
    </div>
  );
}

import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Offer } from '@/lib/types';
import { Edit, Trash2, Calendar, DollarSign, QrCode } from 'lucide-react';

interface OfferCardProps {
  offer: Offer;
  onEdit: () => void;
  onDelete: () => void;
  onShowQR?: () => void;
}

export default function OfferCard({ offer, onEdit, onDelete, onShowQR }: OfferCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      case 'Paused':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Expired':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const discountPercentage = Math.round(
    ((offer.originalPrice - offer.offerPrice) / offer.originalPrice) * 100
  );

  return (
    <Card className="overflow-hidden card-elevated hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-coral to-sky p-4 relative overflow-hidden">
        <div className="absolute -top-8 -right-8 w-20 h-20 bg-white/10 rounded-full blur-2xl"></div>
        <div className="relative z-10">
          <h3 className="text-lg font-bold text-white truncate">{offer.title}</h3>
          <p className="text-white/80 text-sm line-clamp-1">{offer.category}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Status Badge */}
        <div className="flex justify-between items-start">
          <Badge className={`${getStatusColor(offer.status)}`}>
            {offer.status}
          </Badge>
          <span className="text-2xl font-bold text-coral">
            {discountPercentage}%
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {offer.description}
        </p>

        {/* Pricing */}
        <div className="grid grid-cols-2 gap-4 py-3 border-y border-border">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Original Price</p>
            <p className="text-lg font-semibold text-foreground line-through opacity-60">
              ₹{offer.originalPrice}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Offer Price</p>
            <p className="text-lg font-bold text-coral">
              ₹{offer.offerPrice}
            </p>
          </div>
        </div>

        {/* Date and Time */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-foreground">{offer.startDate} to {offer.endDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <span className="text-foreground">{offer.startTime} - {offer.endTime}</span>
          </div>
        </div>

        {/* Capacity */}
        <div className="bg-muted/30 p-3 rounded-lg">
          <p className="text-xs text-muted-foreground mb-1">Total Capacity</p>
          <p className="text-sm font-semibold text-foreground">
            {offer.totalCapacity} seats
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2 flex-wrap">
          <Button
            onClick={onEdit}
            variant="outline"
            size="sm"
            className="flex-1 text-coral border-coral hover:bg-coral/10 min-w-[80px]"
          >
            <Edit className="w-4 h-4 mr-1" />
            Edit
          </Button>
          {onShowQR && (
            <Button
              onClick={onShowQR}
              variant="outline"
              size="sm"
              className="flex-1 text-purple border-purple hover:bg-purple/10 min-w-[80px]"
            >
              <QrCode className="w-4 h-4 mr-1" />
              QR
            </Button>
          )}
          <Button
            onClick={onDelete}
            variant="outline"
            size="sm"
            className="flex-1 text-red-600 border-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 min-w-[80px]"
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
}

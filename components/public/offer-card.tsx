import React, { useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Offer, Business } from '@/lib/types';
import { MapPin, Clock, Users, TrendingDown, Calendar } from 'lucide-react';
import CountdownTimer from '@/components/shared/countdown-timer';

interface PublicOfferCardProps {
  offer: Offer & { business: Business; availableSlots: number };
  onBook: () => void;
}

export default function PublicOfferCard({ offer, onBook }: PublicOfferCardProps) {
  const discount = Math.round(((offer.originalPrice - offer.offerPrice) / offer.originalPrice) * 100);

  const daysLeft = useMemo(() => {
    const endDate = new Date(offer.endDate);
    const today = new Date();
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, [offer.endDate]);

  const isExpiringSoon = daysLeft <= 3 && daysLeft > 0;

  return (
    <Card className="overflow-hidden card-elevated hover:shadow-2xl transition-all duration-300 group h-full flex flex-col">
      {/* Image/Header */}
      <div className="relative h-40 bg-gradient-to-r from-coral to-sky overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent"></div>
        <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
        </div>

        {/* Discount Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white dark:bg-navy rounded-full p-3 shadow-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-coral">{discount}%</div>
              <div className="text-xs font-semibold text-muted-foreground">OFF</div>
            </div>
          </div>
        </div>

        {/* Expiry Alert */}
        {isExpiringSoon && (
          <div className="absolute top-4 left-4 z-10">
            <Badge className="bg-red-500 text-white animate-pulse">
              Expires in {daysLeft} days
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 space-y-4">
        {/* Countdown Timer */}
        <div className="mb-2">
          <CountdownTimer expiryDate={offer.endDate} className="text-sm" />
        </div>

        {/* Title and Business */}
        <div>
          <h3 className="text-lg font-bold text-foreground line-clamp-2 mb-1">
            {offer.title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-coral" />
            <span className="line-clamp-1">{offer.business.name}</span>
          </div>
        </div>

        {/* Category Badge */}
        <Badge variant="outline" className="w-fit text-xs">
          {offer.business.type}
        </Badge>

        {/* Price Section */}
        <div className="bg-muted/30 rounded-lg p-3 space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-coral">₹{offer.offerPrice}</span>
            <span className="text-sm text-muted-foreground line-through">₹{offer.originalPrice}</span>
          </div>
          <p className="text-xs text-muted-foreground">Save ₹{offer.originalPrice - offer.offerPrice}</p>
        </div>

        {/* Info Row */}
        <div className="flex items-center justify-between text-xs text-muted-foreground py-2 border-y border-border">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-sky" />
            <span>{offer.startTime} - {offer.endTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-purple" />
            <span>{offer.availableSlots} slots</span>
          </div>
        </div>

        {/* Expiry */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="w-3.5 h-3.5 text-gold" />
          <span>Valid until {offer.endDate}</span>
        </div>

        {/* CTA Button */}
        <Button
          onClick={onBook}
          className="w-full btn-vibrant mt-auto font-semibold transform group-hover:scale-105 transition-transform"
        >
          Book Now
        </Button>
      </div>
    </Card>
  );
}

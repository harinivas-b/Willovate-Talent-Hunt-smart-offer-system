'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, User } from 'lucide-react';

interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewsSectionProps {
  offerId: string;
  averageRating?: number;
  totalReviews?: number;
  reviews?: Review[];
}

export default function ReviewsSection({
  offerId,
  averageRating = 4.5,
  totalReviews = 24,
  reviews = [
    {
      id: '1',
      customerName: 'Amit K.',
      rating: 5,
      comment: 'Excellent offer! Very seamless booking experience.',
      date: '2 days ago',
    },
    {
      id: '2',
      customerName: 'Priya S.',
      rating: 5,
      comment: 'Great service and amazing value for money!',
      date: '1 week ago',
    },
    {
      id: '3',
      customerName: 'Rajesh P.',
      rating: 4,
      comment: 'Good experience overall. Slots were easy to book.',
      date: '2 weeks ago',
    },
  ],
}: ReviewsSectionProps) {
  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.round(rating)
                ? 'fill-gold text-gold'
                : 'text-muted-foreground'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <Card className="p-6 card-elevated">
      <div className="space-y-6">
        {/* Rating Summary */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-foreground">Customer Reviews</h2>

          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-coral">{averageRating}</div>
              <div className="flex justify-center mt-1">
                {renderStars(averageRating)}
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Based on {totalReviews} reviews
              </p>
            </div>

            <div className="flex-1">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center gap-2 py-1">
                  <span className="text-sm text-muted-foreground w-12">{star} star</span>
                  <div className="h-2 bg-muted rounded-full flex-1 max-w-xs">
                    <div
                      className="h-full bg-gold rounded-full"
                      style={{
                        width: `${star === 5 ? 70 : star === 4 ? 20 : 10}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-muted-foreground w-8">
                    {star === 5 ? 17 : star === 4 ? 5 : 2}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="border-t border-border pt-6 space-y-4">
          <h3 className="font-semibold text-foreground">Recent Reviews</h3>

          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-4 border border-border rounded-lg hover:bg-muted/20 transition"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-coral to-sky flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{review.customerName}</p>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                </div>
                {renderStars(review.rating)}
              </div>

              <p className="text-sm text-muted-foreground ml-13">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

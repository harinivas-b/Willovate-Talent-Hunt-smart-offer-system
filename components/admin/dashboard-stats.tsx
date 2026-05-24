import React from 'react';
import { Card } from '@/components/ui/card';
import { DashboardSummary } from '@/lib/types';
import { BarChart3, Zap, Users, TrendingUp, Calendar, Percent } from 'lucide-react';

interface DashboardStatsProps {
  summary: DashboardSummary;
}

export default function DashboardStats({ summary }: DashboardStatsProps) {
  const stats = [
    {
      label: 'Total Offers',
      value: summary.totalOffers,
      icon: Zap,
      color: 'from-coral to-coral-light',
      bgColor: 'bg-coral/10',
    },
    {
      label: 'Active Offers',
      value: summary.activeOffers,
      icon: TrendingUp,
      color: 'from-sky to-sky-light',
      bgColor: 'bg-sky/10',
    },
    {
      label: 'Total Bookings',
      value: summary.totalBookings,
      icon: Users,
      color: 'from-purple to-purple',
      bgColor: 'bg-purple/10',
    },
    {
      label: "Today's Bookings",
      value: summary.todayBookings,
      icon: Calendar,
      color: 'from-gold to-gold',
      bgColor: 'bg-gold/10',
    },
    {
      label: 'Booked Seats',
      value: `${summary.bookedSeats}/${summary.totalCapacity}`,
      icon: BarChart3,
      color: 'from-neon-green to-aqua',
      bgColor: 'bg-neon-green/10',
    },
    {
      label: 'Conversion Rate',
      value: `${summary.conversionRate}%`,
      icon: Percent,
      color: 'from-coral-light to-sky-light',
      bgColor: 'bg-accent/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card
            key={index}
            className={`p-6 card-elevated hover:scale-105 transition-transform duration-200 overflow-hidden relative ${stat.bgColor}`}
          >
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br opacity-10 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                <div className={`p-2.5 bg-gradient-to-br ${stat.color} rounded-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <div className="mt-4 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${stat.color}`}
                  style={{ width: `${Math.min((index + 1) * 20, 100)}%` }}
                ></div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

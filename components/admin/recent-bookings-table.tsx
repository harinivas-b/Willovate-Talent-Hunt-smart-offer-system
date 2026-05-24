import React from 'react';
import { DashboardBooking } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
import Link from 'next/link';

interface RecentBookingsTableProps {
  bookings: DashboardBooking[];
}

export default function RecentBookingsTable({ bookings }: RecentBookingsTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Customer Name</th>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Offer</th>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Slot Time</th>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">People</th>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
            <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-8 text-center text-muted-foreground">
                No bookings yet
              </td>
            </tr>
          ) : (
            bookings.map((booking) => (
              <tr key={booking.id} className="border-b border-border hover:bg-muted/30 transition">
                <td className="py-4 px-4">
                  <div>
                    <p className="font-medium text-foreground">{booking.customerName}</p>
                    <p className="text-xs text-muted-foreground">{booking.customerPhone}</p>
                  </div>
                </td>
                <td className="py-4 px-4 text-foreground">{booking.offerTitle}</td>
                <td className="py-4 px-4 text-foreground">{booking.slotTime}</td>
                <td className="py-4 px-4 text-foreground font-semibold">{booking.peopleCount}</td>
                <td className="py-4 px-4">
                  <Badge className={`${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </Badge>
                </td>
                <td className="py-4 px-4">
                  <Link href={`/admin/bookings/${booking.id}`}>
                    <Button variant="ghost" size="sm" className="text-coral hover:bg-coral/10">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

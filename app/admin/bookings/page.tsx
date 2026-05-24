'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { Booking, BookingStatus, Offer } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Eye, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Papa from 'papaparse';

export default function BookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<BookingStatus | ''>('');

  useEffect(() => {
    loadBookings();
  }, [statusFilter]);

  const loadBookings = async () => {
    try {
      const businessId = localStorage.getItem('businessId') || '1';
      const offersData = await ApiClient.getOffers(businessId);
      setOffers(offersData);

      const bookingsData = await ApiClient.getBookings(undefined, {
        status: statusFilter || undefined,
      });
      setBookings(bookingsData);
    } catch (error) {
      console.error('Failed to load bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const csvData = bookings.map(booking => {
      const offer = offers.find(o => o.id === booking.offerId);
      return {
        'Booking Reference': booking.bookingReference,
        'Customer Name': booking.customerName,
        'Phone': booking.customerPhone,
        'Email': booking.customerEmail || '-',
        'Offer': offer?.title || 'N/A',
        'People Count': booking.peopleCount,
        'Status': booking.status,
        'Special Note': booking.specialNote || '-',
        'Booked On': new Date(booking.createdAt).toLocaleDateString(),
      };
    });

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const handleStatusChange = async (bookingId: string, newStatus: BookingStatus) => {
    try {
      await ApiClient.updateBookingStatus(bookingId, newStatus);
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    } catch (error) {
      console.error('Failed to update booking status:', error);
    }
  };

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
      case 'NoShow':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8 space-y-6 bg-gradient-to-br from-background via-card to-background min-h-screen">
      {/* Header */}
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold mb-2">Manage Bookings</h1>
          <p className="text-muted-foreground">View and manage all customer bookings</p>
        </div>
        <Button
          onClick={exportToCSV}
          className="gap-2"
          style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
        >
          <Download className="w-4 h-4" />
          Export to CSV
        </Button>
      </div>

      {/* Filter */}
      <Card className="p-4 card-elevated">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as BookingStatus | '')}
          className="px-4 py-2 border border-border rounded-lg bg-card text-foreground"
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Completed">Completed</option>
          <option value="NoShow">No Show</option>
        </select>
      </Card>

      {/* Bookings Table */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading bookings...</p>
          </div>
        </div>
      ) : bookings.length === 0 ? (
        <Card className="p-12 card-elevated text-center">
          <p className="text-muted-foreground">No bookings found</p>
        </Card>
      ) : (
        <Card className="card-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Reference</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Customer</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Offer</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">People</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => {
                  const offer = offers.find(o => o.id === booking.offerId);
                  return (
                    <tr key={booking.id} className="border-b border-border hover:bg-muted/30 transition">
                      <td className="py-4 px-6">
                        <div className="font-semibold text-coral">{booking.bookingReference}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-medium text-foreground">{booking.customerName}</p>
                          <p className="text-xs text-muted-foreground">{booking.customerPhone}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-foreground">{offer?.title || 'Unknown'}</p>
                      </td>
                      <td className="py-4 px-6 font-semibold text-foreground">{booking.peopleCount}</td>
                      <td className="py-4 px-6">
                        <select
                          value={booking.status}
                          onChange={(e) => handleStatusChange(booking.id, e.target.value as BookingStatus)}
                          className={`px-3 py-1.5 rounded-md border-0 font-medium cursor-pointer ${getStatusColor(booking.status)}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Cancelled">Cancelled</option>
                          <option value="Completed">Completed</option>
                          <option value="NoShow">No Show</option>
                        </select>
                      </td>
                      <td className="py-4 px-6">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(`/admin/bookings/${booking.id}`)}
                          className="text-coral hover:bg-coral/10"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

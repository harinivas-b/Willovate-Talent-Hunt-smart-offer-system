'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, MessageSquare, Phone } from 'lucide-react';

interface Notification {
  id: string;
  bookingReference: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  type: 'email' | 'sms' | 'whatsapp';
  message: string;
  status: 'sent' | 'failed' | 'pending';
  timestamp: string;
}

export default function NotificationLog() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // Mock notifications data
    const mockNotifications: Notification[] = [
      {
        id: '1',
        bookingReference: 'BR12345678',
        customerName: 'John Doe',
        customerPhone: '+91 9876543210',
        customerEmail: 'john@example.com',
        type: 'email',
        message: 'Booking confirmation sent',
        status: 'sent',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: '2',
        bookingReference: 'BR12345679',
        customerName: 'Jane Smith',
        customerPhone: '+91 9876543211',
        type: 'sms',
        message: 'Booking reminder sent',
        status: 'sent',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: '3',
        bookingReference: 'BR12345680',
        customerName: 'Mike Johnson',
        customerPhone: '+91 9876543212',
        type: 'whatsapp',
        message: 'Booking offer details sent via WhatsApp',
        status: 'sent',
        timestamp: new Date(Date.now() - 10800000).toISOString(),
      },
    ];
    setNotifications(mockNotifications);
  }, []);

  const getIconByType = (type: string) => {
    switch (type) {
      case 'email':
        return <Mail className="w-4 h-4" />;
      case 'sms':
        return <Phone className="w-4 h-4" />;
      case 'whatsapp':
        return <MessageSquare className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);

    if (hours < 1) {
      return 'just now';
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <Card className="p-6 card-elevated">
      <h2 className="text-2xl font-bold mb-6">Notification Log</h2>

      {notifications.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No notifications yet</p>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/30 transition"
            >
              <div className="p-3 bg-muted rounded-lg">
                {getIconByType(notification.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-foreground">{notification.customerName}</p>
                  <Badge variant="outline" className="capitalize text-xs">
                    {notification.type}
                  </Badge>
                  <Badge className={`text-xs ${getStatusColor(notification.status)}`}>
                    {notification.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Booking: {notification.bookingReference} • {formatTime(notification.timestamp)}
                </p>
              </div>

              <div className="text-right text-xs text-muted-foreground">
                {notification.type === 'email'
                  ? notification.customerEmail
                  : notification.customerPhone}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

interface WaitlistEntry {
  id: string;
  customerName: string;
  customerPhone: string;
  slotId: string;
  position: number;
  joinedAt: string;
  status: 'waiting' | 'notified' | 'expired';
}

interface WaitlistManagementProps {
  waitlistEntries: WaitlistEntry[];
  onRemove: (id: string) => void;
  onNotify: (id: string) => void;
}

export default function WaitlistManagement({
  waitlistEntries,
  onRemove,
  onNotify,
}: WaitlistManagementProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handleNotify = async (id: string) => {
    setLoading(id);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      onNotify(id);
    } finally {
      setLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'notified':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'expired':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (waitlistEntries.length === 0) {
    return (
      <Card className="p-8 text-center">
        <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-muted-foreground">No one on the waitlist</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Clock className="w-5 h-5 text-coral" />
        <h3 className="text-lg font-semibold">Waitlist ({waitlistEntries.length})</h3>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {waitlistEntries.map((entry, index) => (
          <Card key={entry.id} className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-coral/20 text-coral font-semibold text-sm">
                {entry.position}
              </div>
              <div className="flex-1">
                <p className="font-medium">{entry.customerName}</p>
                <p className="text-sm text-muted-foreground">{entry.customerPhone}</p>
              </div>
              <Badge className={getStatusColor(entry.status)}>
                {entry.status === 'waiting' && <Clock className="w-3 h-3 mr-1" />}
                {entry.status === 'notified' && <CheckCircle className="w-3 h-3 mr-1" />}
                {entry.status === 'expired' && <AlertCircle className="w-3 h-3 mr-1" />}
                {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
              </Badge>
            </div>

            <div className="flex gap-2 ml-4">
              {entry.status === 'waiting' && (
                <Button
                  onClick={() => handleNotify(entry.id)}
                  disabled={loading === entry.id}
                  size="sm"
                  className="gap-1"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                >
                  {loading === entry.id ? 'Notifying...' : 'Notify'}
                </Button>
              )}
              <Button
                onClick={() => onRemove(entry.id)}
                variant="outline"
                size="sm"
                className="text-red-600 border-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-4 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <p className="text-sm text-blue-900 dark:text-blue-200">
          <strong>Tip:</strong> When a slot becomes available, notify waitlist customers automatically or manually.
        </p>
      </Card>
    </div>
  );
}

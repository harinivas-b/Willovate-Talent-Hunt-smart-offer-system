'use client';

import React, { useEffect, useState } from 'react';
import { ApiClient } from '@/lib/api-client';
import { Business, BusinessType } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';

const BUSINESS_TYPES: BusinessType[] = ['Restaurant', 'Gym', 'Salon', 'Clinic', 'Coaching', 'Turf', 'Other'];

export default function BusinessProfilePage() {
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<Partial<Business>>({});

  useEffect(() => {
    loadBusiness();
  }, []);

  const loadBusiness = async () => {
    try {
      const data = await ApiClient.getBusiness();
      setBusiness(data);
      if (data) {
        setFormData(data);
      } else {
        // Initialize with empty form
        setFormData({
          name: '',
          type: 'Restaurant',
          ownerName: '',
          phone: '',
          email: '',
          address: '',
          city: '',
          openingTime: '09:00',
          closingTime: '21:00',
        });
      }
    } catch (error) {
      console.error('Failed to load business:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (business) {
        const updated = await ApiClient.updateBusiness(business.id, formData);
        setBusiness(updated);
      } else {
        const created = await ApiClient.createBusiness(formData as Omit<Business, 'id' | 'createdAt'>);
        setBusiness(created);
        localStorage.setItem('businessId', created.id);
      }
      alert('Business profile saved successfully!');
    } catch (error) {
      console.error('Failed to save business:', error);
      alert('Failed to save business profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-coral border-t-sky rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6 bg-gradient-to-br from-background via-card to-background min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gradient mb-2">Business Profile</h1>
        <p className="text-muted-foreground">Manage your business information</p>
      </div>

      {/* Form */}
      <Card className="p-8 card-elevated">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Business Name</label>
                <Input
                  name="name"
                  value={formData.name || ''}
                  onChange={handleChange}
                  placeholder="Your Business Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Business Type</label>
                <select
                  name="type"
                  value={formData.type || 'Restaurant'}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input"
                >
                  {BUSINESS_TYPES.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Owner Name</label>
                <Input
                  name="ownerName"
                  value={formData.ownerName || ''}
                  onChange={handleChange}
                  placeholder="Owner Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleChange}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <Input
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleChange}
                  placeholder="+91 XXXXXXXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">City</label>
                <Input
                  name="city"
                  value={formData.city || ''}
                  onChange={handleChange}
                  placeholder="City"
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="border-t border-border pt-8">
            <h2 className="text-2xl font-bold mb-6">Address</h2>
            <div>
              <label className="block text-sm font-medium mb-2">Full Address</label>
              <Input
                name="address"
                value={formData.address || ''}
                onChange={handleChange}
                placeholder="Street address, building, etc."
              />
            </div>
          </div>

          {/* Operating Hours */}
          <div className="border-t border-border pt-8">
            <h2 className="text-2xl font-bold mb-6">Operating Hours</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Opening Time</label>
                <Input
                  type="time"
                  name="openingTime"
                  value={formData.openingTime || '09:00'}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Closing Time</label>
                <Input
                  type="time"
                  name="closingTime"
                  value={formData.closingTime || '21:00'}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="border-t border-border pt-8 flex gap-4 justify-end">
            <Button type="button" variant="outline" onClick={() => loadBusiness()}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving} className="btn-vibrant gap-2">
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Plus, X } from 'lucide-react';

interface OfferFormProps {
  onSubmit: (data: any) => Promise<void>;
  loading?: boolean;
  initialData?: any;
}

export default function OfferForm({ onSubmit, loading = false, initialData }: OfferFormProps) {
  const [formData, setFormData] = useState(initialData || {
    title: '',
    description: '',
    category: '',
    originalPrice: 500,
    offerPrice: 99,
    discountPercentage: 0,
    startDate: '',
    endDate: '',
    startTime: '10:00',
    endTime: '12:00',
    totalCapacity: 20,
    maxBookingPerCustomer: 1,
    termsAndConditions: '',
    slots: [{ slotDate: '', startTime: '10:00', endTime: '12:00', capacity: 20 }],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const numValue = ['originalPrice', 'offerPrice', 'totalCapacity', 'maxBookingPerCustomer'].includes(name)
      ? parseFloat(value) || 0
      : value;

    setFormData(prev => {
      const updated = { ...prev, [name]: numValue };

      // Calculate discount percentage
      if (name === 'originalPrice' || name === 'offerPrice') {
        updated.discountPercentage = Math.round(
          ((updated.originalPrice - updated.offerPrice) / updated.originalPrice) * 100
        );
      }

      return updated;
    });

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSlotChange = (index: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      slots: prev.slots.map((slot, i) =>
        i === index ? { ...slot, [field]: value } : slot
      ),
    }));
  };

  const addSlot = () => {
    setFormData(prev => ({
      ...prev,
      slots: [
        ...prev.slots,
        { slotDate: '', startTime: '10:00', endTime: '12:00', capacity: 20 },
      ],
    }));
  };

  const removeSlot = (index: number) => {
    setFormData(prev => ({
      ...prev,
      slots: prev.slots.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (formData.originalPrice <= 0) newErrors.originalPrice = 'Original price must be greater than 0';
    if (formData.offerPrice <= 0) newErrors.offerPrice = 'Offer price must be greater than 0';
    if (formData.offerPrice >= formData.originalPrice) {
      newErrors.offerPrice = 'Offer price must be less than original price';
    }
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    if (formData.startDate > formData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }
    if (formData.totalCapacity <= 0) newErrors.totalCapacity = 'Capacity must be greater than 0';
    if (formData.maxBookingPerCustomer <= 0) newErrors.maxBookingPerCustomer = 'Max booking must be greater than 0';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <Card className="p-8 card-elevated">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-coral text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
            Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Offer Title *</label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Afternoon Gym Trial"
                className={errors.title ? 'border-red-500' : ''}
              />
              {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category *</label>
              <Input
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Fitness, Dining, Wellness"
                className={errors.category ? 'border-red-500' : ''}
              />
              {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your offer in detail..."
                rows={4}
                className={`w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground ${
                  errors.description ? 'border-red-500' : ''
                }`}
              />
              {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="border-t border-border pt-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-sky text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
            Pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Original Price (₹) *</label>
              <Input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleChange}
                min="0"
                step="1"
                className={errors.originalPrice ? 'border-red-500' : ''}
              />
              {errors.originalPrice && <p className="text-red-500 text-sm mt-1">{errors.originalPrice}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Offer Price (₹) *</label>
              <Input
                type="number"
                name="offerPrice"
                value={formData.offerPrice}
                onChange={handleChange}
                min="0"
                step="1"
                className={errors.offerPrice ? 'border-red-500' : ''}
              />
              {errors.offerPrice && <p className="text-red-500 text-sm mt-1">{errors.offerPrice}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Discount %</label>
              <div className="px-3 py-2 border border-border rounded-lg bg-muted text-foreground font-semibold">
                {formData.discountPercentage}%
              </div>
            </div>
          </div>
        </div>

        {/* Date & Time */}
        <div className="border-t border-border pt-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-purple text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
            Date & Time
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Start Date *</label>
              <Input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className={errors.startDate ? 'border-red-500' : ''}
              />
              {errors.startDate && <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">End Date *</label>
              <Input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className={errors.endDate ? 'border-red-500' : ''}
              />
              {errors.endDate && <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Start Time</label>
              <Input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">End Time</label>
              <Input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Capacity */}
        <div className="border-t border-border pt-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-neon-green text-black rounded-full flex items-center justify-center text-sm font-bold">4</span>
            Capacity & Booking
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Total Capacity *</label>
              <Input
                type="number"
                name="totalCapacity"
                value={formData.totalCapacity}
                onChange={handleChange}
                min="1"
                step="1"
                className={errors.totalCapacity ? 'border-red-500' : ''}
              />
              {errors.totalCapacity && <p className="text-red-500 text-sm mt-1">{errors.totalCapacity}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Max Booking per Customer *</label>
              <Input
                type="number"
                name="maxBookingPerCustomer"
                value={formData.maxBookingPerCustomer}
                onChange={handleChange}
                min="1"
                step="1"
                className={errors.maxBookingPerCustomer ? 'border-red-500' : ''}
              />
              {errors.maxBookingPerCustomer && <p className="text-red-500 text-sm mt-1">{errors.maxBookingPerCustomer}</p>}
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className="border-t border-border pt-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-coral-light text-white rounded-full flex items-center justify-center text-sm font-bold">5</span>
            Terms & Conditions
          </h2>
          <textarea
            name="termsAndConditions"
            value={formData.termsAndConditions}
            onChange={handleChange}
            placeholder="Enter any terms and conditions for this offer..."
            rows={4}
            className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
          />
        </div>

        {/* Submit */}
        <div className="border-t border-border pt-8 flex gap-4 justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => window.history.back()}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="btn-vibrant gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating...
              </>
            ) : (
              'Create Offer'
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Zap, Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function PublicNavbar() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center group-hover:shadow-lg transition" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)' }}>
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl hidden sm:inline" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>SmartOffer</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-coral transition font-medium">
              Browse Offers
            </Link>
            <Link href="/bookings" className="text-foreground hover:text-coral transition font-medium">
              My Bookings
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 hover:bg-muted rounded-lg transition"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}

            <Button
              onClick={() => router.push('/login')}
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Admin Login
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border space-y-2">
            <Link href="/" className="block px-4 py-2 hover:bg-muted rounded-lg transition">
              Browse Offers
            </Link>
            <Link href="/bookings" className="block px-4 py-2 hover:bg-muted rounded-lg transition">
              My Bookings
            </Link>
            <Button onClick={() => router.push('/login')} className="w-full btn-vibrant">
              Admin Login
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}

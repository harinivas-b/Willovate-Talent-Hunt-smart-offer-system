import React from 'react';
import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function PublicFooter() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-coral to-sky rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl">SmartOffer</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Book and manage limited-time offers for your favorite businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-coral transition">Browse Offers</Link></li>
              <li><Link href="/bookings" className="text-muted-foreground hover:text-coral transition">My Bookings</Link></li>
              <li><Link href="/login" className="text-muted-foreground hover:text-coral transition">Admin Login</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:support@smartoffer.com" className="text-muted-foreground hover:text-coral transition">Contact Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-coral transition">FAQ</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-coral transition">Terms of Service</a></li>
            </ul>
          </div>

          {/* Business */}
          <div>
            <h3 className="font-semibold mb-4">For Businesses</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/login" className="text-muted-foreground hover:text-coral transition">Partner Login</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-coral transition">Partner Program</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-coral transition">Pricing</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; 2026 SmartOffer. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-coral transition">Privacy Policy</a>
            <a href="#" className="hover:text-coral transition">Terms of Service</a>
            <a href="#" className="hover:text-coral transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

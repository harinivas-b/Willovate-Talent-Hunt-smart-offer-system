'use client';

import React, { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, X } from 'lucide-react';

interface QRCodeModalProps {
  offerId: string;
  offerTitle: string;
  onClose: () => void;
}

export default function QRCodeModal({ offerId, offerTitle, onClose }: QRCodeModalProps) {
  const qrRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const canvas = qrRef.current?.querySelector('canvas') as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `${offerTitle}-qr.png`;
      link.click();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="p-8 max-w-sm w-full card-elevated relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Offer QR Code</h2>
          <p className="text-muted-foreground">{offerTitle}</p>

          <div
            ref={qrRef}
            className="flex justify-center p-4 bg-white rounded-lg"
          >
            <QRCodeCanvas
              value={`${window.location.origin}/offers/${offerId}`}
              size={256}
              level="H"
              includeMargin={true}
            />
          </div>

          <p className="text-sm text-muted-foreground">
            Share this QR code with customers to let them scan and book
          </p>

          <Button
            onClick={handleDownload}
            className="w-full btn-vibrant gap-2"
          >
            <Download className="w-4 h-4" />
            Download QR Code
          </Button>

          <Button
            onClick={onClose}
            variant="outline"
            className="w-full"
          >
            Close
          </Button>
        </div>
      </Card>
    </div>
  );
}

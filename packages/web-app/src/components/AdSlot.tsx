import { useEffect, useRef } from 'react';
import { useAnalytics } from '../hooks/useAnalytics';

interface AdSlotProps {
  slot: string;
  format?: 'horizontal' | 'vertical' | 'rectangle' | 'responsive';
  className?: string;
}

export default function AdSlot({ slot, format = 'responsive', className = '' }: AdSlotProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const { track } = useAnalytics();
  const hasTrackedImpression = useRef(false);
  const hasAdSense = !!import.meta.env.VITE_ADSENSE_CLIENT_ID;

  useEffect(() => {
    // Check if user is premium (no ads)
    const isPremium = localStorage.getItem('isPremium') === 'true';
    if (isPremium || !hasAdSense) return;

    // Load AdSense script
    const loadAd = () => {
      try {
        if (window.adsbygoogle && adRef.current) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          
          // Track impression
          if (!hasTrackedImpression.current) {
            track('ad_impression', { slot, format, page: window.location.pathname });
            hasTrackedImpression.current = true;
          }
        }
      } catch (error) {
        console.error('AdSense error:', error);
      }
    };

    // Intersection Observer for lazy loading
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadAd();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (adRef.current) {
      observer.observe(adRef.current);
    }

    return () => observer.disconnect();
  }, [slot, format, track, hasAdSense]);

  const formatClass = {
    horizontal: 'h-24',
    vertical: 'w-40 h-96',
    rectangle: 'w-80 h-64',
    responsive: 'w-full h-auto',
  }[format];

  // Show placeholder if AdSense not configured
  if (!hasAdSense) {
    return (
      <div
        className={`ad-slot ${formatClass} ${className} glass rounded-xl overflow-hidden flex flex-col items-center justify-center p-6 text-center`}
      >
        <div className="text-4xl mb-3">📺</div>
        <p className="text-sm font-medium mb-1">Advertisement</p>
        <p className="text-xs text-muted-text">Placeholder ad - AdSense not configured</p>
        <p className="text-xs text-muted-text mt-2">Format: {format}</p>
      </div>
    );
  }

  return (
    <div
      ref={adRef}
      className={`ad-slot ${formatClass} ${className} bg-ad-bg border border-ad-border rounded-xl overflow-hidden flex items-center justify-center`}
      onClick={() => track('ad_click', { slot, format, page: window.location.pathname })}
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={import.meta.env.VITE_ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format === 'responsive' ? 'auto' : undefined}
        data-full-width-responsive={format === 'responsive' ? 'true' : undefined}
      />
    </div>
  );
}

// Extend Window type for AdSense
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

import { useEffect, useState } from 'react';
import { track } from '@watchnext/shared';

export function useAdBlocker() {
  const [isBlocked, setIsBlocked] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const detectAdBlocker = async () => {
      try {
        // Method 1: Try to load AdSense script
        const script = document.createElement('script');
        script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
        script.async = true;
        
        const loadPromise = new Promise((resolve, reject) => {
          script.onload = () => resolve(true);
          script.onerror = () => reject(false);
          setTimeout(() => reject(false), 3000); // Timeout after 3s
        });

        document.head.appendChild(script);
        await loadPromise;

        // Method 2: Check if ad container is hidden
        const testAd = document.createElement('div');
        testAd.className = 'adsbygoogle';
        testAd.style.cssText = 'width: 1px; height: 1px; position: absolute; left: -9999px;';
        document.body.appendChild(testAd);

        await new Promise(resolve => setTimeout(resolve, 100));

        const isHidden = testAd.offsetHeight === 0 || 
                        window.getComputedStyle(testAd).display === 'none';

        document.body.removeChild(testAd);

        if (isHidden) {
          setIsBlocked(true);
          track('adblocker_detected');
        }
      } catch (error) {
        setIsBlocked(true);
        track('adblocker_detected');
      } finally {
        setIsChecking(false);
      }
    };

    // Check if user is premium (skip detection)
    const isPremium = localStorage.getItem('isPremium') === 'true';
    if (isPremium) {
      setIsChecking(false);
      return;
    }

    detectAdBlocker();
  }, []);

  return { isBlocked, isChecking };
}

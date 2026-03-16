'use client';

import Script from 'next/script';
import { createContext, useContext, useCallback, useState, useEffect } from 'react';

interface RecaptchaContextValue {
  getToken: (action?: string) => Promise<string | null>;
  isReady: boolean;
}

const RecaptchaContext = createContext<RecaptchaContextValue | null>(null);

export function useRecaptcha(): RecaptchaContextValue {
  const context = useContext(RecaptchaContext);
  if (!context) {
    return {
      getToken: async () => null,
      isReady: false,
    };
  }
  return context;
}

export function RecaptchaProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [siteKey, setSiteKey] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/recaptcha-config')
      .then((res) => res.json())
      .then((data) => data.siteKey && setSiteKey(data.siteKey))
      .catch(() => {});
  }, []);

  const getToken = useCallback(
    async (action = 'submit'): Promise<string | null> => {
      if (!siteKey) {
        return null;
      }

      if (!isReady || typeof window === 'undefined' || !window.grecaptcha) {
        return null;
      }

      try {
        const token = await window.grecaptcha.execute(siteKey, { action });
        return token;
      } catch (err) {
        console.error('reCAPTCHA execute error:', err);
        return null;
      }
    },
    [siteKey, isReady]
  );

  const value: RecaptchaContextValue = {
    getToken: siteKey ? getToken : async () => null,
    isReady: !!siteKey && isReady,
  };

  return (
    <RecaptchaContext.Provider value={value}>
      {siteKey && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${siteKey}`}
          strategy="afterInteractive"
          onLoad={() => setIsReady(true)}
        />
      )}
      {children}
    </RecaptchaContext.Provider>
  );
}

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

'use client';

import { useEffect, useRef } from 'react';

export default function TrustIndexReviews() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if script is already loaded
    const existingScript = document.querySelector('script[src*="trustindex.io"]');

    const loadScript = () => {
      if (containerRef.current && !existingScript) {
        // Create and inject the TrustIndex script directly
        const script = document.createElement('script');
        script.defer = true;
        script.async = true;
        // Replace with your specific TrustIndex widget ID
        script.src = 'https://cdn.trustindex.io/loader.js?fd754fd679ad143d43161abfba3';

        // Append script to the container
        containerRef.current.appendChild(script);

        console.log('TrustIndex script loaded in container');
      }
    };

    // Load script after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', loadScript);
    } else {
      loadScript();
    }

    return () => {
      document.removeEventListener('DOMContentLoaded', loadScript);
    };
  }, []);

  return (
    <div
      className="w-full bg-white pt-8 sm:pt-10 pb-8 sm:pb-10 overflow-hidden"
      style={{
        width: '100%',
        backgroundColor: '#ffffff'
      }}
    >
      <style jsx global>{`
        .ti-widget,
        .ti-widget-container,
        .ti-header,
        .ti-footer,
        .ti-base-container {
          background-color: #ffffff !important;
          background: #ffffff !important;
          margin-bottom: 0 !important;
          padding-bottom: 0 !important;
        }
        /* Target the specific black bar if it's a border or pseudo-element */
        [class*="ti-"] {
          border-color: #ffffff !important;
        }
      `}</style>
      <div
        ref={containerRef}
        className="w-full min-h-[100px] bg-white"
      />
    </div>
  );
}

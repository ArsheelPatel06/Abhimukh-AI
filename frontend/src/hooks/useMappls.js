/**
 * useMappls.js
 * -------------
 * A custom hook to dynamically inject the MapmyIndia (Mappls) JS API script.
 */
import { useState, useEffect } from 'react';

const MAPPLS_SCRIPT_ID = 'mappls-script';

export function useMappls(token) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      setError(new Error('MapmyIndia token is missing.'));
      return;
    }

    // If script is already loaded and window.mappls object exists
    if (window.mappls && document.getElementById(MAPPLS_SCRIPT_ID)) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.id = MAPPLS_SCRIPT_ID;
    script.src = `https://apis.mappls.com/advancedmaps/api/${token}/map_sdk?layer=vector&v=3.0`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      // Small timeout to ensure Mappls object initialized itself completely
      setTimeout(() => {
        setIsLoaded(true);
      }, 50);
    };

    script.onerror = () => {
      setError(new Error('Failed to load MapmyIndia SDK.'));
    };

    document.head.appendChild(script);

    // We do NOT remove the script on unmount because 
    // Mappls creates global objects and tearing it down safely is complex.
  }, [token]);

  return { isLoaded, error };
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(action: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;

  if (window.gtag) {
    window.gtag("event", action, params);
  } else if (window.dataLayer) {
    window.dataLayer.push({
      event: action,
      ...params,
    });
  }
}

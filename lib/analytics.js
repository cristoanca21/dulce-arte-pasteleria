// Utilidad ligera para seguimiento de comportamiento de usuario y Google Analytics
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-DULCEARTE13';

// Registro de eventos en Google Analytics y fallback local para auditoría
export const trackEvent = (action, category, label, value) => {
  if (typeof window !== 'undefined') {
    // 1. Google Analytics gtag event si está configurado
    if (window.gtag) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value,
      });
    }

    // 2. Registro de comportamiento en consola y sesión local para auditoría
    const eventLog = {
      timestamp: new Date().toISOString(),
      action,
      category,
      label,
      value
    };
    
    try {
      const existingLogs = JSON.parse(sessionStorage.getItem('dulce_arte_analytics') || '[]');
      existingLogs.push(eventLog);
      sessionStorage.setItem('dulce_arte_analytics', JSON.stringify(existingLogs.slice(-50)));
    } catch (e) {}

    console.log(`[Analytics Event] ${category} -> ${action}:`, label);
  }
};

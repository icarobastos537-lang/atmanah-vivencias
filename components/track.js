// Eventos de conversão enviados direto ao Google Analytics 4 (G-E6CW8GBDDJ) via window.gtag.
// Seguro em qualquer ambiente: só envia se a tag estiver carregada.
export function trackEvent(name, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}

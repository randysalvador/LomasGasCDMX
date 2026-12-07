// Conversiones de Google Ads. Llena las etiquetas cuando tengas la cuenta:
// ID de Ads en index.html (AW-XXXXXXXXX) y aquí la etiqueta de cada conversión.
const CONVERSIONS = {
  call: '', // p. ej. 'AW-XXXXXXXXX/abcDEF123'
  whatsapp: '',
}

export function trackClick(kind) {
  const sendTo = CONVERSIONS[kind]
  if (typeof window.gtag === 'function') {
    window.gtag('event', `click_${kind}`, { event_category: 'contacto' })
    if (sendTo) window.gtag('event', 'conversion', { send_to: sendTo })
  }
}

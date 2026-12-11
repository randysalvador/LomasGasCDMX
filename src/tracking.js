// Conversiones de Google Ads (cuenta 200-648-7452). La etiqueta de Google está
// en index.html. Llamar y WhatsApp cuentan como la conversión "Contacto".
const CONTACTO = 'AW-18628315787/kLaaCKbf8skdEIuV1rJF'
const CONVERSIONS = {
  call: CONTACTO,
  whatsapp: CONTACTO,
}

export function trackClick(kind) {
  const sendTo = CONVERSIONS[kind]
  if (typeof window.gtag === 'function') {
    window.gtag('event', `click_${kind}`, { event_category: 'contacto' })
    if (sendTo) window.gtag('event', 'conversion', { send_to: sendTo })
  }
}

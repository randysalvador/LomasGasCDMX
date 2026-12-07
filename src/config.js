// Datos del negocio. Cambia aquí y se actualiza toda la página.
export const BUSINESS = {
  name: 'Lomas Gas',
  tagline: 'Gas LP a domicilio en la Ciudad de México',
  // Número mostrado y número internacional (México +52) para tel: y wa.me
  phoneDisplay: '55 8288 0404',
  phoneE164: '+525582880404',
  whatsapp: '525582880404',
  whatsappMessage: 'Hola Lomas Gas, quiero pedir gas LP a domicilio.',
  facebookUrl: 'https://www.facebook.com/search/top?q=Lomas%20Gas',
  city: 'Ciudad de México',
}

export const telHref = `tel:${BUSINESS.phoneE164}`
export const waHref = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
  BUSINESS.whatsappMessage,
)}`

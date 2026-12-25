// Datos del negocio. Cambia aquí y se actualiza toda la página.
export const BUSINESS = {
  name: 'Lomas Gas',
  tagline: 'Gas LP estacionario a domicilio en la Ciudad de México',
  // Número mostrado y número internacional (México +52) para tel: y wa.me
  phoneDisplay: '55 5508 0374',
  phoneE164: '+525555080374',
  // Segunda línea solo para llamadas
  phone2Display: '55 5008 1210',
  phone2E164: '+525550081210',
  whatsapp: '525555080374',
  whatsappMessage: 'Hola Lomas Gas, quiero pedir gas LP estacionario a domicilio.',
  facebookUrl: 'https://www.facebook.com/search/top?q=Lomas%20Gas',
  city: 'Ciudad de México',
  email: 'lomasgas.com@gmail.com',
  // Zonas donde damos servicio. Agrega más aquí cuando crezca la zona.
  serviceAreas: ['Benito Juárez', 'Cuauhtémoc', 'Polanco', 'Coyoacán', 'Tlalpan'],
}

// "A, B y C"
export const zonesText = new Intl.ListFormat('es', { type: 'conjunction' }).format(BUSINESS.serviceAreas)

export const telHref = `tel:${BUSINESS.phoneE164}`
export const tel2Href = `tel:${BUSINESS.phone2E164}`
export const waHref = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
  BUSINESS.whatsappMessage,
)}`

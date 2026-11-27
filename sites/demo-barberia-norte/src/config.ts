/**
 * Configuración del cliente.
 * Todo lo que cambia de un negocio a otro vive acá: marca, contacto, horarios.
 * Los datos son ficticios: la demo nunca usa un negocio real de Santa Fe.
 */
export const site = {
  name: 'Norte · Barbería',
  tagline: 'Barbería de oficio en el centro de Santa Fe. Turnos con atención personal.',
  url: 'https://demo-barberia-norte.pages.dev',

  address: 'San Martín 1234, Santa Fe',
  addressShort: 'San Martín 1234',

  // Número ficticio. Se reemplaza por el del cliente al publicar.
  // Los espacios son no separables para que el teléfono no se corte en dos líneas.
  phoneDisplay: '+54\u00A0342\u00A0555\u00A00100',
  phoneRaw: '+543425550100',
  whatsapp: '5493425550100',

  hours: [
    { days: 'Martes a sábado', time: '10:00 a 20:00' },
    { days: 'Lunes y domingo', time: 'Cerrado' },
  ],
};

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  'Hola, quiero pedir un turno.',
)}`;

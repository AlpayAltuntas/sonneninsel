/**
 * Single source of truth for business facts.
 *
 * Every value marked PLACEHOLDER is invented for the draft and MUST be confirmed
 * by the client before launch (see plan.md, section 9).
 */

export type Day = 'mo' | 'di' | 'mi' | 'do' | 'fr' | 'sa' | 'so';
/** [open, close] in 24h "HH:MM", Europe/Berlin. Empty array = closed. */
export type Hours = Record<Day, [string, string][]>;

export const DAYS: Day[] = ['mo', 'di', 'mi', 'do', 'fr', 'sa', 'so'];

export const business = {
  name: 'Sonneninsel',
  tagline: 'Beauty · Sun · Kiosk',
  kioskName: 'Kiosk 61 To Go',

  address: {
    street: 'Neuenfelder Straße 91',
    postalCode: '21109',
    city: 'Hamburg',
    district: 'Wilhelmsburg',
    country: 'DE',
  },
  // Approximate; PLACEHOLDER until verified on the map.
  geo: { lat: 53.4935, lng: 9.9905 },

  // PLACEHOLDER: real numbers from the client.
  phone: { display: '040 000 000 00', href: 'tel:+494000000000' },
  whatsapp: { number: '4915100000000' },
  instagram: null as string | null, // PLACEHOLDER e.g. 'https://instagram.com/sonneninsel.hamburg'

  // PLACEHOLDER opening hours.
  hours: {
    studio: {
      mo: [['09:00', '20:00']],
      di: [['09:00', '20:00']],
      mi: [['09:00', '20:00']],
      do: [['09:00', '20:00']],
      fr: [['09:00', '20:00']],
      sa: [['10:00', '18:00']],
      so: [['11:00', '16:00']],
    } satisfies Hours,
    kiosk: {
      mo: [['06:30', '18:00']],
      di: [['06:30', '18:00']],
      mi: [['06:30', '18:00']],
      do: [['06:30', '18:00']],
      fr: [['06:30', '18:00']],
      sa: [['07:00', '14:00']],
      so: [['08:00', '13:00']],
    } satisfies Hours,
  },

  // PLACEHOLDER prices (EUR).
  prices: {
    sun: [
      { key: 'perMinute', price: 0.8, from: true },
      { key: 'card10', price: 70 },
      { key: 'monthly', price: 49 },
    ],
    kiosk: [
      { key: 'coffee', price: 2.2 },
      { key: 'cappuccino', price: 2.9 },
      { key: 'franzbroetchen', price: 2.4 },
      { key: 'brotchenKaese', price: 3.2 },
      { key: 'brotchenSchinken', price: 3.5 },
      { key: 'brotchenMett', price: 3.5 },
    ],
  },

  // PLACEHOLDER service list: client confirms what is offered.
  beauty: ['kosmetik', 'wimpern', 'brauen', 'manikuere', 'spraytan'],
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name}, ${business.address.street}, ${business.address.postalCode} ${business.address.city}`,
)}`;

export const whatsappUrl = (text: string) =>
  `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(text)}`;

export const formatPrice = (value: number, locale: string) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(value);

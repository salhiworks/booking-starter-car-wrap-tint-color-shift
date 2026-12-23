import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one vehicle in the studio. Tint, headlight film and an edge fix are whole jobs, with
 * their real length. A wrap or paint protection takes days, so what is booked is the consultation, never the wrap.
 */
export const sitePreset = {
  id: 'car-wrap-tint',
  label: 'Car Wrap & Window Tint',
  terminology: { customer: 'client', customers: 'clients', booking: 'appointment', bookings: 'appointments' },
  previewBusiness: {
    name: 'Overcoat Wraps',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(602) 555-0167', address: '2425 E Magnolia Street, Phoenix, AZ' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 1, start: '08:00', end: '17:00' },
    { weekday: 2, start: '08:00', end: '17:00' },
    { weekday: 3, start: '08:00', end: '17:00' },
    { weekday: 4, start: '08:00', end: '17:00' },
    { weekday: 5, start: '08:00', end: '17:00' },
    { weekday: 6, start: '08:00', end: '13:00' },
  ],
  services: [
    {
      name: 'Wrap Consultation',
      description: 'We check the paint, hold film against the car in daylight and measure it. You leave with a written quote and the dates. Good for: any full or partial wrap',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Paint Protection Consultation',
      description: 'Clear film for the parts that meet the gravel. We look at the front end with you and quote by the panel. Good for: new cars and freeway miles',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Window Tint, Two Front',
      description: 'Both front side windows, inside only, matched to the glass behind them. Good for: cars that left the factory half tinted',
      durationMinutes: 120,
      bufferAfterMinutes: 0,
      priceCents: 14000,
      priceFrom: true,
    },
    {
      name: 'Window Tint, Full Car',
      description: 'Every side window and the rear glass. The starting price is for a two-door. Good for: a car that lives outdoors',
      durationMinutes: 240,
      bufferAfterMinutes: 0,
      priceCents: 32000,
      priceFrom: true,
    },
    {
      name: 'Headlight Film',
      description: 'Clear or lightly smoked film over both headlights, cut to shape on the car. Good for: lenses that are still clear',
      durationMinutes: 90,
      bufferAfterMinutes: 0,
      priceCents: 11000,
      priceFrom: true,
    },
    {
      name: 'Wrap Check & Edge Fix',
      description: 'We go round every edge, seal what has lifted and tell you what can wait. Good for: a wrap with a corner coming up, ours or not',
      durationMinutes: 60,
      bufferAfterMinutes: 0,
      priceCents: 6000,
      priceFrom: false,
    },
  ],
} satisfies Preset;

/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the studio',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the studio',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the studio',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the studio’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'appointment',
  bookings: 'appointments',
  aBooking: 'an appointment',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Job', title: 'Choose the job' },
    time: { label: 'Day & time', title: 'Choose a day and time' },
    details: { label: 'Your details', title: 'You and the car' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the studio, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price. We confirm yours at the car, before any film is cut',
  freeNote: 'No charge, no deposit',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only used if we need to reach you about this appointment.',
  notesLabel: 'Make, model, year and color',
  notesHint: 'And what you have in mind. No card details, please.',

  /** Buttons. */
  confirmButton: 'Confirm my appointment',
  requestButton: 'Send my request',
  againButton: 'Book another appointment',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the studio checks the day',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the studio',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  const wait = pending ? ' Until we confirm it, this is a request, not a confirmed time.' : '';
  const name = serviceName.toLowerCase();
  if (name.includes('wrap consultation')) return `Bring the car as it is, and a picture of any color you keep going back to.${wait}`;
  if (name.includes('protection')) return `Bring the car as it is. Stone chips are part of the conversation.${wait}`;
  if (name.includes('tint')) return `Take out child seats and empty the door pockets. Afterwards the windows stay up until we say so.${wait}`;
  if (name.includes('headlight')) return `Film goes over clear lenses. If yours are yellow or cracked, call first.${wait}`;
  if (name.includes('edge')) return `Please don’t wash the car that morning. Water behind an edge has to dry first.${wait}`;
  return wait.trim();
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'look', label: 'We look first', test: /consult|inspection|quote/i },
  { id: 'visit', label: 'Done in one visit', test: /./ },
];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'side',
  picker: 'cards',
};

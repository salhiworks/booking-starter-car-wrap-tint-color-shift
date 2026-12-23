import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'car-wrap-tint-color-shift',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@overcoatwraps.example',
  referencePrefix: 'OW',
  sampleNotes: [
    'Thinking of Matte Sand. It’s a two-door, daily driver, parked outside.',
    'One corner of the hood is lifting. The wrap isn’t yours, hope that’s fine.',
    'Three small vans to look at eventually. I’ll bring one.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Marcus Delray', email: 'marcus.delray@example.com', phone: '(602) 555-0113' },
    { name: 'Priya Venkat', email: 'priya.venkat@example.com', phone: '(602) 555-0126' },
    { name: 'Cody Larkspur', email: 'cody.larkspur@example.com', phone: '(602) 555-0131' },
    { name: 'Elena Quijada', email: 'elena.quijada@example.com', phone: '(602) 555-0144' },
    { name: 'Theo Brandvold', email: 'theo.brandvold@example.com', phone: '(602) 555-0152' },
    { name: 'Jasmine Okoro', email: 'jasmine.okoro@example.com', phone: '(602) 555-0169' },
    { name: 'Ruben Salcido', email: 'ruben.salcido@example.com', phone: '(602) 555-0175' },
    { name: 'Hannah Pruitt', email: 'hannah.pruitt@example.com', phone: '(602) 555-0181' },
    { name: 'Wei-Lin Zhao', email: 'weilin.zhao@example.com', phone: '(602) 555-0188' },
    { name: 'Dale Funderburk', email: 'dale.funderburk@example.com', phone: '(602) 555-0197' },
  ],
};

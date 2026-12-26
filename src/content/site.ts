import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to emphasise them.';
const FINISH = [
  { value: 'satin', label: 'Satin' },
  { value: 'gloss', label: 'Gloss' },
  { value: 'matte', label: 'Matte' },
] as const;

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Overcoat', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'Also the first film: the color the car wears when the page opens. Text on it is chosen for you.', default: '#2fa39a' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The first thing visitors see: the car, a line of text, five films and the Book button.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'Short: it is set small, the car does the talking.', default: 'Keep the car. Change its coat.', maxLength: 60, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'Color wraps, paint protection and window tint in Phoenix. Try a film on this one first.', maxLength: 150, rows: 2 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a wrap consultation', maxLength: 28, required: true },
        { type: 'text', id: 'hero.service', label: 'What the main button books', help: 'The name of one of your services. Its length and price are shown beside it.', default: 'Wrap Consultation', maxLength: 60, required: true },
        { type: 'text', id: 'hero.next', label: 'What they leave with', default: 'You leave with a written quote.', maxLength: 44 },
        { type: 'image', id: 'hero.photo', label: 'Car', help: 'Your own photograph keeps its own color. The five films then change the page only.', default: { src: '/photos/car-1800.webp', alt: 'A low two-door coupe in a dark studio, nose to the left, under a row of white light frames', width: 1800, height: 1018 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'films',
      label: 'The five films',
      description: 'The films visitors can put on the car. The first one wears your brand colour. Leave a name empty to take a film away.',
      fields: [
        { type: 'text', id: 'film1.name', label: 'First film', default: 'Satin teal', maxLength: 18, required: true },
        { type: 'choice', id: 'film1.finish', label: 'First film: finish', default: 'satin', options: FINISH },
        { type: 'text', id: 'film2.name', label: 'Second film', default: 'Gloss burgundy', maxLength: 18 },
        { type: 'color', id: 'film2.color', label: 'Second film: color', default: '#6e1423' },
        { type: 'choice', id: 'film2.finish', label: 'Second film: finish', default: 'gloss', options: FINISH },
        { type: 'text', id: 'film3.name', label: 'Third film', default: 'Matte sand', maxLength: 18 },
        { type: 'color', id: 'film3.color', label: 'Third film: color', default: '#c9b08a' },
        { type: 'choice', id: 'film3.finish', label: 'Third film: finish', default: 'matte', options: FINISH },
        { type: 'text', id: 'film4.name', label: 'Fourth film', default: 'Pearl white', maxLength: 18 },
        { type: 'color', id: 'film4.color', label: 'Fourth film: color', default: '#f1efea' },
        { type: 'choice', id: 'film4.finish', label: 'Fourth film: finish', default: 'satin', options: FINISH },
        { type: 'text', id: 'film5.name', label: 'Fifth film', default: 'Liquid black', maxLength: 18 },
        { type: 'color', id: 'film5.color', label: 'Fifth film: color', default: '#101216' },
        { type: 'choice', id: 'film5.finish', label: 'Fifth film: finish', default: 'gloss', options: FINISH },
      ],
    },
    {
      id: 'finish',
      label: 'Finishes',
      description: 'One body panel in three finishes, always in the film the visitor has chosen.',
      fields: [
        { type: 'text', id: 'finish.title', label: 'Heading', help: EMPHASIS, default: 'One color, three ways to wear it.', maxLength: 60, required: true },
        { type: 'text', id: 'finish.gloss', label: 'Gloss', default: 'Reads as paint. Shows the sky, the street lights and every fingerprint.', maxLength: 120 },
        { type: 'text', id: 'finish.satin', label: 'Satin', default: 'Holds the light without the mirror. Kind to dust.', maxLength: 120 },
        { type: 'text', id: 'finish.matte', label: 'Matte', default: 'No reflection at all. Never polish it, never wax it.', maxLength: 120 },
        { type: 'image', id: 'finish.photoGloss', label: 'Panel in gloss', default: { src: '/photos/gloss-900.webp', alt: 'A car’s front fender and door in gloss film, with sharp lines of light', width: 900, height: 509 }, aspectRatio: 1.77 },
        { type: 'image', id: 'finish.photoSatin', label: 'Panel in satin', default: { src: '/photos/satin-900.webp', alt: 'The same panel in satin film, the lines of light now wide and soft', width: 900, height: 509 }, aspectRatio: 1.77 },
        { type: 'image', id: 'finish.photoMatte', label: 'Panel in matte', default: { src: '/photos/matte-900.webp', alt: 'The same panel in matte film, with no reflections', width: 900, height: 509 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'tint',
      label: 'Window tint',
      description: 'The view through a side window, with a slider for the shade.',
      fields: [
        { type: 'text', id: 'tint.title', label: 'Heading', help: EMPHASIS, default: 'The number is the light that still gets in.', maxLength: 70, required: true },
        {
          type: 'list', id: 'tint.shades', label: 'Shades', itemLabel: 'Shade', maxItems: 6,
          fields: [
            { type: 'text', id: 'percent', label: 'Percent', help: 'Only the number, from 1 to 100.', default: '', maxLength: 3, required: true },
            { type: 'text', id: 'says', label: 'What it looks like', default: '', maxLength: 90 },
          ],
          default: [
            { percent: '70', says: 'Looks like clean glass. You feel it more than you see it.' },
            { percent: '50', says: 'A light gray. Your friends will ask if you washed the car.' },
            { percent: '35', says: 'Dark enough to notice, light enough to wave through.' },
            { percent: '20', says: 'From outside, a shape instead of a face.' },
            { percent: '5', says: 'Limo dark. Reversing at night becomes a skill.' },
          ],
        },
        { type: 'longText', id: 'tint.law', label: 'About the legal limit', help: 'Give no figures unless you keep them up to date.', default: 'How dark you may go depends on the state and on the window. We check the limit where the car is registered before any film goes on, and we won’t go past it.', maxLength: 260, rows: 3 },
        { type: 'image', id: 'tint.photo', label: 'View through the window', default: { src: '/photos/window-1200.webp', alt: 'Saguaros and red hills in hard sun, seen through a car’s side window', width: 1200, height: 679 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'services',
      label: 'Prices',
      description: 'The text around your services. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'Short jobs have a price. Wraps get a quote.', maxLength: 80, required: true },
        { type: 'longText', id: 'services.quote', label: 'About a full wrap', default: 'A full wrap isn’t in this list because it takes days, and no two cars take the same. We measure yours, then you get a figure and dates in writing.', maxLength: 260, rows: 3 },
      ],
    },
    {
      id: 'wrap',
      label: 'How a wrap goes',
      description: 'A car being wrapped, day by day.',
      fields: [
        { type: 'text', id: 'wrap.title', label: 'Heading', help: EMPHASIS, default: 'How a wrap goes.', maxLength: 60, required: true },
        { type: 'text', id: 'wrap.note', label: 'Small note', default: 'A two-door, as an example. Your days are on your quote.', maxLength: 110 },
        {
          type: 'list', id: 'wrap.days', label: 'Days', itemLabel: 'Day', maxItems: 6,
          help: 'The car fills with film from the first day to the last.',
          fields: [
            { type: 'text', id: 'day', label: 'When', default: '', maxLength: 14, required: true },
            { type: 'text', id: 'title', label: 'What', default: '', maxLength: 30, required: true },
            { type: 'text', id: 'text', label: 'One or two lines', default: '', maxLength: 130 },
          ],
          default: [
            { day: 'Monday', title: 'Strip and clean', text: 'Badges, handles and trim come off. Wash, clay, alcohol, and a hard look at the paint.' },
            { day: 'Tuesday', title: 'Hood and front', text: 'The hood is the easy part. The bumper takes the rest of the day.' },
            { day: 'Wednesday', title: 'Doors and mirrors', text: 'Every panel gets its own piece, tucked round the edge. Mirrors are small and slow.' },
            { day: 'Thursday', title: 'Rear and roof line', text: 'Quarters, trunk, pillars. By evening it’s a different car.' },
            { day: 'Friday', title: 'Heat and daylight', text: 'Every edge is heated again, the trim goes back on, and we walk round it outside with you.' },
          ],
        },
        { type: 'image', id: 'wrap.photo', label: 'Car from the side', help: 'Your own photograph is shown as it is, without the day-by-day film.', default: { src: '/photos/side-1600.webp', alt: 'The same coupe from the side, half in its old silver paint and half in new film', width: 1600, height: 800 }, aspectRatio: 2 },
      ],
    },
    {
      id: 'care',
      label: 'Care',
      fields: [
        { type: 'text', id: 'care.title', label: 'Heading', help: EMPHASIS, default: 'Look after it like a good coat.', maxLength: 60, required: true },
        {
          type: 'list', id: 'care.items', label: 'Advice', itemLabel: 'Line', maxItems: 7,
          fields: [
            { type: 'text', id: 'when', label: 'What about', default: '', maxLength: 26, required: true },
            { type: 'text', id: 'text', label: 'Advice', default: '', maxLength: 130, required: true },
          ],
          default: [
            { when: 'The first week', text: 'Leave it dry. The edges are still settling.' },
            { when: 'Washing', text: 'By hand, or a touchless bay. Brushes find corners.' },
            { when: 'Bugs, birds, fuel', text: 'Off the same day, with water and something soft.' },
            { when: 'Phoenix', text: 'The hood and the roof take the sun. Shade does more than any spray.' },
            { when: 'A lifted corner', text: 'Don’t trim it. Book an edge fix while it’s small.' },
          ],
        },
        { type: 'image', id: 'care.photo', label: 'Hands at work', default: { src: '/photos/hands-800.webp', alt: 'Two hands pulling a sheet of film tight over a car’s hood and pressing it down with a felt-edged squeegee', width: 800, height: 476 }, aspectRatio: 1.68 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Asked at the counter', maxLength: 60, required: true },
        {
          type: 'list', id: 'questions.items', label: 'Questions', itemLabel: 'Question', maxItems: 10,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 80, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 320, rows: 3 },
          ],
          default: [
            { question: 'Can I book a full wrap here?', answer: 'You book the consultation. The wrap takes days, so its dates go on the quote once we’ve measured the car.' },
            { question: 'Will it hurt my paint?', answer: 'Sound factory paint is what the film is made for. Loose or resprayed paint can lift when it comes off, so we check first and tell you what we see.' },
            { question: 'How long does it last?', answer: 'Ask us beside the car. It depends on the film, the color and whether the car sleeps outside.' },
            { question: 'Only part of the car?', answer: 'A roof, a hood, two mirrors, a stripe. Say which when you book the consultation.' },
            { question: 'We run a few vans.', answer: 'Book one consultation and bring one van. We quote the rest from that.' },
            { question: 'Do I have to tell anyone about the new color?', answer: 'Ask your motor vehicle office and your insurer. Some want to know.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Bring it as it is.', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Dusty is fine. We look at the paint, hold film against it in daylight and write down what it takes.', maxLength: 240, rows: 3 },
        { type: 'image', id: 'book.photo', label: 'Car leaving', default: { src: '/photos/leaving-1800.webp', alt: 'The finished coupe from behind, facing an open roller door and an orange desert evening', width: 1800, height: 1018 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Pull up to the roller door.', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Dropping off', default: 'For tint and headlights, leave the car for the whole visit and come back when it’s done. Take out child seats and anything in the door pockets first.', maxLength: 320, rows: 3 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Color wraps, paint protection and window tint.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Overcoat Wraps · Car Wraps & Window Tint in Phoenix', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'Color wraps, paint protection film and window tint in Phoenix, AZ. Try five films on the car, see what each job costs and book a consultation or a tint visit.', maxLength: 170, required: true },
      ],
    },
  ],
});

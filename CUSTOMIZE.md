# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this car wrap & window tint website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Phoenix>
Spelling and currency: <e.g. en-US, USD>
Five films you really stock: name, color and finish: <e.g. Satin teal, #2FA39A, satin. The first one is also your brand color>
What you do in one visit, with its length and price: <e.g. two front windows, 2 hours, from $140>
What you only do after looking at the car: <e.g. full wraps, paint protection: a free 45-minute consultation>
How many days a typical wrap takes you, and what happens on each: <e.g. Monday to Friday for a two-door>
Your certificates, warranty and insurance, only if you have them: <e.g. the name of the film maker who trained you>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, what the main button books, what they leave with
   - The five films: first film, first film: finish, second film, second film: finish, third film, third film: finish, fourth film, fourth film: finish, fifth film, fifth film: finish
   - Finishes: heading, gloss, satin, matte
   - Window tint: heading, shades, about the legal limit
   - Prices: heading, about a full wrap
   - How a wrap goes: heading, small note, days
   - Care: heading, advice
   - Questions: heading, questions
   - Booking: heading, text
   - Visit: heading, dropping off
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- There are no reviews, awards, certified-installer badges, film brands, warranties, years or numbers of cars on this page, because the studio does not exist. Add only what you can prove: your film maker's certificate, your warranty and your insurance.
- A full wrap is never bookable. The page says that it takes days, that the consultation is what you book, and that the figure and dates come in writing.
- The page gives no legal figures for window tint. It says that the limit is checked where the car is registered and that the studio won't go past it. If you add figures, keep them right for your state.
- The five days, the care advice and every answer under “Asked at the counter” describe an imaginary studio and a two-door car. Read each one and keep only what is true of your work and your film.
- The page never says how many years a film lasts.
- The colors on the screen show how a finish behaves. They are not samples of a real film: the consultation is where people hold the film against the car.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The page and the booking window sort services by their names: names with “consult”, “inspection” or “quote” come first under We look first, and everything else is listed under Done in one visit. Services with “tint” in the name are also offered under the window, with the chosen shade as the start of the note. The button on the first screen and the next free time belong to the service named in Website → First screen. After booking, consultations, tint, headlights and edge fixes each get their own line about what to bring or empty.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Change the five films in Website → The five films. The first one takes your brand color from Website → Brand; leave a name empty to take a film away.
- A photograph of your own on the first screen keeps its own color. Take the sentence “Try a film on this one first” out of the introduction then.
- Check the shades and the sentence about the legal limit in Website → Window tint against what you offer.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.

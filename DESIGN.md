# Design: Color Shift

**The idea.** Change the color, change the site. One car stands in a dark studio. Choose one of five films and the car wears it in every photograph, and the page takes the film's color for its buttons, its marks and one whole section. The car is the headline, so the real headline is small.

**Who it is for.** People who love their car and people who run a few vans. The voice is somebody at the counter who has done this for a while: short, dry, practical. It says what fits in one visit, what takes days, and what has to be checked first.

## Color

| Name | Value | Where |
|---|---|---|
| Black | `#0b0c0e` | The page, the header, the booking window's head and summary |
| Graphite | `#1a1d21`, `#15181b` | The visit section, the booking window |
| Light | `#eceff1` | Type on black; the care and questions section; the Book button beside the films |
| The film | satin teal `#2fa39a` at first | Buttons, the chosen day, the price list from edge to edge. It is always the film on the car |

The other four films are gloss burgundy `#6e1423`, matte sand `#c9b08a`, pearl white `#f1efea` and liquid black `#101216`. Text on a film, and the film's own lighter and darker tones for small text, are worked out in `src/lib/accent.ts`, so any color an owner picks stays readable. The evening sky behind the roller door is the only other color on the page.

## Type

Michroma for headings, names of jobs and the wordmark: wide, square, one weight, never larger than 3.25rem (the heading of the prices) and never in capitals. Encode Sans for everything else, using its width axis: a little wide for things you press, normal for reading, thin and very large for prices and for the tint percentage. No labels over headings, no italics.

## Composition

- First screen: the car from edge to edge, two small lines at the top left, five films and Book as one row along the foot. The chosen film stands a little higher than the others.
- Finishes: one body panel cut into three by two slanted lines, like samples laid over each other. The cut has the same lean everywhere: the film on the window, the icon in the browser tab, the edge of the film as it is pulled.
- Tint: window, number and slider share one screen, so moving the slider always shows its result.
- Prices: the section floods with the film. A plain list, two groups, no cards.
- The wrap: the car from the side, five days under it. On phones the camera moves closer and follows the panel being wrapped, and the car stays in view while the days are read.
- Care and questions: the one light section, with a photograph that rises out of it into the black.
- Book: the finished car faces the open door. The words stand on the wall beside it, never on the sky.

## Signature

The film (`src/components/Film.tsx`, `src/lib/film.ts`). Choosing one pulls it across the car from left to right in a little over a second, with a slanted edge. It is never a color laid over a photograph. Each picture of the car exists as three layers, computed from the one photograph so that nothing can move:

1. **bare**: the photograph with the color taken off the body. Glass, tires, lamps, trim and the room keep their own color.
2. **film**: how much film shows at each point, in gray. This carries the folds and shadows, and the color's reflection on the wet floor.
3. **shine**: what the body mirrors. Gloss shows all of it, satin half, matte almost none.

The page puts a flat color between them, so a film is one color and one finish and an owner can name any color at all. With the film the car was photographed in, satin teal, the page shows the plain photograph and loads no layers until the page is quiet. The panel in the finishes section needs no layers: it is gray in the photographs, takes the color by multiplication, and a cut-out of the room (`room`) lies over it so that the wall is never tinted.

An owner's own photograph is shown as it is. The five films then change the page and not the car, and the first screen says "Chosen" where it said "On the car". The layers were computed by a script kept with the original pictures; it is not part of this project.

## Motion

The pull; the panels filling day by day; the phone camera moving along the car. Only transform and opacity move, and colors fade from one film to the next. Nothing waits for a scroll to appear. With reduced motion every one of these is an immediate change.

## Never

- Color a picture of the car with a blend over the whole photograph, or let the glass, tires, lamps or walls take the film.
- Show a badge, a make anybody could name, or a readable plate. In a new set of pictures it must be the same car every time.
- Let a full wrap look like something that fits in one booking. What is booked is the consultation.
- Print a legal figure for window tint. The rules differ by state and by window: the page says they are checked first.
- Say how many years a film lasts.
- Make the headline big, add rounded corners, shadows, icons, cards in a row, or sections that fade in.

## Review rounds

**Round 1** (1440, 390, 768, all five films, every wrap day at full size). The first screen held. Wrong: the studio behind the finishes panel turned teal with the film; the three separate pictures of a surface said the same thing three times; words lay over the hands photograph; teal light stayed on the squeegee under a red film; a kink in the sill between two wrapped panels. Changed: a cut-out of the room, traced along the panel's edge; one panel in three finishes; the photograph beside the text; stray teal turned gray; panel outlines moved onto the car's own gaps.

**Round 2** (phone menu, tablets at 820 and 1024, the booking window at every step, a short phone, the demo bar). Wrong: the tint slider was off the screen from the window it changes; on phones the side view was too small to see any work; the intro crossed a light tube on short phones; "Booka visit" in the header. Changed: window, number and slider composed as one; a camera that follows the work; a stronger fade; the label in one piece.

**Round 3** (whole page again, 1280 to 1920, a phone on its side, all films on every photograph, an owner's own color, long names, own photographs, booking switched off, reduced motion, keyboard). Wrong: "Window / Tint, Full Car" broke inside its name; on a phone lying on its side the words lay on the hood; "On the car" was untrue over an owner's own photograph, and its bright sky swallowed the intro; one link was slightly too small to tap. All corrected.

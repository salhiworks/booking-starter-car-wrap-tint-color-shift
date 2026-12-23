import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import { filmNote, useFilm } from '../lib/film';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { FilmPhoto } from './Film';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * #book: every Book button lands here while online booking is off, so the id, #book-title and <BookingFallback> stay.
 * The finished car leaves by the roller door, in the film the visitor chose.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const choice = useFilm();
  const ready = bookingReady(business, services);
  const b = business.status === 'ready' ? business.data : null;
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const next = useNextTime(b, service);
  const image = values['book.photo'];
  return (
    <section id="book" className="leave" aria-labelledby="book-title">
      {image && <FilmPhoto className="leave__car" image={image} name="leaving" sizes="100vw" small={{ name: 'leaving-phone', media: '(max-width: 767px)', sizes: '100vw' }} />}
      <div className="leave__words">
        <h2 id="book-title">
          <Emphasis text={values['book.title']} />
        </h2>
        {values['book.intro'] && <p>{values['book.intro']}</p>}
        {ready ? (
          <>
            {next && b && (
              <p className="leave__next">
                Next free consultation: <strong>{formatDate(next.date, b.locale, { weekday: 'long', day: 'numeric', month: 'long' })}, {formatClockTime(next.slot.time, b.locale)}</strong>
              </p>
            )}
            <a className="cta" href="#book" onClick={bookLink(onBook, service?.id, filmNote(choice))}>
              {values['hero.cta']}
            </a>
            <a className="leave__other" href="#book" onClick={bookLink(onBook)}>
              Book tint, headlights or an edge fix
            </a>
            {b && <p className="leave__last">{lastStep(b.policies.autoConfirm).text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}

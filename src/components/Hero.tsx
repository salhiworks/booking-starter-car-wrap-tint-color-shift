import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { filmNote, photoKey, useFilm } from '../lib/film';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { FilmPhoto } from './Film';
import { FilmChips } from './FilmChips';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** Keep in step with the preloads in index.html and the hero's media query in site.css. */
export const PORTRAIT = '(max-width: 899px) and (orientation: portrait)';

/** First screen: the car is the headline. Five films along the foot change the car, and the page with it. */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const choice = useFilm();
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const locale = business?.locale ?? 'en-US';
  // An owner's own photograph keeps its own color: the page changes with the film, the car does not, and the words say so.
  const wears = values['hero.photo']!.src === photoKey('car');
  return (
    <section id="top" className={`hero${wears ? '' : ' hero--own'}`} aria-labelledby="hero-title">
      <FilmPhoto className="hero__car" image={values['hero.photo']!} name="car" sizes="100vw" small={{ name: 'car-phone', media: PORTRAIT, sizes: '100vw' }} priority />
      <div className="hero__words">
        <h1 id="hero-title">
          <Emphasis text={values['hero.title']} />
        </h1>
        {values['hero.intro'] && <p>{values['hero.intro']}</p>}
      </div>
      <div className="hero__bar">
        <FilmChips look="bar" label={wears ? 'Put a film on the car' : 'Choose a film'} mark={wears ? 'On the car' : 'Chosen'} />
        <a className="hero__book" href="#book" onClick={bookLink(onBook, service?.id, filmNote(choice))}>
          <span className="hero__book-title">{values['hero.cta']}</span>
          <span className="hero__book-note">
            {service && (
              <>
                <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, locale).toLowerCase()}.{' '}
              </>
            )}
            <span className="hero__book-next">{values['hero.next']}</span>
          </span>
        </a>
      </div>
      <p className="sr-only" role="status">
        {choice.chosen ? `${choice.film.name} is ${wears ? 'on the car' : 'chosen'}.` : ''}
      </p>
    </section>
  );
}

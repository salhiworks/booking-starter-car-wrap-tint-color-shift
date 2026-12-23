import { Fragment } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { filmNote, useFilm } from '../lib/film';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groupOf, groups, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The price list, on a wall painted in the chosen film. Every price and length comes from the engine. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const note = filmNote(useFilm());
  return (
    <section id="prices" className="prices" aria-labelledby="prices-title">
      <div className="prices__head">
        <h2 id="prices-title">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.quote'] && <p>{values['services.quote']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load the prices just now.</p>
        </Notice>
      )}
      {services.status === 'ready' &&
        groups(services.data).map((g) => (
          <div className="prices__group" key={g.id}>
            {g.label && <h3>{g.label}</h3>}
            <ul role="list">
              {g.services.map((s) => {
                const price = priceTerms(s, locale);
                const { lead, goodFor } = splitDescription(s.description);
                return (
                  <li className="job" key={s.id}>
                    <h4>
                      {/* A long name breaks after its comma, never inside a part. */}
                      {s.name.split(/(?<=,) /).map((part, i) => (
                        <Fragment key={part}>
                          {i > 0 && ' '}
                          <span className="job__part">{part}</span>
                        </Fragment>
                      ))}
                    </h4>
                    <p className="job__text">
                      {lead}
                      {goodFor && <span> Good for {goodFor[0].toLowerCase() + goodFor.slice(1)}.</span>}
                    </p>
                    <p className="job__time">
                      <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                      <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                    </p>
                    <p className="job__price">
                      {price.kind === 'from' && <small>from </small>}
                      {price.amount}
                    </p>
                    <a className="job__book" href="#book" onClick={bookLink(onBook, s.id, groupOf(s) === 'look' ? note : undefined)}>
                      Book<span className="sr-only"> {s.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
    </section>
  );
}

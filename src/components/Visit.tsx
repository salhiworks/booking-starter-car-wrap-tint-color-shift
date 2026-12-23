import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** Address, hours and what to take out of the car. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="visit__where">
        <h2 id="visit-title">
          <Emphasis text={values['visit.title']} />
        </h2>
        <Contact business={business} />
      </div>
      <div className="visit__when">
        <OpenStatus opening={opening} />
        <Hours business={business} opening={opening} onRetry={onRetry} />
        {values['visit.note'] && <p className="visit__note">{values['visit.note']}</p>}
      </div>
    </section>
  );
}

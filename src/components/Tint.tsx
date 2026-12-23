import { useState } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { photoKey } from '../lib/film';
import type { Resource } from '../lib/resource';
import { priceLabel } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface TintProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** What a film that lets `percent` of the light through does to a picture on a screen (gamma 2.2). */
const veil = (percent: number) => 1 - (percent / 100) ** (1 / 2.2);

/** The desert through a side window, with a piece of film on the glass. The slider picks its shade. */
export function Tint({ values, services, business, onBook }: TintProps) {
  const shades = values['tint.shades'].map((s) => ({ percent: Math.min(100, Math.max(1, Number.parseInt(s.percent, 10) || 100)), says: s.says }));
  const [at, setAt] = useState(Math.min(2, shades.length - 1));
  const shade = shades[Math.min(at, shades.length - 1)];
  const image = values['tint.photo'];
  const locale = business?.locale ?? 'en-US';
  const jobs = services.status === 'ready' ? services.data.filter((s) => /tint/i.test(s.name)) : [];
  if (!shade || !image) return null;
  const phone = photoKey('window-phone');
  return (
    <section id="tint" className="tint" aria-labelledby="tint-title">
      <h2 id="tint-title">
        <Emphasis text={values['tint.title']} />
      </h2>
      <div className="tint__view">
        <Photo image={image} sizes="(max-width: 899px) 100vw, 71vw" small={phone ? { key: phone, media: '(max-width: 767px)', sizes: '100vw' } : undefined} />
        <span className="tint__film" style={{ opacity: veil(shade.percent) }} aria-hidden="true" />
        <span className="tint__tag tint__tag--bare" aria-hidden="true">Bare glass</span>
        <span className="tint__tag tint__tag--film" aria-hidden="true">With film</span>
      </div>
      <div className="tint__dial">
        <p className="tint__number" aria-hidden="true">
          {shade.percent}
          <small>%</small>
        </p>
        <p className="tint__says" role="status">{shade.says}</p>
      </div>
      {shades.length > 1 && (
        <div className="tint__slider">
          <input
            type="range"
            min={0}
            max={shades.length - 1}
            step={1}
            value={at}
            aria-label="Shade of the film"
            aria-valuetext={`${shade.percent} percent of the light gets in`}
            onChange={(e) => setAt(Number(e.target.value))}
          />
          <span className="tint__ticks" aria-hidden="true">
            {shades.map((s, i) => (
              <span key={s.percent} className={i === at ? 'is-at' : undefined}>{s.percent}</span>
            ))}
          </span>
        </div>
      )}
      <div className="tint__more">
        <p className="tint__law">{values['tint.law']}</p>
        {jobs.length > 0 && (
          <ul className="tint__jobs" role="list">
            {jobs.map((s) => (
              <li key={s.id}>
                <a href="#book" onClick={bookLink(onBook, s.id, `Shade I like: ${shade.percent}%, if it’s legal for my car`)}>
                  <span>Book {s.name}</span> <span>{priceLabel(s, locale)}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

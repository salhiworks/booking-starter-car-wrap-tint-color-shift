import { useState } from 'react';
import type { SiteValues } from '../lib/content';
import { photoKey, useFilm } from '../lib/film';
import { Emphasis } from './Emphasis';
import { FilmStack } from './Film';
import { Photo } from './Photo';

/** The paint the car came in with, before any film. */
const FACTORY = '#9a9fa4';
/** The panels in the order they are wrapped; each has its outline in site.css (.wrap__panel--…), cut along the car's own gaps. */
const PANELS = ['front', 'doors', 'rear'] as const;

const SIZES = '(max-width: 767px) 175vw, 100vw';

/** The car from the side, filling with film from the first day to the last. */
export function Wrap({ values }: { values: SiteValues }) {
  const { film } = useFilm();
  const days = values['wrap.days'];
  const [at, setAt] = useState(Math.min(1, days.length - 1));
  const [ready, setReady] = useState(false);
  const [onReady] = useState(() => () => setReady(true));
  const image = values['wrap.photo'];
  const bundled = image?.src === photoKey('side');
  // First day: nothing on the car yet. Last two days: everything is on.
  const done = days.length < 3 ? PANELS.length : Math.min(PANELS.length, Math.round((at / (days.length - 2)) * PANELS.length));
  // On a phone the picture is closer and follows the work (site.css, .wrap__stage).
  const view = !bundled || (at > 0 && at === days.length - 1) ? 'all' : (PANELS[Math.max(0, done - 1)] ?? 'front');
  return (
    <section id="wrap" className="wrap" aria-labelledby="wrap-title">
      <div className="wrap__head">
        <h2 id="wrap-title">
          <Emphasis text={values['wrap.title']} />
        </h2>
        {values['wrap.note'] && <p>{values['wrap.note']}</p>}
      </div>
      {image && (
        <div className="film wrap__car">
          <div className="wrap__stage" data-view={view}>
            <Photo image={image} sizes={SIZES} />
            {bundled && (
              <div className={`film__layers${ready ? ' is-on' : ''}`} aria-hidden="true">
                <FilmStack name="side" sizes={SIZES} finish={film.finish === 'matte' ? 'satin' : film.finish} onReady={onReady}>
                  <span className="film__sheet" style={{ background: FACTORY }} />
                  {[...PANELS].reverse().map((panel) => (
                    <span key={panel} className={`wrap__panel wrap__panel--${panel}${PANELS.indexOf(panel) < done ? ' is-on' : ''}`}>
                      <span className="wrap__sheet" style={{ background: film.color }} />
                    </span>
                  ))}
                </FilmStack>
              </div>
            )}
          </div>
        </div>
      )}
      <ol className="wrap__days" role="list">
        {days.map((d, i) => (
          <li key={`${d.day}${d.title}`} className={i === at ? 'is-at' : undefined}>
            <button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
              <span className="wrap__day">{d.day}</span>
              <span className="wrap__what">{d.title}</span>
            </button>
            <p>{d.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

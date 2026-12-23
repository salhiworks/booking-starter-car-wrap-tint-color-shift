import type { CSSProperties } from 'react';
import { accentTones } from '../lib/accent';
import { useFilm } from '../lib/film';

/** The five films as buttons. `bar` is the first screen's row; `dots` is the small set in the header and beside the finishes. `mark` is printed on the chosen chip. */
export function FilmChips({ look, label, mark }: { look: 'bar' | 'dots'; label: string; mark?: string }) {
  const { films, film, choose } = useFilm();
  return (
    <div className={`chips chips--${look}`} role="group" aria-label={label} style={{ '--n': films.length } as CSSProperties}>
      {films.map((f) => (
        <button
          key={f.id}
          type="button"
          className={`chip chip--${f.finish}`}
          aria-pressed={f.id === film.id}
          style={{ '--c': f.color, '--on-c': accentTones(f.color).on } as CSSProperties}
          onClick={() => choose(f.id)}
        >
          <span className="chip__face" aria-hidden="true" />
          <span className={look === 'bar' ? 'chip__name' : 'sr-only'}>{f.name}</span>
          {mark && f.id === film.id && (
            <span className="chip__on" aria-hidden="true">
              {mark}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

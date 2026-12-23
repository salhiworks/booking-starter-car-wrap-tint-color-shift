import { createContext, useContext } from 'react';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import type { SiteValues } from './content';

export type Finish = 'satin' | 'gloss' | 'matte';

export interface Film {
  id: string;
  name: string;
  finish: Finish;
  color: string;
}

/** How much of the mirrored light each finish keeps: the opacity of a picture's "shine" layer. */
export const SHINE: Record<Finish, number> = { gloss: 1, satin: 0.5, matte: 0.12 };

/** The film the car really wore in the photographs. With this film the page shows the photographs untouched. */
const PHOTOGRAPHED = { color: '#2fa39a', finish: 'satin' };
export const asPhotographed = (film: Film) => film.color.toLowerCase() === PHOTOGRAPHED.color && film.finish === PHOTOGRAPHED.finish;

/** The owner's films. The first one wears the brand colour; a film without a name is left out. */
export function filmsOf(values: SiteValues): Film[] {
  return [
    { id: 'film1', name: values['film1.name'], finish: values['film1.finish'], color: values['brand.accent'] },
    { id: 'film2', name: values['film2.name'], finish: values['film2.finish'], color: values['film2.color'] },
    { id: 'film3', name: values['film3.name'], finish: values['film3.finish'], color: values['film3.color'] },
    { id: 'film4', name: values['film4.name'], finish: values['film4.finish'], color: values['film4.color'] },
    { id: 'film5', name: values['film5.name'], finish: values['film5.finish'], color: values['film5.color'] },
  ].filter((f, i) => i === 0 || f.name.trim() !== '');
}

export interface FilmChoice {
  films: Film[];
  film: Film;
  /** True once the visitor has chosen a film: only then is it mentioned in the booking note. */
  chosen: boolean;
  choose: (id: string) => void;
}

export const FilmContext = createContext<FilmChoice | null>(null);

export function useFilm(): FilmChoice {
  const value = useContext(FilmContext);
  if (!value) throw new Error('useFilm needs <FilmContext>');
  return value;
}

/** The note a Book link brings along once a film was chosen on the page. */
export const filmNote = ({ chosen, film }: FilmChoice) => (chosen ? `Film I like: ${film.name}` : undefined);

/** The key in PHOTO_VARIANTS of one of the site's own pictures ("car", "car-bare", "car-phone-film"), or undefined. */
export function photoKey(name: string): string | undefined {
  const start = `/photos/${name}-`;
  return Object.keys(PHOTO_VARIANTS).find((key) => key.startsWith(start) && /^\d+\.webp$/.test(key.slice(start.length)));
}

import type { SiteValues } from '../lib/content';
import { photoKey, useFilm } from '../lib/film';
import type { Finish } from '../lib/film';
import { Emphasis } from './Emphasis';
import { FilmChips } from './FilmChips';
import { Photo } from './Photo';
import { PHOTO_VARIANTS } from '../content/photoVariants';

/** The dark studio behind the panel, cut out along the panel's edge: the film colours the car, never the room. */
function Room() {
  const key = photoKey('room');
  const v = key && PHOTO_VARIANTS[key];
  if (!v) return null;
  return (
    <picture>
      <source type="image/avif" srcSet={v.avif} sizes="100vw" />
      <source type="image/webp" srcSet={v.webp} sizes="100vw" />
      <img className="finish__room" src={key} alt="" width={v.width} height={v.height} loading="lazy" decoding="async" />
    </picture>
  );
}

/** One body panel, cut into gloss, satin and matte. The photographs are grey; the chosen film colours them (site.css). */
export function Finishes({ values }: { values: SiteValues }) {
  const { film } = useFilm();
  const parts: { id: Finish; label: string; text: string; image: SiteValues['finish.photoGloss'] }[] = [
    { id: 'gloss', label: 'Gloss', text: values['finish.gloss'], image: values['finish.photoGloss'] },
    { id: 'satin', label: 'Satin', text: values['finish.satin'], image: values['finish.photoSatin'] },
    { id: 'matte', label: 'Matte', text: values['finish.matte'], image: values['finish.photoMatte'] },
  ];
  // An owner's own photographs are shown as they are, without the page's colour.
  const ours = (src: string) => src.startsWith('/photos/');
  return (
    <section id="finish" className="finish" aria-labelledby="finish-title">
      <div className="finish__head">
        <h2 id="finish-title">
          <Emphasis text={values['finish.title']} />
        </h2>
        <div className="finish__pick">
          <span aria-hidden="true">{film.name}</span>
          <FilmChips look="dots" label="Change the color of the panel" />
        </div>
      </div>
      <div className="finish__set">
        {parts.map((p) => (
          <div className={`finish__one finish__one--${p.id}`} key={p.id}>
            {p.image && (
              <div className={`finish__pic${ours(p.image.src) ? ' finish__pic--tinted' : ''}`}>
                <Photo image={p.image} sizes="100vw" />
                {ours(p.image.src) && <Room />}
              </div>
            )}
            <div className="finish__text">
              <h3>{p.label}</h3>
              <p>{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

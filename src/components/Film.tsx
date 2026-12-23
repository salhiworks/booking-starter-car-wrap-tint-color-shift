import { useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import { asPhotographed, photoKey, SHINE, useFilm } from '../lib/film';
import type { Film } from '../lib/film';
import { Photo } from './Photo';

const LAYERS = ['bare', 'film', 'shine'] as const;
type Layer = (typeof LAYERS)[number];

export interface SmallCrop {
  name: string;
  media: string;
  sizes: string;
}

interface LayerImageProps {
  name: string;
  layer: Layer;
  sizes: string;
  small?: SmallCrop;
  lazy: boolean;
  style?: CSSProperties;
  onLoad: () => void;
}

/** One of the three pictures a car photograph is split into (see DESIGN.md, "The film"). */
function LayerImage({ name, layer, sizes, small, lazy, style, onLoad }: LayerImageProps) {
  const key = photoKey(`${name}-${layer}`);
  const smallKey = small && photoKey(`${small.name}-${layer}`);
  if (!key) return null;
  const v = PHOTO_VARIANTS[key];
  const s = smallKey ? PHOTO_VARIANTS[smallKey] : undefined;
  return (
    <picture>
      {small && s && <source media={small.media} type="image/avif" srcSet={s.avif} sizes={small.sizes} />}
      {small && s && <source media={small.media} type="image/webp" srcSet={s.webp} sizes={small.sizes} />}
      <source type="image/avif" srcSet={v.avif} sizes={sizes} />
      <source type="image/webp" srcSet={v.webp} sizes={sizes} />
      <img className={`film__${layer}`} src={key} alt="" width={v.width} height={v.height} loading={lazy ? 'lazy' : 'eager'} decoding="async" style={style} onLoad={onLoad} />
    </picture>
  );
}

interface FilmStackProps {
  name: string;
  sizes: string;
  small?: SmallCrop;
  lazy?: boolean;
  finish: Film['finish'];
  onReady: () => void;
  /** The plain colours under the "film" picture. */
  children: ReactNode;
}

/** bare photograph + colour × "how much film shows here" + what the film mirrors. Only the film itself takes the colour. */
export function FilmStack({ name, sizes, small, lazy = true, finish, onReady, children }: FilmStackProps) {
  const [loaded, setLoaded] = useState<ReadonlySet<Layer>>(new Set());
  const done = loaded.size === LAYERS.length;
  useEffect(() => {
    if (done) onReady();
  }, [done, onReady]);
  const mark = (layer: Layer) => () => setLoaded((all) => new Set(all).add(layer));
  const image = (layer: Layer, style?: CSSProperties) => <LayerImage name={name} layer={layer} sizes={sizes} small={small} lazy={lazy} style={style} onLoad={mark(layer)} />;
  return (
    <>
      {image('bare')}
      <div className="film__color">
        {children}
        {image('film')}
      </div>
      {image('shine', { opacity: SHINE[finish] })}
    </>
  );
}

interface FilmPhotoProps {
  image: SiteImage;
  /** The picture's name in photos.config.json. An owner's own photograph is shown as it is, without films. */
  name: string;
  sizes: string;
  small?: SmallCrop;
  priority?: boolean;
  className?: string;
}

/**
 * A photograph of the car that wears the film chosen on the page. With the photographed film (satin teal) it is the
 * plain photograph; any other film is laid over it from three layers, pulled across the car from left to right.
 */
export function FilmPhoto({ image, name, sizes, small, priority = false, className }: FilmPhotoProps) {
  const { film } = useFilm();
  const bundled = image.src === photoKey(name);
  const smallKey = small && photoKey(small.name);
  // The first screen fetches its layers once the page is quiet, so the first change of film is immediate.
  const [quiet, setQuiet] = useState(false);
  useEffect(() => {
    if (!priority || !bundled) return;
    const wake = () => setQuiet(true);
    const timer = window.setTimeout(wake, 1800);
    window.addEventListener('pointerdown', wake, { once: true });
    window.addEventListener('keydown', wake, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', wake);
      window.removeEventListener('keydown', wake);
    };
  }, [priority, bundled]);

  const [ready, setReady] = useState(false);
  const [worn, setWorn] = useState<{ film: Film; before: Film; n: number }>({ film, before: film, n: 0 });
  const same = (a: Film, b: Film) => a.color === b.color && a.finish === b.finish;
  if (ready && !same(worn.film, film)) setWorn({ film, before: worn.film, n: worn.n + 1 });

  const layered = bundled && (quiet || ready || !asPhotographed(film));
  const visible = ready && (worn.n > 0 || !asPhotographed(worn.film));
  const [onReady] = useState(() => () => setReady(true));
  return (
    <div className={`film ${className ?? ''}`}>
      <Photo image={image} sizes={sizes} priority={priority} small={small && smallKey ? { key: smallKey, media: small.media, sizes: small.sizes } : undefined} />
      {layered && (
        <div className={`film__layers${visible ? ' is-on' : ''}`} aria-hidden="true">
          <FilmStack name={name} sizes={sizes} small={small} lazy={!priority} finish={worn.film.finish} onReady={onReady}>
            <span className="film__sheet" style={{ background: worn.before.color }} />
            <span key={worn.n} className={`film__sheet${worn.n ? ' film__sheet--pulled' : ''}`} style={{ background: worn.film.color }} />
          </FilmStack>
        </div>
      )}
    </div>
  );
}

import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { filmNote, useFilm } from '../lib/film';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';
import { FilmChips } from './FilmChips';

/** Black bar: name, sections, the five films again once you have scrolled past the car, and Book. */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader(420);
  const logo = values['brand.logo'];
  const book = bookLink(onBook, null, filmNote(useFilm()));
  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="wordmark" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <div className="site-header__films" inert={!scrolled}>
        <FilmChips look="dots" label="Change the film" />
      </div>
      <nav className="site-nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a
        className="cta cta--header"
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        <span>
          Book<span className="cta__more"> a visit</span>
        </span>
      </a>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        <span className="menu-toggle__lines" aria-hidden="true" />
        <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
      </button>
      <nav id="phone-menu" className="phone-menu" aria-label="Sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <FilmChips look="dots" label="Change the film" />
      </nav>
    </header>
  );
}

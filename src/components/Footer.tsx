import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

export function Footer({ values, business }: { values: SiteValues; business: Business | null }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="site-footer">
      <p className="site-footer__line">{values['footer.tagline']}</p>
      <nav aria-label="Footer">
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="site-footer__end">
        <p>
          © {YEAR} {name}
        </p>
        <a href="/admin/">Owner login</a>
        <Disclosure values={values} />
      </div>
    </footer>
  );
}

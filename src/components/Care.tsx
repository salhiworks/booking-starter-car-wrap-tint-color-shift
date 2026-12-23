import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { FilmPhoto } from './Film';

/** Looking after the film, and what people ask at the counter. */
export function Care({ values }: { values: SiteValues }) {
  const image = values['care.photo'];
  return (
    <section id="care" className="care" aria-labelledby="care-title">
      <div className="care__advice">
        <h2 id="care-title">
          <Emphasis text={values['care.title']} />
        </h2>
        <dl>
          {values['care.items'].map((c) => (
            <div key={c.when}>
              <dt>{c.when}</dt>
              <dd>{c.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      {image && <FilmPhoto className="care__hands" image={image} name="hands" sizes="(max-width: 899px) 100vw, 56vw" />}
      {values['questions.items'].length > 0 && (
        <div className="asked">
          <h2 id="asked-title">
            <Emphasis text={values['questions.title']} />
          </h2>
          <dl>
            {values['questions.items'].map((q) => (
              <div key={q.question}>
                <dt>{q.question}</dt>
                <dd>{q.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}

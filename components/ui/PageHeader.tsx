import type { CSSProperties, ReactNode } from "react";
import { LensHeading } from "@/components/ui/LensHeading";
import { PageIndex } from "@/components/ui/PageIndex";
import { PageNumeral } from "@/components/ui/PageNumeral";

export interface HeaderFact {
  label: string;
  value: ReactNode;
  note?: ReactNode;
}

export interface HeaderJump {
  href: `#${string}`;
  label: string;
}

/** Each page's key colour: the marker beside its name and the italic accent in its title. */
export type HeaderTone = "berry" | "violet" | "taupe" | "black";

interface PageHeaderProps {
  /** The page's name, shown in the meta row. */
  label: string;
  title: ReactNode;
  description?: string;
  /** Call-to-action links under the lede. */
  actions?: ReactNode;
  /** Up to four key facts, laid out as columns under the title. */
  facts?: HeaderFact[];
  /** Custom right-hand column (e.g. a game preview), shown in place of the page numeral. */
  aside?: ReactNode;
  /** "On this page" links in the black index band. */
  jumps?: HeaderJump[];
  /** Short keywords for the berry ticker that runs along the bottom of the cover. */
  ticker?: string[];
  tone?: HeaderTone;
  /** A more atmospheric, editorial cover treatment for key landing pages. */
  cover?: boolean;
}

const rise = (i: number) => ({ "--i": i }) as CSSProperties;

/** Keywords in one long row, rendered twice so the loop is seamless. The visible facts carry the information. */
function Ticker({ words }: { words: string[] }) {
  const row = (copy: number) => (
    <span className="cv-ticker-row" key={copy}>
      {words.map((word, i) => (
        <span key={`${copy}-${i}`} className="cv-ticker-item" data-key={i % 3}>
          {word}
        </span>
      ))}
    </span>
  );
  return (
    <div className="cv-ticker" aria-hidden="true">
      <div className="cv-ticker-track">{[row(0), row(1)]}</div>
    </div>
  );
}

/**
 * The cover of every inner page: an open, full-width spread rather than a card. A meta row, an
 * oversized lens-effect title with the page's index outlined behind it, the lede and actions, a row
 * of key facts, then a berry ticker and a black "On this page" band running edge to edge.
 */
export function PageHeader({ label, title, description, actions, facts, aside, jumps, ticker, tone = "berry", cover = false }: PageHeaderProps) {
  return (
    <header className="cv" data-tone={tone} data-aside={aside ? "" : undefined} data-cover={cover ? "" : undefined}>
      <div className="cv-meta q-rise" style={rise(0)}>
        <span className="cv-label">{label}</span>
        <span className="cv-rule" aria-hidden="true" />
        <PageIndex />
      </div>

      <div className="cv-body">
        <div className="cv-main">
          <LensHeading style={rise(1)}>{title}</LensHeading>
          {description && (
            <p className="cv-lede q-rise" style={rise(2)}>
              {description}
            </p>
          )}
          {actions && (
            <div className="cv-actions q-rise" style={rise(3)}>
              {actions}
            </div>
          )}
        </div>
        {aside ? (
          <div className="cv-aside q-rise" style={rise(3)}>
            {aside}
          </div>
        ) : (
          <PageNumeral />
        )}
      </div>

      {facts?.length ? (
        <dl className="cv-facts">
          {facts.map((fact, i) => (
            <div key={fact.label} data-key={i % 4} className="q-rise" style={rise(4 + i)}>
              <dt>{fact.label}</dt>
              <dd className="cv-fact-value">{fact.value}</dd>
              {fact.note && <dd className="cv-fact-note">{fact.note}</dd>}
            </div>
          ))}
        </dl>
      ) : null}

      {(ticker?.length || jumps?.length) && (
        <div className="cv-bands">
          {ticker?.length ? <Ticker words={ticker} /> : null}
          {jumps?.length ? (
            <nav className="cv-index" aria-label="On this page">
              <div className="q-wrap cv-index-inner">
                <span className="cv-index-label">On this page</span>
                <ol>
                  {jumps.map((jump, i) => (
                    <li key={jump.href}>
                      <a href={jump.href}>
                        <b>{String(i + 1).padStart(2, "0")}</b>
                        {jump.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          ) : null}
        </div>
      )}
    </header>
  );
}

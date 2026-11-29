import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export interface LegalSection {
  /** The anchor (e.g. /privacy#security, which the footer's Data Security link uses). */
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: "Privacy Policy" | "Terms of Service";
  /** Shown as "Last updated ...": change it whenever the wording changes. */
  updated: string;
  intro: ReactNode;
  /** "The short version": a few plain sentences before the full text. */
  summary: ReactNode[];
  sections: LegalSection[];
  other: { to: string; label: string };
}

// Long-form text styles for the section bodies (the typography plugin isn't enabled).
const BODY =
  "font-body mt-3 text-body text-foreground/85 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 " +
  "[&_li]:pl-1 [&_li]:marker:text-secondary [&_strong]:font-semibold [&_strong]:text-foreground " +
  "[&_h3]:mt-6 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground " +
  "[&_a]:font-semibold [&_a]:text-secondary-contrast [&_a]:underline [&_a]:underline-offset-2 [&_a]:break-words hover:[&_a]:text-foreground";

// "The short version" is itself the list, so it takes the list styles directly.
const SUMMARY = `${BODY} list-disc space-y-2 pl-6 [&>li]:pl-1 [&>li]:marker:text-secondary`;

/** Layout shared by the Privacy Policy and the Terms of Service. */
const LegalPage = ({ title, updated, intro, summary, sections, other }: LegalPageProps) => {
  const { hash } = useLocation();

  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | Globiculum`;
    return () => {
      document.title = previous;
    };
  }, [title]);

  // Arriving on /privacy#security from another page: the section only exists
  // once this page has rendered, after the browser's own jump to the anchor,
  // and the text above it reflows when the fonts arrive, so jump again then.
  // Without an anchor, start at the top: the app has no scroll reset, so the
  // "See also" link at the bottom would otherwise open the other page there.
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const jump = () => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    jump();
    let current = true;
    document.fonts?.ready.then(() => current && jump());
    return () => {
      current = false;
    };
  }, [hash]);

  const contents = (
    <ol className="space-y-1.5 text-sm">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="flex gap-2 rounded-md py-1 text-foreground/80 transition-colors hover:text-foreground">
            <span className="w-5 shrink-0 text-right tabular-nums text-secondary-contrast">{i + 1}.</span>
            <span>{s.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="flex min-h-screen flex-col bg-muted">
      <Header />
      <main id="main-content" className="flex-1">
        <div className="bg-primary">
          <div className="container mx-auto px-4 py-10 sm:px-6 sm:py-14">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-mint">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Trust &amp; Safety
            </p>
            <h1 className="mt-2 text-h2 text-primary-foreground">{title}</h1>
            <p className="mt-2 text-sm text-primary-foreground/75">Last updated {updated}</p>
            <div className="font-body mt-4 max-w-3xl text-body text-primary-foreground/85">{intro}</div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 xl:gap-14">
          <nav aria-label="On this page">
            <details className="mb-6 rounded-2xl border border-border bg-card px-5 py-4 shadow-soft lg:hidden">
              <summary className="cursor-pointer font-heading text-sm font-semibold text-foreground">On this page</summary>
              <div className="mt-3">{contents}</div>
            </details>
            <div className="hidden lg:sticky lg:top-24 lg:block">
              <p className="mb-3 font-heading text-sm font-semibold text-foreground">On this page</p>
              {contents}
            </div>
          </nav>

          <div className="min-w-0 max-w-3xl rounded-[20px] border border-border bg-card px-5 py-7 shadow-soft sm:px-10 sm:py-10">
            <section aria-labelledby="short-version-title" className="rounded-2xl border border-secondary/30 bg-secondary/[0.06] p-5 sm:p-6">
              <h2 id="short-version-title" className="font-heading text-lg font-bold text-foreground">The short version</h2>
              <ul className={SUMMARY}>
                {summary.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </section>

            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-10 scroll-mt-24">
                <h2 id={`${s.id}-title`} className="text-h3 text-foreground">
                  <span className="text-secondary-contrast">{i + 1}.</span> {s.title}
                </h2>
                <div className={BODY}>{s.body}</div>
              </section>
            ))}

            <p className="font-body mt-12 border-t border-border pt-6 text-body text-muted-foreground">
              See also our{" "}
              <Link to={other.to} className="font-semibold text-secondary-contrast underline underline-offset-2 hover:text-foreground">
                {other.label}
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LegalPage;

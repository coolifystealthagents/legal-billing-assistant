import { serviceBySlug } from "@/lib/content";
import { serviceImages } from "@/lib/editorial-assets";
import ScopeExample from "./ScopeExample";
import handoffs from "./additional-service-handoffs.json";
import Image from "next/image";
import Link from "next/link";
import { serviceBriefs, type ServiceBrief } from "./published-service-data";
import "./published-service-catalog.css";

const groups: Record<string, string> = {"prepare": "Time entries and prebill preparation", "submit": "E-billing and submission", "collections": "Review, disputes and payment", "control": "Reconciliation, reporting and billing controls"};
const additionalServiceHandoffs: Record<string, (typeof handoffs)[keyof typeof handoffs]> = handoffs;
const catalog = Object.entries(serviceBriefs);
const contact = "/contact-us";

export function PublishedServiceDirectory() {
  return (
    <section className="sp-directory" id="mapped-service-catalog" data-service-catalog="billing">
      <header className="sp-directory-heading">
        <h2>Find support at each billing stage</h2>
        <nav aria-label="Browse service categories">
          {Object.entries(groups).map(([id, name]) => <a key={id} href={`#catalog-${id}`}>{name}</a>)}
        </nav>
      </header>
      {Object.entries(groups).map(([id, name]) => (
        <section id={`catalog-${id}`} className="sp-category" key={id} aria-labelledby={`catalog-${id}-heading`}>
          <h3 id={`catalog-${id}-heading`}>{name}</h3>
          <ul>
            {catalog.filter(([, entry]) => entry.group === id).map(([slug, entry]) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="sp-card">
                  <span className="sp-card-photo"><Image src={entry.photo} alt="" width={720} height={480} /></span>
                  <span className="sp-card-copy"><strong>{entry.title}</strong><span>{entry.deliverable}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

function ServiceWorkflow({ service }: { service: ServiceBrief }) {
  return (
    <>
      <nav className="sp-jumps" aria-label="Service section links">
        <a href="#mapped-workflow">Workflow</a><a href="#mapped-example">Example</a>
        <a href="#mapped-handoff">Handoff</a><a href="#mapped-faq">FAQ</a>
      </nav>
      <section id="mapped-workflow" className="sp-band" aria-labelledby="mapped-workflow-title">
        <h2 id="mapped-workflow-title">Scope and working sequence</h2>
        <p>{service.intro}</p>
        <ol>{service.workflow.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.description}</p></li>)}</ol>
      </section>
      <section id="mapped-example" className="sp-band sp-example" aria-labelledby="mapped-example-title">
        <h2 id="mapped-example-title">A worked example</h2>
        <p>{service.example}</p>
        {service.additionalExample && <p>{service.additionalExample}</p>}
      </section>
      <section id="mapped-handoff" className="sp-band" aria-labelledby="mapped-handoff-title">
        <h2 id="mapped-handoff-title">What comes back to your team</h2>
        <p>{service.deliverable}</p>
        <p>{service.owner}</p>
      </section>
      <ScopeExample id={service.title}/><section id="mapped-faq" className="sp-band sp-faq" aria-labelledby="mapped-faq-title">
        <h2 id="mapped-faq-title">Questions before you start</h2>
        {service.questions.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <section className="sp-band sp-close" aria-labelledby="mapped-cta-title">
        <h2 id="mapped-cta-title">Scope the first handoff</h2>
        <p>{service.start}</p>
        <Link href={contact} className="sp-action">Discuss this service</Link>
      </section>
    </>
  );
}

export function NewPublishedService({ service }: { service: ServiceBrief }) {
  const guide = service.guide;

  return (
    <main id="main-content" tabIndex={-1} data-service-guide="" className="service-detail mapped-billing-guide">
      <section className="page-opening service-opening">
        <div>
          <p className="kicker">Legal billing service</p>
          <h1>{service.title}</h1>
          <p>{service.deliverable}</p>
          <div className="hero-actions">
            <Link className="button primary" href={contact}>Plan your workflow</Link>
            <a className="text-link" href="#mapped-overview">Review the full scope</a>
          </div>
        </div>
        <figure className="editorial-hero-image service-hero-image">
          <Image src={service.photo} alt={service.alt} fill priority sizes="(max-width: 820px) 100vw, 50vw" />
        </figure>
      </section>

      {guide ? (
        <>
          <nav className="sp-jumps billing-guide-jumps" aria-label="Service section links">
            <a href="#mapped-overview">Overview</a>
            <a href="#mapped-workflow">Workflow</a>
            <a href="#mapped-handoff">Handoff</a>
            <a href="#mapped-quality">Quality</a>
            <a href="#mapped-example">Examples</a>
            <a href="#mapped-faq">FAQ</a>
            <Link href="/services#service-directory">All services</Link>
          </nav>

          <section id="mapped-overview" className="service-audience">
            <div><p className="kicker">Service scope</p><h2>Who this support is for</h2></div>
            <div><p>{guide.audience}</p><p>{service.intro}</p></div>
          </section>

          <section id="scope" className="service-manual">
            <header><h2>What enters, what is prepared, and what comes out</h2></header>
            <div className="manual-columns">
              <section>
                <h3>Inputs the workflow needs</h3>
                <ul>{guide.inputs.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
              <section>
                <h3>What the assistant prepares</h3>
                <ul>{service.workflow.slice(0, 3).map((step) => <li key={step.title}>{step.title}</li>)}</ul>
              </section>
              <section><h3>Deliverables and outcomes</h3><p>{service.deliverable}</p></section>
            </div>
          </section>

          <section id="mapped-workflow" className="service-workflow section-dark">
            <div>
              <p className="kicker">Working sequence</p>
              <h2>Scope and working sequence</h2>
              <p>Record the source, check performed, open issue, and responsible owner at each step.</p>
            </div>
            <ol>{service.workflow.map((step) => (
              <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>
            ))}</ol>
          </section>

          <aside className="service-inline-cta" aria-label="Discuss this service">
            <h2>Start with one reviewable queue</h2>
            <p>{service.start}</p>
            <Link className="button primary" href={contact}>Discuss this service</Link>
          </aside>

          <section id="mapped-handoff" className="owner-boundary section-dark">
            <div><p className="kicker">Firm review</p><h2>What comes back to your team</h2></div>
            <div><p>{service.deliverable}</p><p>{service.owner}</p></div>
          </section>

          <section id="mapped-quality" className="section controls-layout">
            <div><p className="kicker">Acceptance criteria</p><h2>Quality checks</h2></div>
            <ul className="control-list">{guide.checks.map((check) => <li key={check}>{check}</li>)}</ul>
          </section>

          <section id="mapped-example" className="section scenario-section">
            <div className="section-heading"><h2>Worked examples</h2></div>
            <div className="scenario-list billing-guide-scenarios">
              <article>
                <h3>Common starting scenario</h3>
                <p>{service.example}</p>
                {service.additionalExample && <p>{service.additionalExample}</p>}
              </article>
              <article><h3>{guide.scenario.title}</h3><p>{guide.scenario.text}</p></article>
            </div>
          </section>

          <div className="billing-guide-reference"><ScopeExample id={service.title} /></div>
          <section id="mapped-faq" className="service-faq billing-guide-faq">
            <div><p className="kicker">Service questions</p><h2>Questions before you start</h2></div>
            <div>{service.questions.map(({ question, answer }) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}</div>
          </section>

          <section className="section related-services billing-guide-related">
            <div className="section-heading"><h2>Related legal billing services</h2></div>
            {guide.related.map((slug) => {
              const brief = serviceBriefs[slug];
              const original = serviceBySlug(slug);
              const image = serviceImages[slug];
              return (
                <Link href={`/services/${slug}`} key={slug}>
                  <figure><Image src={brief?.photo ?? image.src} alt={brief?.alt ?? image.alt} fill sizes="(max-width: 820px) 100vw, 45vw" /></figure>
                  <div><h3>{brief?.title ?? original?.name}</h3><p>{brief?.deliverable ?? original?.short}</p><span>Review this scope</span></div>
                </Link>
              );
            })}
          </section>

          <section className="closing">
            <p className="kicker">Next action</p>
            <h2>Scope the first handoff</h2>
            <p>Bring a redacted sample, the expected output, and the name of the person who accepts the work.</p>
            <Link className="button light" href={contact}>Plan a free consultation</Link>
          </section>
        </>
      ) : (
        <article className="sp-service" data-service-catalog="billing"><ServiceWorkflow service={service} /></article>
      )}
    </main>
  );
}

export function MappedServiceBrief({ slug }: { slug: string }) {
  const service = serviceBriefs[slug];
  if (!service) {
    const handoff = additionalServiceHandoffs[slug];
    if (!handoff) return null;

    return (
      <article className="sp-service sp-existing" data-service-catalog="billing" aria-labelledby="additional-handoff-title">
        <section id="additional-handoff" className="sp-band">
          <h2 id="additional-handoff-title">{handoff.heading}</h2>
          <p>{handoff.setup}</p>
          <p>{handoff.review}</p>
        </section>
        <section className="sp-band sp-faq" aria-label="Service handoff question">
          <details><summary>{handoff.question}</summary><p>{handoff.answer}</p></details>
        </section>
      </article>
    );
  }
  if (!service.existing) return null;
  return (
    <article className="sp-service sp-existing" data-service-catalog="billing" aria-label="Detailed service brief">
      <header className="sp-brief-heading"><h2>{service.title}</h2></header>
      <ServiceWorkflow service={service} />
    </article>
  );
}

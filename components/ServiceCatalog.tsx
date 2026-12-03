import Link from 'next/link';
import { site } from '@/lib/site';

type Service = (typeof site.services)[number];
type Example = [string, string, string, string];

const examples: Record<string, Example> = {
  "time-entry-review-support": [
    "A time entry lacks context",
    "A narrative names a conference but omits the matter reference.",
    "Flag the missing reference and link the timekeeper’s original entry.",
    "The timekeeper approves the corrected narrative."
  ],
  "prebill-preparation": [
    "A prebill contains two rates",
    "A draft uses different rates for the same timekeeper.",
    "Mark the affected lines and attach the applicable engagement record.",
    "The billing attorney approves the rate used."
  ],
  "e-billing-support": [
    "A submission is rejected",
    "An e-billing portal returns an invalid activity-code message.",
    "Record the rejection, locate the flagged line and prepare a corrected submission for review.",
    "The firm approves any substantive change."
  ],
  "matter-record-upkeep": [
    "Two matter records disagree",
    "The billing platform and intake sheet list different client references.",
    "Trace both references to the approved opening record and document the difference.",
    "The matter owner confirms the correct reference."
  ],
  "invoice-follow-up": [
    "A client asks about a balance",
    "An invoice appears unpaid but the client cites an earlier remittance.",
    "Attach the invoice, correspondence and remittance reference to a follow-up note.",
    "The firm decides the response and any adjustment."
  ],
  "billing-reporting-support": [
    "A monthly total changes",
    "A draft report includes a prebill finalized after the period closed.",
    "Show the cutoff, source totals and late item in a reconciliation note.",
    "The controller approves the reporting treatment."
  ]
};

export function ServiceExample({ slug }: { slug: string }) {
  const [title, ...steps] = examples[slug];
  const labels = ["On the record", "Prepared for review", "Firm decision"];
  return (
    <section className="field-example" aria-label="Illustrative service assignment">
      <div><small>Example assignment</small><h2>{title}</h2></div>
      <dl>{steps.map((step, i) => <div key={labels[i]}><dt>{labels[i]}</dt><dd>{step}</dd></div>)}</dl>
    </section>
  );
}

function Entry({ service, directory, note }: { service: Service; directory: boolean; note?: string }) {
  return (
    <Link className="studio-entry" href={`/services/${service.slug}`}>
      <img loading="lazy" decoding="async" src={`/service-studio/${service.slug}.webp`} width="640" height="360" alt="" />
      <div className="studio-copy"><h3>{service.name}</h3><p>{service.short}</p>
        {directory && <p className="studio-output"><b>Example assignment</b>{examples[service.slug][0]}</p>}
        {note && <p>{note}</p>}
        <span className="studio-link">Read service scope <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export function ServiceCatalog({ directory = false, notes }: { directory?: boolean; notes?: Record<string, string> }) {
  const entry = (service: Service) => <Entry key={service.slug} service={service} directory={directory} note={notes?.[service.slug]} />;
  return (
    <section className="studio-catalog docket" id="service-directory" aria-label="Service catalog">
      <header><h2>The billing docket</h2><p>Follow a matter from its first time entry through submission, follow-up and reporting.</p></header>
      <div className="docket-files">{site.services.map(entry)}</div>
    </section>
  );
}

export function SelectionGuide() {
  return (
    <section className="selection-guide">
      <header><h2>Find the first break in the billing cycle</h2><p>Trace one delayed invoice back to its time entries. The first incomplete record usually identifies the most useful assignment.</p></header>
      <div><h3>Before attorney review</h3><p>Missing matter codes and unclear narratives belong in time-entry review. Organizing approved entries into a draft belongs in prebill preparation.</p></div>
      <div><h3>After attorney review</h3><p>A rejected file needs an e-billing rejection record. A submitted invoice awaiting a client response belongs in invoice follow-up.</p></div>
    </section>
  );
}

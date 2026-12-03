import Link from 'next/link';
import { site } from '@/lib/site';

const needs: Record<string, string> = {
  "time-entry-review-support": "Check a time entry",
  "prebill-preparation": "Assemble a draft prebill",
  "e-billing-support": "Prepare an e-billing submission",
  "matter-record-upkeep": "Update a matter record",
  "invoice-follow-up": "Track an outstanding invoice",
  "billing-reporting-support": "Prepare a billing report"
};

export function WorkSample({ directory = false }: { directory?: boolean }) {
  if (directory) return (
    <nav className="scope-index" aria-label="Service directory shortcuts">
      <h2>Select the billing record you need prepared.</h2>
      <ul>{site.services.map(role => <li key={role.slug}><Link href={`/services/${role.slug}`}><div><small>{needs[role.slug]}</small>{role.name}</div><span aria-hidden="true"> ↗</span></Link></li>)}</ul>
    </nav>
  );
  return (
    <section className="work-sample" aria-label="Illustrative workflow">
      <div><small>Billing workpaper · Example</small><h2>Inside a prebill review</h2><p>An assistant can prepare a clean record and flag an exception. Your firm retains the approval decision.</p></div>
      <div className="prebill"><small>Draft prebill · Illustrative entry</small><dl><div><dt>Source entry</dt><dd>Review discovery correspondence</dd></div><div><dt>Time recorded</dt><dd>0.6 hours</dd></div><div><dt>Reviewer note</dt><dd><mark>Confirm matter code before release.</mark></dd></div></dl></div>
    </section>
  );
}

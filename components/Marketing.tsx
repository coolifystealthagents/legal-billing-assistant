
import { WorkSample } from '@/components/WorkSample';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { blogPosts } from '@/lib/content';
import { editorialAssets, serviceImages } from '@/lib/editorial-assets';

function ServiceDirectory() {
  return <div className="service-directory">{site.services.map((service) => {
    const image = serviceImages[service.slug];
    return <Link href={`/services/${service.slug}`} key={service.slug}>
      <figure><Image src={image.src} alt={image.alt} fill sizes="(max-width: 820px) 100vw, 50vw" /></figure>
      <div className="service-card-content">
        <div className="service-card-heading"><h3>{service.name}</h3></div>
        <p className="service-summary">{service.short}</p>
        <ul className="service-tasks">{service.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
        <span className="service-card-link">View service scope <span aria-hidden="true">↗</span></span>
      </div>
    </Link>;
  })}</div>;
}

export function HomePage() {
  return <main data-work-design="legalbillingassistant" id="main-content" tabIndex={-1} className="home">
    <section className="home-hero">
      <div className="hero-copy"><p className="kicker">Legal billing operations support</p><h1>Move billing work forward without moving approval away.</h1><p className="hero-body">Specialist remote assistants prepare time records, prebills, e-billing evidence, matter data, and follow-up queues. Your firm keeps legal interpretation, financial approval, client commitments, and professional judgment.</p><div className="hero-actions"><Link className="button primary" href="/contact-us">Plan a legal billing role</Link><Link className="text-link" href="/services">Review service scopes</Link></div><dl className="hero-proof"><div><dt>Work lane</dt><dd>Documented preparation</dd></div><div><dt>Control</dt><dd>Named firm reviewer</dd></div><div><dt>Exception</dt><dd>Visible escalation</dd></div></dl></div>
      <figure className="editorial-hero-image home-hero-image"><Image src={editorialAssets.homeHero} alt="Legal billing records arranged for review beside a brass balance and source folders" fill priority sizes="(max-width: 820px) 100vw, 50vw" /></figure>
    </section>
    <WorkSample />

    <section className="operating-thesis"><p>Billing support should make the next decision easier to inspect.</p><div><h2>Capacity with a visible boundary.</h2><p>A useful assistant does not make disputed, legal, or financial decisions. The assistant keeps approved preparation moving, records what was checked, and routes uncertainty to the person who owns it.</p></div></section>

    <section className="service-overview section">
      <header className="home-section-intro"><p className="kicker">Focused service lanes</p><h2>Choose the billing work your team is ready to delegate.</h2><p>Start with a defined queue, written guidance, and a named reviewer. Each lane links to its task scope and handoff details.</p></header>
      <ServiceDirectory />
    </section>

    <section className="review-docket workflow-section section-dark">
      <header className="workflow-heading"><div><p className="kicker">A reviewable workflow</p><h2>Move each billing queue from intake to a clear handoff.</h2></div><p>Preparation follows the firm’s written guidance. A named attorney or authorized firm leader owns questions, approvals, and client commitments.</p></header>
      <ol className="workflow-steps">
        <li><h3>Intake</h3><p>Share approved system records, billing guidelines, and the current queue.</p></li>
        <li><h3>Prepare</h3><p>Check fields, assemble prebill or submission records, and log exceptions.</p></li>
        <li><h3>Firm review</h3><p>The named owner resolves policy questions and approves edits or release.</p></li>
        <li><h3>Handoff</h3><p>Return source references, completion status, open questions, and next actions.</p></li>
      </ol>
      <Link className="button light workflow-link" href="/services">Explore service scopes</Link>
    </section>

    <section className="section boundary-layout"><div className="boundary-image"><Image src="/hero.png" alt="Legal billing ledger, source records, and balance scales arranged for review" fill sizes="(max-width: 900px) 100vw, 46vw" /></div><div><p className="kicker">Clear responsibility</p><h2>Preparation can be delegated. Authority cannot.</h2><p>Assistants can organize records, apply written checks, maintain approved fields, and prepare routine communications. Attorneys and authorized firm leaders retain narrative judgment, privilege decisions, rate changes, write downs, invoice approval, disputes, payment decisions, and every client commitment.</p><ul className="check-list"><li>Least privilege system access</li><li>Approved written procedures</li><li>Named review and escalation owners</li><li>Sampled quality checks and retained evidence</li></ul></div></section>

    <section className="section journal"><div className="section-heading"><p className="kicker">Legal billing field notes</p><h2>Guidance for better handoffs.</h2><Link className="text-link" href="/blog">View all practical guides</Link></div><div className="editorial-row">{blogPosts.slice(0, 3).map((post) => <Link href={`/blog/${post.slug}`} key={post.slug}>{post.thumbnail && <figure><Image src={post.thumbnail} alt={`Editorial illustration for ${post.title}`} width={800} height={450} sizes="(max-width: 820px) 100vw, 33vw" /></figure>}<div><p>{post.category} · {post.readTime}</p><h3>{post.title}</h3><span>Read the guide</span></div></Link>)}</div></section>

    <section className="closing"><div><p className="kicker">Start with one controlled workflow</p><h2>Bring the billing queue that consumes the most review time.</h2><p>We will help define the support lane, evidence standard, owner gate, and candidate profile.</p></div><Link className="button light" href="/contact-us">Book a free consultation</Link></section>
  </main>;
}

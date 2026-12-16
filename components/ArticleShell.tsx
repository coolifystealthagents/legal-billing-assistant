import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { ArticleSidebar, type TocItem } from './ArticleSidebar';
import { DocketArtwork } from './DocketArtwork';
import { site } from '@/lib/site';
import { articleHeroForThumbnail } from '@/lib/editorial-assets';
import type { ArticleBanner } from '@/lib/types';

type Section = { heading: string; paragraphs: readonly string[] };
type Source = { label: string; url: string };
type Related = { title: string; href: string; summary?: string; thumbnail?: string };
type FaqItem = { q: string; a: string };

// Avoid "book" in heading fragments so ToC hrefs are not matched by booking CTA link selectors.
const id = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').replace(/book/g, 'bk');

function renderInline(text: string): ReactNode {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      nodes.push(<a key={`inline-${key++}`} href={match[2]}>{match[1]}</a>);
    } else {
      nodes.push(<strong key={`strong-${key++}`}>{match[3]}</strong>);
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes.length ? nodes : text;
}


function MarkdownTable({ source }: { source: string }) {
  const rows = source.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const cells = (row: string) => row.replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
  const isDivider = (row: string) => cells(row).every((cell) => /^:?-{3,}:?$/.test(cell));
  const [header, ...rest] = rows;
  const bodyRows = rest.filter((row) => !isDivider(row));
  return <div className="article-table-wrap"><table>
    <thead><tr>{cells(header).map((cell, index) => <th key={index} scope="col">{renderInline(cell)}</th>)}</tr></thead>
    <tbody>{bodyRows.map((row, rowIndex) => <tr key={rowIndex}>{cells(row).map((cell, index) => <td key={index}>{renderInline(cell)}</td>)}</tr>)}</tbody>
  </table></div>;
}

function Banner({ banner }: { banner: ArticleBanner }) {
  return <aside className="article-banner" data-article-banner data-owner-banner>
    <div className="article-banner-panel">
      <div className="article-banner-copy">
        <p className="article-banner-eyebrow">{banner.eyebrow}</p>
        <h2 className="article-banner-heading">{banner.heading}</h2>
        <p className="article-banner-body">{banner.body}</p>
      </div>
      <Link className="article-cta-button owner-sheet-banner-button" data-banner-cta href={banner.href}>{banner.ctaLabel}</Link>
    </div>
  </aside>;
}

export function ArticleShell({ kind, title, summary, category, date, readTime, thumbnail, sections, sources = [], related = [], notice, faq = [], faqHeading, references, banners = [], sidebarSupport, relatedHref = '/services', relatedLabel = 'Review legal billing support roles' }: {
  kind: 'Blog' | 'Research'; title: string; summary: string; category: string; date: string; readTime?: string;
  thumbnail?: string; sections: readonly Section[]; sources?: readonly Source[]; related?: Related[]; notice?: string;
  faq?: readonly FaqItem[]; faqHeading?: string; references?: readonly Source[]; banners?: readonly ArticleBanner[];
  sidebarSupport?: { title: string; body: string; href: string; label: string };
  relatedHref?: string; relatedLabel?: string;
}) {
  const heroImage = articleHeroForThumbnail(thumbnail);
  const items: TocItem[] = sections.map((section) => ({ id: id(section.heading), label: section.heading }));
  if (faq.length) items.push({ id: id(faqHeading || 'Common questions answered'), label: faqHeading || 'Common questions answered' });
  if (!banners.length) items.push({ id: 'next-step', label: 'Put the guidance to work' });
  const referenceList = references ?? sources;
  const formattedDate = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
  const topBanner = banners[0];
  const midBanner = banners[Math.min(1, banners.length - 1)];
  const endBanner = banners[Math.min(2, banners.length - 1)];
  const midIndex = Math.max(0, Math.min(sections.length - 1, Math.ceil(sections.length / 2) - 1));

  return <main id="main-content" tabIndex={-1} className="article-page">
    <header className="article-hero">
      <div className="article-heading"><p className="kicker"><Link href="/">Home</Link> / <Link href={`/${kind.toLowerCase()}`}>{kind}</Link> / {category}</p><h1>{title}</h1><p className="dek">{summary}</p><p className="meta">{site.name} Editorial Team · Published <time dateTime={date}>{formattedDate}</time>{readTime ? ` · ${readTime}` : ''}</p></div>
      {heroImage ? <figure className="article-hero-image"><Image src={heroImage} alt={`Editorial illustration representing ${title}`} fill priority sizes="(max-width: 900px) 100vw, 46vw" /></figure> : <DocketArtwork title={title} detail={`${category} evidence, control, and accountable decision path`} variant="editorial" className="article-generated-art" />}
    </header>
    <section className="article-frame">
      <ArticleSidebar items={items} relatedHref={relatedHref} relatedLabel={relatedLabel} support={sidebarSupport} />
      <article className="article-prose" data-article-body>
        {notice && <p className="research-finding">{notice}</p>}
        {topBanner && <Banner banner={topBanner} />}
        {sections.map((section, index) => <Fragment key={section.heading}>
          <section><h2 id={id(section.heading)}>{section.heading}</h2>{section.paragraphs.map((paragraph, pIndex) => paragraph.trim().startsWith('|') ? <MarkdownTable key={`${section.heading}-${pIndex}`} source={paragraph} /> : <p key={`${section.heading}-${pIndex}`}>{renderInline(paragraph)}</p>)}</section>
          {banners.length > 1 && index === midIndex && <Banner banner={midBanner} />}
        </Fragment>)}
        {faq.length > 0 && <section><h2 id={id(faqHeading || 'Common questions answered')}>{faqHeading || 'Common questions answered'}</h2>{faq.map((item) => <p key={item.q}><strong>{item.q}</strong> {renderInline(item.a)}</p>)}</section>}
        {referenceList.length > 0 && <section id="references" className="article-references"><h2>References</h2><ul>{referenceList.map((source) => <li key={source.url}><a href={source.url} rel="noopener noreferrer">{source.label}</a></li>)}</ul></section>}
        {endBanner && <Banner banner={endBanner} />}
        {!banners.length && <section id="next-step" className="article-next"><h2>Put the guidance to work</h2><p>Choose one recurring billing workflow, identify its authoritative source records, and name the owner who reviews exceptions. We can help turn that boundary into a focused support role.</p><Link className="button primary" href="/contact-us">Discuss your workflow</Link></section>}
      </article>
    </section>
    {related.length > 0 && <section className="related-reading"><div><p className="kicker">Related reading</p><h2>Continue the operating system.</h2></div><ul className="related-list">{related.map((item) => <li key={item.href}><Link href={item.href}>{item.title}</Link></li>)}</ul></section>}
  </main>;
}

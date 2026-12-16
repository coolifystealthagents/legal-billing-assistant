'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export type TocItem = { id: string; label: string };
export type SidebarSupport = { title: string; body: string; href: string; label: string };

export function ArticleSidebar({ items, relatedHref, relatedLabel, support }: {
  items: TocItem[]; relatedHref: string; relatedLabel: string; support?: SidebarSupport;
}) {
  const [active, setActive] = useState(items[0]?.id || '');
  useEffect(() => {
    const nodes = items.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]?.target.id) setActive(visible[0].target.id);
    }, { rootMargin: '-112px 0px -68% 0px', threshold: [0, 0.2, 0.8] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  const toc = <nav className="article-toc" aria-label="On this page">
    <h2>On this page</h2>
    {items.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>)}
  </nav>;

  const care = support || {
    title: 'Apply the guidance',
    body: 'Use the evidence to define a support boundary. Qualified firm owners retain interpretation, approval, and professional judgment.',
    href: relatedHref,
    label: relatedLabel,
  };

  return <>
    <details className="article-toc-mobile"><summary>Table of contents</summary><div className="article-toc-mobile-panel">{toc}</div></details>
    <aside className="article-sidebar" aria-label="Article guide">
      <div className="sidebar-toc-panel">{toc}</div>
      <section className="sidebar-support">
        <h2>{care.title}</h2>
        <p>{care.body}</p>
        <Link className="sidebar-cta" href={care.href}>{care.label}</Link>
      </section>
    </aside>
  </>;
}

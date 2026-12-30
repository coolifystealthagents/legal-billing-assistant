import { december17BlogPosts } from './december17-blog';
import { december16BlogPosts } from './december16-blog';
import { december21BlogPosts } from './december21-blog';
import { december29BlogPosts } from './december29-blog';
import { december30BlogPosts } from './december30-blog';
import { december18BlogPosts } from './december18-blog';
import editorial from './archive-editorial.json';
import { site } from './site';
import type { BlogPost, ResearchPost } from './types';
import { november17BlogPosts } from './november17-blog';
import { november18BlogPosts } from './november18-blog';
import { november20BlogPosts } from './november20-blog';
import { november21BlogPosts } from './november21-blog';
import { november23BlogPosts } from './november23-blog';
import { november24BlogPosts } from './november24-blog';
import { november22BlogPosts } from './november22-blog';
import { november19BlogPosts } from './november19-blog';
import { november16BlogPosts } from './november16-blog';
import { november17ResearchPosts } from './november17-research';
import { november18ResearchPosts } from './november18-research';
import { november20ResearchPosts } from './november20-research';
import { november21ResearchPosts } from './november21-research';
import { november23ResearchPosts } from './november23-research';
import { november24ResearchPosts } from './november24-research';
import { november22ResearchPosts } from './november22-research';
import { november19ResearchPosts } from './november19-research';
import { november16ResearchPosts } from './november16-research';
import { november11BlogPosts, november11ResearchPosts } from './november11-batch';
import { november10BlogPosts, november10ResearchPosts } from './november10-batch';
import { november09BlogPosts, november09ResearchPosts } from './november09-batch';
import { november08BlogPosts, november08ResearchPosts } from './november08-batch';
import { november07BlogPosts, november07ResearchPosts } from './november07-batch';
import { november06BlogPosts, november06ResearchPosts } from './november06-batch';
import { november05BlogPosts } from './november05-blog';
import { november05ResearchPosts } from './november05-research';
import { november04BlogPosts } from './november04-blog';
import { november04ResearchPosts } from './november04-research';
import { november03BlogPosts } from './november03-blog';
import { november03ResearchPosts } from './november03-research';
import { november01BlogPosts } from './november01-blog';
import { november02BlogPosts } from './november02-blog';
import { november01ResearchPosts } from './november01-research';
import { november02ResearchPosts } from './november02-research';
import { october22BlogBatch, october22ResearchBatch } from './october22Batch';
import { october26BlogBatch, october26ResearchBatch } from './october26Batch';
import { october27BlogBatch, october27ResearchBatch } from './october27Batch';
import { october25BlogBatch, october25ResearchBatch } from './october25Batch';

const allBlogPosts: BlogPost[] = [
  ...december30BlogPosts,
  ...december29BlogPosts,
  ...december21BlogPosts,
  ...december18BlogPosts,
  ...december17BlogPosts,
  ...december16BlogPosts,
  ...november17BlogPosts,
  ...november18BlogPosts,
  ...november20BlogPosts,
  ...november21BlogPosts,
  ...november23BlogPosts,
  ...november24BlogPosts,
  ...november22BlogPosts,
  ...november19BlogPosts,
  ...november16BlogPosts,
  ...november11BlogPosts,
  ...november10BlogPosts,
  ...november09BlogPosts,
  ...november08BlogPosts,
  ...november07BlogPosts,
  ...november06BlogPosts,
  ...november05BlogPosts,
  ...november04BlogPosts,
  ...november03BlogPosts,
  ...november02BlogPosts,
  ...november01BlogPosts,
  ...october27BlogBatch,
  ...october26BlogBatch,
  ...october25BlogBatch,
  ...october22BlogBatch
];
const allResearchPosts: ResearchPost[] = [
  ...november17ResearchPosts,
  ...november18ResearchPosts,
  ...november20ResearchPosts,
  ...november21ResearchPosts,
  ...november23ResearchPosts,
  ...november24ResearchPosts,
  ...november22ResearchPosts,
  ...november19ResearchPosts,
  ...november16ResearchPosts,
  ...november11ResearchPosts,
  ...november10ResearchPosts,
  ...november09ResearchPosts,
  ...november08ResearchPosts,
  ...november07ResearchPosts,
  ...november06ResearchPosts,
  ...november05ResearchPosts,
  ...november04ResearchPosts,
  ...november03ResearchPosts,
  ...november02ResearchPosts,
  ...november01ResearchPosts,
  ...october27ResearchBatch,
  ...october26ResearchBatch,
  ...october25ResearchBatch,
  ...october22ResearchBatch
];

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/contact-us', label: 'Contact' }
];


const articleEdits: Record<string, { title?: string; description?: string; summary?: string }> = editorial.edits;
const hiddenEditions: Record<string, string> = { ...editorial.earlier, ...editorial.redirects };

function archiveIndex<T extends { slug: string; title: string }>(posts: T[], section: string) {
  const seen = new Set<string>();
  return posts.filter(post => {
    const path = '/' + section + '/' + post.slug;
    Object.assign(post, articleEdits[path]);
    if (seen.has(path) || hiddenEditions[path]) return false;
    seen.add(path);
    return true;
  });
}

export const blogPosts = archiveIndex(allBlogPosts, 'blog');
export const researchPosts = archiveIndex(allResearchPosts, 'research');

export function serviceBySlug(slug: string) { return site.services.find((service) => service.slug === slug); }
export function blogBySlug(slug: string) { return allBlogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return allResearchPosts.find((post) => post.slug === slug); }

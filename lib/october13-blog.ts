type Common = { slug: string; title: string; publishedAt: string; thumbnail: string; sections: readonly { heading: string; paragraphs: readonly string[] }[]; sources: readonly { label: string; url: string }[] };
export const october13Blog: readonly (Common & { description: string; category: string; readTime: string })[] = [];

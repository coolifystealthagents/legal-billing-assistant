type Common = { slug: string; title: string; publishedAt: string; thumbnail: string; sections: readonly { heading: string; paragraphs: readonly string[] }[]; sources: readonly { label: string; url: string }[] };
export const october13Research: readonly (Common & { summary: string; cluster: string })[] = [];

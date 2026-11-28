import type { CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'posts'>;

export function getSeriesChapters(posts: Post[]) {
  const sorted = [...posts].sort((a, b) => {
    const orderA = a.data.seriesOrder || Infinity;
    const orderB = b.data.seriesOrder || Infinity;
    return orderA === orderB ? a.data.pubDate.valueOf() - b.data.pubDate.valueOf() : orderA - orderB;
  });
  const assigned = new Set<number>();
  let next = Math.max(0, ...sorted.map((post) => post.data.seriesOrder ?? 0)) + 1;
  return sorted.map((post) => {
    const candidate = post.data.seriesOrder;
    const order = candidate && candidate > 0 && !assigned.has(candidate) ? candidate : next++;
    assigned.add(order);
    return { order, post };
  }).sort((a, b) => a.order - b.order);
}

import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'blog'>;

/** Artículos publicados: los más recientes primero; a igual fecha, por `order`. */
export const getArticles = async (): Promise<Article[]> => {
  const entries = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort(
    (a, b) =>
      b.data.publishDate.valueOf() - a.data.publishDate.valueOf() || (a.data.order ?? 99) - (b.data.order ?? 99)
  );
};

export const articleUrl = (article: Article) => `/blog/${article.slug}`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Minutos de lectura estimados (~200 palabras por minuto). */
export const readingMinutes = (article: Article) =>
  Math.max(1, Math.round(article.body.trim().split(/\s+/).length / 200));

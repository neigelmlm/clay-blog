import type { CollectionEntry } from 'astro:content';
import siteConfig from '../data/site.config.json';
import type { Locale } from '../i18n/ui';

export type BlogPost = CollectionEntry<'posts'>;

export const site = {
  name: siteConfig.siteName,
  description: siteConfig.siteDescription,
  url: import.meta.env.SITE_URL ?? 'https://example.com',
  author: siteConfig.siteAuthor,
};

const getTime = (date?: Date) => date?.getTime() ?? 0;

export const sortPosts = (posts: BlogPost[]) =>
  [...posts].sort((a, b) => {
    const stickyDiff = (b.data.sticky ?? 0) - (a.data.sticky ?? 0);

    if (stickyDiff !== 0) {
      return stickyDiff;
    }

    const dateDiff = getTime(b.data.date) - getTime(a.data.date);

    if (dateDiff !== 0) {
      return dateDiff;
    }

    return a.data.title.localeCompare(b.data.title, 'zh-CN');
  });

export const sortPostsByDate = (posts: BlogPost[]) =>
  [...posts].sort((a, b) => {
    const dateDiff = getTime(b.data.date) - getTime(a.data.date);

    if (dateDiff !== 0) {
      return dateDiff;
    }

    return a.data.title.localeCompare(b.data.title, 'zh-CN');
  });

export const formatDate = (date?: Date, locale: Locale = 'zh') => {
  if (!date) {
    return '';
  }

  return date.toLocaleDateString(locale === 'en' ? 'en-US' : 'zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getPostDescription = (post: BlogPost) =>
  post.data.description ?? post.data.ai?.[0] ?? '技术记录与实践笔记。';

// Real excerpt only — undefined instead of the generic filler, so list rows
// can omit the line rather than repeat boilerplate under every old post.
export const getPostExcerpt = (post: BlogPost) =>
  post.data.description ?? post.data.ai?.[0];

export const getPostCategory = (post: BlogPost) => post.data.categories?.[0];

export const getPostTags = (post: BlogPost) => post.data.tags ?? [];

export const getPostCover = (post: BlogPost) => post.data.cover;

// Content collections are namespaced by locale: id is `zh/<slug>` or
// `en/<slug>`. Default locale (zh) keeps the clean `/posts/<slug>/` URL; en is
// prefixed with `/en`.
export const splitId = (id: string): { locale: Locale; slug: string } => {
  const i = id.indexOf('/');
  return i === -1
    ? { locale: 'zh', slug: id }
    : { locale: id.slice(0, i) as Locale, slug: id.slice(i + 1) };
};

export const getPostSlug = (post: BlogPost) => splitId(post.id).slug;

export const getPostPath = (post: BlogPost) => {
  const { locale, slug } = splitId(post.id);
  return locale === 'en' ? `/en/posts/${slug}/` : `/posts/${slug}/`;
};

export const getPostsByLocale = (posts: BlogPost[], locale: Locale) =>
  posts.filter((post) => splitId(post.id).locale === locale);

export type BlogNote = CollectionEntry<'notes'>;

export const getNoteSlug = (note: BlogNote) => splitId(note.id).slug;

export const getNotePath = (note: BlogNote) => {
  const { locale, slug } = splitId(note.id);
  return locale === 'en' ? `/en/notes/${slug}/` : `/notes/${slug}/`;
};

export const getNotesByLocale = (notes: BlogNote[], locale: Locale) =>
  notes.filter((note) => splitId(note.id).locale === locale);

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

export const getPostUrl = (post: BlogPost) => absoluteUrl(getPostPath(post));

export const getPostUpdatedDate = (post: BlogPost) =>
  post.data.updated ?? post.data.date;

export const getReadingMinutes = (post: BlogPost) => {
  const body = (post as BlogPost & { body?: string }).body ?? '';
  const cjkChars = body.match(/[\u4e00-\u9fff]/g)?.length ?? 0;
  const words = body
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .match(/[A-Za-z0-9_]+/g)?.length ?? 0;
  const readingUnits = cjkChars + words;

  return Math.max(1, Math.ceil(readingUnits / 350));
};

export const getAdjacentPosts = (posts: BlogPost[], currentPost: BlogPost) => {
  const orderedPosts = sortPostsByDate(posts);
  const index = orderedPosts.findIndex((post) => post.id === currentPost.id);

  return {
    newer: index > 0 ? orderedPosts[index - 1] : undefined,
    older:
      index >= 0 && index < orderedPosts.length - 1
        ? orderedPosts[index + 1]
        : undefined,
  };
};

export const getRelatedPosts = (
  posts: BlogPost[],
  currentPost: BlogPost,
  limit = 3,
) => {
  const currentCategory = getPostCategory(currentPost);
  const currentTags = new Set(getPostTags(currentPost));

  return sortPostsByDate(posts)
    .filter((post) => post.id !== currentPost.id)
    .map((post) => {
      const sharedTags = getPostTags(post).filter((tag) => currentTags.has(tag));
      const sameCategory =
        currentCategory && getPostCategory(post) === currentCategory ? 1 : 0;

      return {
        post,
        score: sameCategory * 3 + sharedTags.length,
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.post);
};

const countItems = (items: string[]) =>
  items.reduce<Map<string, number>>((counts, item) => {
    const name = String(item);
    counts.set(name, (counts.get(name) ?? 0) + 1);
    return counts;
  }, new Map());

const mapToSortedTerms = (counts: Map<string, number>) =>
  [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));

export const getCategories = (posts: BlogPost[]) =>
  mapToSortedTerms(
    countItems(posts.flatMap((post) => post.data.categories ?? [])),
  );

export const getTags = (posts: BlogPost[]) =>
  mapToSortedTerms(countItems(posts.flatMap((post) => getPostTags(post))));

export const getCategoryPath = (category: string, locale: Locale = 'zh') =>
  locale === 'en'
    ? `/en/categories/${encodeURIComponent(category)}/`
    : `/categories/${encodeURIComponent(category)}/`;

export const getTagPath = (tag: string, locale: Locale = 'zh') =>
  locale === 'en'
    ? `/en/tags/${encodeURIComponent(tag)}/`
    : `/tags/${encodeURIComponent(tag)}/`;

export const getPostsByCategory = (posts: BlogPost[], category: string) =>
  sortPosts(posts).filter((post) => post.data.categories?.includes(category));

export const getPostsByTag = (posts: BlogPost[], tag: string) =>
  sortPosts(posts).filter((post) => getPostTags(post).includes(tag));

export const groupPostsByYear = (posts: BlogPost[]) => {
  const groups = new Map<string, BlogPost[]>();

  for (const post of sortPosts(posts)) {
    const year = post.data.date?.getFullYear().toString() ?? '未注明日期';
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }

  return [...groups.entries()].map(([year, yearPosts]) => ({
    year,
    posts: yearPosts,
  }));
};

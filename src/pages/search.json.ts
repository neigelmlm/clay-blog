import { getCollection } from 'astro:content';
import {
  formatDate,
  getPostCategory,
  getPostExcerpt,
  getPostPath,
  getPostTags,
  sortPosts,
  splitId,
} from '../lib/posts';

export async function GET() {
  const posts = sortPosts(await getCollection('posts'));
  const items = posts.map((post) => {
    const { locale } = splitId(post.id);
    const category = getPostCategory(post);
    const tags = getPostTags(post);
    const keywords = post.data.keywords ?? [];
    // Real excerpt only — the generic filler would both clutter result rows
    // and make every post match queries like "笔记".
    const description = getPostExcerpt(post) ?? '';

    return {
      lang: locale,
      title: post.data.title,
      description,
      url: getPostPath(post),
      date: post.data.date ? formatDate(post.data.date, locale) : '',
      category: category ?? '',
      tags,
      keywords,
      text: [
        post.data.title,
        description,
        category,
        ...tags,
        ...keywords,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    };
  });

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

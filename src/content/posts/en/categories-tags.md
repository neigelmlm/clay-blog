---
title: "Categories, tags, and archives"
description: "Sample post: how this blog's category, tag, and archive pages are generated automatically."
date: "2026-01-15"
cover: https://image.laogou717.com/file/image/blog/2024/d4uvaLUq.jpg
categories: Demo
tags:
  - Category
  - Tag
---

The category, tag, and archive pages of this blog are all generated automatically at build time — no manual maintenance needed.

## Categories

Just add a `categories` field in the frontmatter. A post belongs to one category:

```yaml
categories: Tech
```

The top navigation bar takes you to the category entry. Clicking it shows all posts in that category, sorted newest-first.

## Tags

Tags are finer-grained than categories, and a post can have several:

```yaml
tags:
  - Astro
  - Deployment
```

The tag page generates a standalone page for each tag, and also shows how many posts use each tag.

## Archive

The archive page groups all posts by year, making it easy to review what you wrote in a given period. The year data comes entirely from each post's `date` field, so remember to include a date when writing a new post.

## Search

The search icon in the top-right searches post titles, summaries, categories, and tags, showing results instantly without leaving the page.

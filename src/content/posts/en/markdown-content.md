---
title: "Manage blog content with Markdown"
description: "Sample post: an introduction to this blog's content directory structure, frontmatter fields, and writing workflow."
date: "2025-12-05"
categories: Demo
tags:
  - Markdown
  - Content management
---

Blog content comes in two types: posts (`posts`) and notes (`notes`). Both are Markdown files; they differ only in their fields:

## Posts

Stored in `src/content/posts/`, organized by language:

```
src/content/posts/
├── zh/   # Chinese posts
└── en/   # English posts
```

The language folder becomes part of the post URL. For example, this post's URL is `/posts/markdown-content/`, and its English version is `/en/posts/markdown-content/`.

## Notes

Stored in `src/content/notes/`, named by date, with simpler fields:

```yaml
---
date: 2026-05-28
mood: night
---
```

Notes don't need a title or category, which makes them ideal for capturing fragmented ideas.

## Common fields

| Field | Description | Required |
| --- | --- | --- |
| `title` | Post title | Yes |
| `description` | Summary, used on list pages and for SEO | Recommended |
| `date` | Publish date, determines ordering | Recommended |
| `cover` | Cover image URL | No |
| `categories` | Category | No |
| `tags` | Tags | No |
| `sticky` | Pin weight; higher numbers rank first | No |

See `src/content.config.ts` for the full definition of all fields.

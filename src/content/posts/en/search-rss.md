---
title: "Search and RSS subscription"
description: "Sample post: a tour of the blog's on-site search, RSS subscription, and sitemap features."
date: "2026-02-10"
cover: https://image.laogou717.com/file/image/blog/note/KWaPoAlw.jpg
categories: Demo
tags:
  - Search
  - RSS
---

This blog has several features that depend on no third-party services — everything is statically generated.

## On-site search

The magnifier icon in the top-right opens the search box; type a keyword and matches appear in real time. The search index is provided by a JSON file generated at build time — no backend, and no private data is uploaded.

## RSS subscription

The address is `/rss.xml`, compatible with common readers. The RSS feed includes each post's title, summary, link, and publish date, so new posts are pushed to your reader once subscribed.

## Sitemap

`/sitemap.xml` provides search engines with a full list of site URLs; `/robots.txt` controls crawler access rules.

## Reading experience

- Selected text can be "quoted into a comment" — the selection is automatically carried into the comment box
- The bottom of each post has previous/next links and related recommendations
- Each post shows an estimated reading time, automatically derived from its length

All of these features live in the same Astro ecosystem, with no extra API keys or servers to configure.

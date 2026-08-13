---
title: "Deploying a static site"
description: "Sample post: the general steps and caveats for deploying a static blog to mainstream hosting platforms."
date: "2026-05-22"
cover: https://img.laogou717.com/file/900c227d7d0c16bc25586.png
categories: Tech
tags:
  - Deployment
  - Static site
---

The thinking behind deploying a static site is simple: build a bunch of HTML files and drop them on any hosting platform. This sample post covers the general flow.

## Build

Run `astro build` locally; the output goes to the `dist/` directory. The whole process is purely static, with no database or backend service dependency.

## How to choose a host

- **Vercel / Netlify**: connect a repo for automatic build-and-deploy, minimal config, free tier is enough
- **Cloudflare Pages**: global edge network, usually good access speed from China
- **GitHub Pages**: ideal for a zero-cost quick launch
- **Own server / OSS**: paired with a CDN, maximum freedom

## Three things to watch

1. **Environment variables**: before deploying, confirm variables like `SITE_URL` point at the production domain, or the links in your RSS and sitemap will be wrong
2. **Custom domain**: follow the platform docs to configure DNS resolution, usually a single CNAME record
3. **Redirect rules**: if the old site has migrated paths, configure 301 redirects on the platform side to avoid losing traffic

## Rollback and release

Rolling back a static site is just "switch back to the previous build artifact" — extremely low cost, so you can release frequently without worry.

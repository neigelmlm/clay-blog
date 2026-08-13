---
title: "Practical notes on light and dark theme switching"
description: "Sample post: the thinking behind implementing dark mode, from CSS variables to transition animations."
date: "2026-06-12"
categories: Tech
tags:
  - CSS
  - Theme
---

Dark mode is practically standard for blogs these days. This sample post records a few common implementation approaches.

## Manage colors with CSS variables

Abstract colors into a set of semantic variables; a theme is just a different set of variable values:

```css
:root {
  --bg: #f8f7f4;
  --text: #1b1c1e;
}

html[data-theme="dark"] {
  --bg: #0e1116;
  --text: #eef1f6;
}
```

Switching themes only requires changing one `data-theme` attribute on `html`, and all colors follow automatically.

## Remember the user's choice

Use `localStorage` to persist the preference, and follow the system setting on first visit:

```js
const theme = localStorage.getItem('theme') ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
```

## Pitfalls in transition animations

The most error-prone part of a theme-switch animation is this: at the instant of switching, the color transitions of a large number of elements on the page fire simultaneously, saturating the main thread and causing dropped frames. In practice you usually need to:

- Keep animation values static, avoiding resolving dynamic variables inside transition pseudo-elements
- Freeze other elements' transitions during the animation, so the main thread serves only one animation

(This post is a sample from the open-source repository.)

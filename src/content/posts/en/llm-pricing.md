---
title: "Understanding LLM API pricing"
description: "Sample post: make sense of your API bill through three angles — input/output billing, context length, and caching."
date: "2026-04-18"
categories: AI
tags:
  - AI
  - API
---

When building apps on LLM APIs, the most confusing part is often the bill. This sample post explains a few of the most fundamental billing concepts.

## Input and output are billed separately

Almost every provider charges by token, and input and output have different unit prices. Output is usually more expensive because generation requires more compute. Keep your instructions concise when writing code — it significantly cuts cost.

## Context length multiplies per request

Every request sends the full conversation history, so multi-turn dialogue costs accumulate. The common misconception is "the more you chat, the more it costs" — but what's actually expensive is resending the history on every turn.

## Caching and batch interfaces

Many platforms offer cache-hit discounts and batch-interface discounts:

- Long system prompts drop sharply in price once they hit the cache
- Async batch jobs usually cost about half of the real-time interface

## Basic principles for saving money

1. Reduce meaningless context resends
2. Use smaller models for simple tasks
3. Route high-frequency requests through batch or cache

(This post is a sample from the open-source repository; actual prices are subject to each platform's published rates.)

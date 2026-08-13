export type Locale = 'zh' | 'en';

// Single source of truth for every user-facing UI string. Chrome pages and
// content render through t(locale, key), so both languages come from here and
// stay in sync. Posts/notes bodies are translated as separate markdown files.
export const ui: Record<Locale, Record<string, string>> = {
  zh: {
    'nav.home': '首页',
    'nav.notes': '随笔',
    'nav.archive': '归档',
    'nav.about': '关于',
    'nav.github': 'GitHub 仓库',
    'nav.search': '搜索（/ 或 ⌘K）',
    'nav.theme': '切换深色模式',
    'nav.lang': '切换语言',
    'a11y.skip': '跳到正文',
    'a11y.toTop': '回到顶部',
    'code.copy': '复制',
    'code.copied': '已复制',
    'code.copyFailed': '复制失败',
    'img.preview': '图片预览',
    'theme.dark': '切换到浅色模式',
    'theme.light': '切换到深色模式',
    // Home
    'home.heroBio':
      'Notes on AI tools, coding practice, web building, and a few technical observations. Practical, with personal judgment kept.',
    'home.browse': 'Browse posts',
    'home.rss': 'RSS feed',
    'home.featured': 'Featured',
    'home.latest': 'Latest posts',
    'home.latestDesc': 'Ongoing notes on AI, development, and site building.',
    'home.allPosts': 'posts',
    // About
    'about.lead': 'I care less about what is new and more about whether a tool is actually useful.',
    'about.sub1':
      'Mostly hands-on notes after using things myself and hitting real snags — practical, with personal judgment kept.',
    'about.sub2':
      'And this site itself, from design to every line of code, was entirely developed by AI — a live answer to whether it is actually useful.',
    'about.postsUnit': 'posts',
    'about.toPresent': 'to present',
    'about.aiBuilt': 'Entirely built by AI',
    'about.openSourceDesc':
      'Open-source projects I have written, synced from GitHub at build time. Stars and suggestions welcome.',
    // Archive
    'archive.title': 'Post Archive',
    'archive.desc': 'Browse all posts by time, category, or tag.',
    'archive.introPre': 'Currently',
    'archive.postsUnit': 'posts',
    'archive.introPost': ', browsable by time, category, or tag.',
    'archive.catLabel': 'Categories',
    'archive.tagLabel': 'Tags',
    'archive.expand': 'Show {n} more',
    'archive.collapse': 'Collapse tags',
    'archive.yearUnit': 'posts',
    // Notes
    'notes.title': 'Notes',
    'notes.desc': 'Personal thoughts, diary entries, and零散的感悟。不成文章，随手记下。',
    'notes.empty': 'No notes yet — check back later.',
    'notes.timeHeading': 'Timeline',
    'notes.leave': 'Leave a comment',
    // Search
    'search.title': 'Search',
    'search.desc': 'Search across all posts, categories, and tags.',
    'search.h1': 'Search posts',
    'search.intro': 'Type a keyword to quickly find matches in titles, summaries, categories, or tags.',
    'search.label': 'Keyword',
    'search.placeholder': 'Cursor, deployment, Midjourney...',
    'search.submit': 'Search',
    'search.loading': 'Loading index...',
    'search.idle': 'Indexed {n} posts.',
    'search.found': 'Found {n} matching posts.',
    'search.none': 'No matching posts found.',
    'search.failed': 'Failed to load the search index.',
    // Category / Tag
    'term.back': 'Back to archive',
    'term.catUnit': 'posts in this category',
    'term.tagUnit': 'posts with this tag',
    'term.allCats': 'All categories',
    'term.allTags': 'All tags',
    // 404
    '404.title': 'Page not found',
    '404.desc':
      'This page does not exist. You can return home, search posts, or browse the archive.',
    '404.body':
      'The link may have moved, been deleted, or the address was typed incorrectly. Pick an entry below to continue.',
    '404.home': 'Back to home',
    '404.search': 'Search posts',
    '404.archive': 'View archive',
    // Post detail
    'post.back': 'Back to home',
    'post.updated': 'Updated',
    'post.minRead': 'min read',
    'post.prev': 'Previous',
    'post.next': 'Next',
    'post.related': 'Related posts',
    'post.toc': 'Contents',
    'post.fallbackCat': 'Post',
    // Footer
    'footer.rss': 'RSS 订阅',
    'footer.builtWith': '由 AI 全程开发',
    'footer.poweredBy': '基于 Astro 构建',
    'footer.copyright': '保留所有权利',
  },
  en: {
    'nav.home': 'Home',
    'nav.notes': 'Notes',
    'nav.archive': 'Archive',
    'nav.about': 'About',
    'nav.github': 'GitHub repository',
    'nav.search': 'Search (/ or ⌘K)',
    'nav.theme': 'Toggle dark mode',
    'nav.lang': 'Switch language',
    'a11y.skip': 'Skip to content',
    'a11y.toTop': 'Back to top',
    'code.copy': 'Copy',
    'code.copied': 'Copied',
    'code.copyFailed': 'Copy failed',
    'img.preview': 'Image preview',
    'theme.dark': 'Switch to light mode',
    'theme.light': 'Switch to dark mode',
    // Home
    'home.heroBio':
      'Notes on AI tools, coding practice, web building, and a few technical observations. Practical, with personal judgment kept.',
    'home.browse': 'Browse posts',
    'home.rss': 'RSS feed',
    'home.featured': 'Featured',
    'home.latest': 'Latest posts',
    'home.latestDesc': 'Ongoing notes on AI, development, and site building.',
    'home.allPosts': 'posts',
    // About
    'about.lead': 'I care less about what is new and more about whether a tool is actually useful.',
    'about.sub1':
      'Mostly hands-on notes after using things myself and hitting real snags — practical, with personal judgment kept.',
    'about.sub2':
      'And this site itself, from design to every line of code, was entirely developed by AI — a live answer to whether it is actually useful.',
    'about.postsUnit': 'posts',
    'about.toPresent': 'to present',
    'about.aiBuilt': 'Entirely built by AI',
    'about.openSourceDesc':
      'Open-source projects I have written, synced from GitHub at build time. Stars and suggestions welcome.',
    // Archive
    'archive.title': 'Post Archive',
    'archive.desc': 'Browse all posts by time, category, or tag.',
    'archive.introPre': 'Currently',
    'archive.postsUnit': 'posts',
    'archive.introPost': ', browsable by time, category, or tag.',
    'archive.catLabel': 'Categories',
    'archive.tagLabel': 'Tags',
    'archive.expand': 'Show {n} more',
    'archive.collapse': 'Collapse tags',
    'archive.yearUnit': 'posts',
    // Notes
    'notes.title': 'Notes',
    'notes.desc': 'Personal thoughts, diary entries, and scattered reflections. Not essays — just notes jotted down.',
    'notes.empty': 'No notes yet — check back later.',
    'notes.timeHeading': 'Timeline',
    'notes.leave': 'Leave a comment',
    // Search
    'search.title': 'Search',
    'search.desc': 'Search across all posts, categories, and tags.',
    'search.h1': 'Search posts',
    'search.intro': 'Type a keyword to quickly find matches in titles, summaries, categories, or tags.',
    'search.label': 'Keyword',
    'search.placeholder': 'Cursor, deployment, Midjourney...',
    'search.submit': 'Search',
    'search.loading': 'Loading index...',
    'search.idle': 'Indexed {n} posts.',
    'search.found': 'Found {n} matching posts.',
    'search.none': 'No matching posts found.',
    'search.failed': 'Failed to load the search index.',
    // Category / Tag
    'term.back': 'Back to archive',
    'term.catUnit': 'posts in this category',
    'term.tagUnit': 'posts with this tag',
    'term.allCats': 'All categories',
    'term.allTags': 'All tags',
    // 404
    '404.title': 'Page not found',
    '404.desc':
      'This page does not exist. You can return home, search posts, or browse the archive.',
    '404.body':
      'The link may have moved, been deleted, or the address was typed incorrectly. Pick an entry below to continue.',
    '404.home': 'Back to home',
    '404.search': 'Search posts',
    '404.archive': 'View archive',
    // Post detail
    'post.back': 'Back to home',
    'post.updated': 'Updated',
    'post.minRead': 'min read',
    'post.prev': 'Previous',
    'post.next': 'Next',
    'post.related': 'Related posts',
    'post.toc': 'Contents',
    'post.fallbackCat': 'Post',
    // Footer
    'footer.rss': 'RSS feed',
    'footer.builtWith': 'Entirely developed by AI',
    'footer.poweredBy': 'Built with Astro',
    'footer.copyright': 'All rights reserved',
  },
};

export const t = (locale: Locale, key: string): string =>
  ui[locale]?.[key] ?? ui.zh[key] ?? key;

// Locale metadata for <html lang> and OG tags.
export const htmlLang: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en',
};

export const ogLocale: Record<Locale, string> = {
  zh: 'zh_CN',
  en: 'en_US',
};

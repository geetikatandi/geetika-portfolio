# Blog posts

One Markdown file per post. The file name becomes the URL:
`five-ways-to-get-reviews.md` → `/blog/five-ways-to-get-reviews`.

## Frontmatter (top of every file)

```md
---
title: "Five ways to get more Google reviews"
excerpt: "One or two sentences shown on the blog page and in link previews."
category: SEO
date: 2026-12-01
image: /work/seo.jpg
---
```

- `category` — keep to the existing ones so the filter stays tidy: Social media, Paid ads, SEO, AI, Automation, Data.
- `image` — put the image in `public/work/` (or `public/blog/`) and use its path.
- Optional: `read: 6` to override the read time (otherwise worked out from the word count).
- Optional: `draft: true` to keep a post off the site. Files starting with `_` are also skipped.

## Writing

Normal Markdown. What it looks like on the site:

- The **first paragraph** is shown large, as an intro.
- `## Heading` → a big condensed heading.
- `- item` → a list with pink flower bullets. `1. item` → numbered list.
- `> quote` → a large pull quote.
- `**bold**`, `*italic*`, `[links](https://…)` and tables all work.

## Images

```md
![What's in the photo](/blog/my-photo.jpg)                       normal, full text width
![What's in the photo](/blog/my-photo.jpg "A caption under it")   with a caption
![What's in the photo](/blog/my-photo.jpg#wide "Caption")         wider than the text
![What's in the photo](/blog/my-photo.jpg#small)                  smaller, centred
```

Put images in `public/blog/`. Always fill in the alt text (what's in the photo); it helps Google and screen readers.

Header image options in the frontmatter (all optional):

```md
imageAlt: "Owner holding a QR code by the till"
imageCaption: "Photo: Gifto’s, London"
imagePosition: "center 30%"     # which part of the photo stays in the crop
```

## Boxes and embeds

```md
:::tip[Quick win]
A highlighted tip. The text in [brackets] is the heading (optional).
:::

:::note
A neutral side note.
:::

:::warning
Something to be careful about.
:::

:::gallery
![First](/blog/a.jpg)
![Second](/blog/b.jpg)
![Third](/blog/c.jpg)
:::

:::cta[Want this done for you?]
A short line. A "Get in touch" button is added automatically.
:::

::youtube{id="dQw4w9WgXcQ"}
::video{src="/blog/clip.mp4"}
```

If a required field is missing, the build stops and says which file to fix.

The six posts here are starter drafts. Edit, re-date or delete them before launch.

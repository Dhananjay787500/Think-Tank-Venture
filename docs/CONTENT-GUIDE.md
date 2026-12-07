# Content Guide

Where every piece of text on the site lives — so you can edit copy without touching layouts.

## Quick map

| What you want to change | File |
| ----------------------- | ---- |
| Services (cards + detail sections) | `src/data/content.ts` → `services` |
| Industries | `src/data/content.ts` → `industries` |
| Homepage workflow steps | `src/data/content.ts` → `workflow` |
| "Why choose us" cards | `src/data/content.ts` → `values` |
| Careers listings | `src/data/content.ts` → `jobs`, `jobCategories` |
| Hero headline / intro copy | `src/pages/index.astro` |
| Page hero titles | each `src/pages/*.astro` (search `page-hero`) |
| Navbar / footer links | `src/config/site.ts` → `navLinks` |
| Company name, email, phone | `src/config/site.ts` or `.env` |
| Privacy policy text | `src/pages/privacy.astro` |

## Writing guidelines

- **Tone:** professional, confident, concrete. No hype words ("revolutionary", "cutting-edge").
- **No fake claims:** don't add client logos, testimonials, employee counts, certifications, or statistics you can't back up. The careers page intentionally labels job cards as *sample listings* — keep that disclaimer until real vacancies exist.
- **Services:** each entry needs `id` (used for anchor links `/services#id`), `icon` (must exist in `src/components/Icon.astro`), `title`, `short`, `href`, `tags`, `details`, `useCases`, `description`.
- **Icons:** available names are the keys in `paths` inside `src/components/Icon.astro`. To add one, paste a Lucide SVG's inner markup as a string value.

## SEO per page

Each page sets `title` and `description` in its frontmatter:

```astro
const title = 'Services';
const description = '…150–160 chars, include primary keyword…';
<BaseLayout title={title} description={description} path="/services">
```

- Title gets `| Think Tank Venture` appended automatically.
- `path` must match the route (`/services`, not `services`) — used for canonical + OG URLs.
- Keep descriptions unique per page; Google shows ~155 chars.

## Images

The site currently uses inline SVG artwork (fast, crisp, no image files). If you add raster images:

- Put them in `public/images/`
- Always add descriptive `alt` text
- Use `loading="lazy"` below the fold
- Prefer WebP/AVIF; keep files under ~200 KB

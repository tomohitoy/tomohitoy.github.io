# AGENTS.md

## Project Overview

This is a personal portfolio website for Tomohito Yamazaki (山﨑 智仁), a Research-Practitioner in alternative education, programming education, and learning science. The website is bilingual (Japanese and English) and uses a text-first, single-column academic layout (design reference: https://www.susancarey.net/) built around the image color 萌葱色 (moegi, `#006e54`). All activities — news, biography, research, teaching, school advisory, consulting, software development, awards, and contact — are shown inline on one page with in-page navigation.

### Technology Stack

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Styling**: CSS Grid/Flexbox, CSS custom properties for theming
- **Icons**: Font Awesome 6.7.0 (contact icons and the menu button only)
- **Fonts**: Google Fonts — BIZ UDPMincho (Morisawa Universal Design Mincho, weights 400/700) for all text, loaded via `<link>` in each HTML `<head>`
- **Hosting**: GitHub Pages (static site)

### File Structure

```
tomohitoy.github.io/
├── index.html              # Japanese version homepage
├── index.en.html           # English version homepage
├── index.ai.html           # Plain-text page for LLMs/agents (embeds PROFILE.md verbatim)
├── llms.txt                # Site index for LLMs/agents (llmstxt.org format)
├── PROFILE.md              # Source of truth for all profile content (bilingual)
├── AGENTS.md               # This file - instructions for AI coding agents
├── README.md               # Human-readable project documentation
├── favicon.svg             # Favicon: moegi in light mode, white in dark mode
├── favicon.ico             # Favicon fallback (moegi, 16/32/48px)
├── css/
│   ├── main.css           # All site styles (header, hero, sections, responsive rules)
│   └── reset.css          # CSS reset
├── js/
│   ├── content.js         # All site content in Japanese and English (pure data)
│   └── main.js            # Renders nav, hero and sections from content.js; mobile menu
└── img/
    └── profile.jpg        # Profile image
```

## Content Management

### Single Source of Truth

**IMPORTANT**: `PROFILE.md` is the master document for all content. When updating the website:

1. **Always update PROFILE.md first** with new information in both Japanese and English sections
2. Then update `js/content.js` to reflect changes from PROFILE.md
3. Re-embed PROFILE.md into `index.ai.html` (the `<pre class="markdown-source">` block must match PROFILE.md exactly, HTML-escaped)
4. If titles/affiliations or headline papers changed, also update `llms.txt` and the JSON-LD `worksFor` / `affiliation` in both HTML heads
4. Only touch `index.html` / `index.en.html` for head metadata or page-shell changes

### Content Update Workflow

When adding new achievements, news, or updating sections:

1. **Edit PROFILE.md**:
   - Add to the appropriate section in Japanese
   - Add the corresponding English translation in the English section
   - Ensure dates are formatted consistently (YYYY年MM月DD日 for Japanese, Month DD, YYYY for English)

2. **Update js/content.js**:
   - Find the section by `id` in both `ja.sections` and `en.sections`
   - Add new content maintaining the same structure
   - Use proper HTML tags in content strings
   - External links only need a plain `href`; `main.js` adds `target="_blank" rel="noopener noreferrer"` to every `http(s)` link automatically

3. **Update index.ai.html** so its embedded PROFILE.md copy matches

### content.js Structure

```javascript
siteContent = {
    ja: {
        meta: { title, description },
        languageSwitcher: { ja, en, ai },
        ui: { menuOpen, menuClose },          // mobile menu button labels
        profile: {                            // hero band at the top
            name, reading,
            affiliations: ['...', '...'],     // main titles (HTML strings)
            subAffiliations: ['...', '...']   // smaller, muted list below
        },
        sections: [                           // rendered in this order
            {
                id: 'research',               // in-page anchor (#research)
                nav: '研究',                   // header menu label (keep short)
                title: '研究',                 // section heading
                subtitle: 'Research',         // optional small label (ja only)
                lead: '...',                  // optional lead sentence
                content: `<h3>...</h3><ul>...</ul>`
            },
            // ...
            { id: 'contact', nav, title, subtitle, lead, email }  // body built by main.js
        ],
        footer: { copyright }
    },
    en: { /* same shape; subtitles omitted */ },
    social: [ { label, icon, href, text } ]  // shared; shown in the contact section
}
```

### Content Sections

Sections appear in this order (by `id`):

- **News** (`news`): Latest news and announcements (`kv-list`: date / text)
- **Biography** (`bio`): Career history (`kv-list`: period / role)
- **Research** (`research`): Publications, presentations, invited talks (`pub-list`)
- **Teaching** (`teaching`): Academic courses and classes
- **School Advisory** (`advisory`): Educational consulting and workshops
- **Business Consulting** (`consulting`): Data analysis and UX research
- **Software Development** (`software`): Web applications and systems
- **Awards & Trademarks** (`awards`): Awards, prizes, patents, and trademarks
- **Contact** (`contact`): Email and social links (rendered from `email` + `siteContent.social`)

Current affiliations live in the hero, not in a section: main titles in `profile.affiliations`, secondary ones (doctoral program, part-time teaching, coaching) in `profile.subAffiliations`.

### Content Markup Classes

Use these classes inside `content` strings so entries get the right layout:

- `<ul class="pub-list">` — publications: one entry per row, separated by rules
- `<span class="pub-type">…</span>` — optional publication-type label at the start of a `pub-list` item (e.g. 査読付き論文，国際論文誌)
- `<ul class="kv-list">` with `<li><span class="kv-list__key">date</span><span class="kv-list__value">text</span></li>` — two-column date/text rows (stack on narrow screens). Use `<time class="kv-list__key" datetime="YYYY-MM-DD">` for news dates
- Plain `<ul>` / nested `<ul>` / `<p>` / `<h3>` — everything else

## Development Guidelines

### Code Style

- Use modern JavaScript (ES6+) with classes
- Prefer template literals for HTML content
- Use const/let, never var
- Single quotes for strings
- Semicolons are required
- 4-space indentation in JavaScript and HTML
- 2-space indentation in CSS

### CSS Conventions

- Use the CSS custom properties defined in `:root` of `css/main.css`:
  - `--moegi` (`#006e54`): header/footer bar, section titles, links, list markers
  - `--moegi-dark`: hover, h3 headings
  - `--moegi-tint`: hero band; `--band`: section title bands
  - `--ink` / `--ink-muted`: body / secondary text (both ≥ 7:1 contrast on white)
  - `--rule`: thin dividers
- BEM-like naming: `.site-header__inner`, `.section__title`, `.kv-list__key`
- Keep the look text-first: flat bands and thin rules; no card shadows, rounded cards, gradients, or hover scaling
- Grid tracks use `minmax(0, …)` and `.section__body` uses `overflow-wrap: anywhere`, so long URLs/DOIs never force horizontal scrolling — keep these when adding layout rules
- Avoid `!important`; raise specificity with the `.section__body` prefix instead

### JavaScript Structure

- `content.js`: Pure data object, no logic
- `main.js`: `SiteApp` renders the language switcher, nav, hero, sections, and footer, then wires the mobile menu
- Content blocks have no click handlers: links behave as plain links (this is what prevents a link click from also triggering other UI)
- All DOM manipulation happens after DOMContentLoaded

### Bilingual Content

- Language is determined by HTML file: `index.html` (Japanese) vs `index.en.html` (English)
- `lang` attribute on `<html>` tag sets the language
- JavaScript reads `document.documentElement.lang` to load appropriate content
- Content object structure: `siteContent.ja` and `siteContent.en`
- English name: **Tomohito Yamazaki** — no middle initial. Use it for the site, metadata, and new outputs, and use "Yamazaki, T." in English citations. Keep citations of already-published works exactly as published

## Layout Architecture

```
.site-header   sticky moegi bar: name · section nav · language switcher
.hero          moegi-tint band: photo | name, reading, main titles, sub affiliations
.section × n   .section__header (title band) + .section__body (reading column)
.site-footer   moegi bar
```

- Reading column: `--content-width` (46rem); hero: `--wide-width` (62rem)
- Anchor jumps clear the sticky header via `scroll-padding-top`

### Breakpoints

- **≥ 1280px**: full nav in the header bar
- **< 1280px**: nav collapses behind the "メニュー / Menu" toggle (dropdown panel). The English nav needs ~1230px with BIZ UDPMincho; if you add or lengthen nav labels, re-measure and update **both** the media query in `css/main.css` and `DESKTOP_NAV_QUERY` in `js/main.js`
- **≤ 640px**: hero stacks (photo above text), `kv-list` rows stack, smaller site title

## Testing Instructions

Since this is a static site, testing is primarily manual:

1. **Visual Testing**:
   ```bash
   # Open in browser (use a local server for proper CORS handling)
   python3 -m http.server 8000
   # Then navigate to http://localhost:8000
   ```

2. **Test Both Languages** (and the AI page):
   - Open `index.html` (Japanese), `index.en.html` (English), `index.ai.html`
   - Verify every section renders and every nav link jumps to its section
   - Check language switcher functionality

3. **Responsive Testing**:
   - Test at 320, 375, 768, 1024, 1279, 1280, and 1440px wide
   - **CRITICAL**: `document.documentElement.scrollWidth` must equal the viewport width (no horizontal scroll) at every width
   - Check the mobile menu: opens, closes on link click / Escape / outside click, and resets when widening past 1280px

4. **Content Verification**:
   - Links to other sites open in new tabs (`target="_blank"`, `rel="noopener noreferrer"`, added by main.js)
   - Dates should be formatted consistently
   - Japanese text should use proper typography

## Common Tasks

### Adding a New News Item

1. Add to `PROFILE.md` under `## 新着情報 / What's New`:
   ```markdown
   - YYYY年MM月DD日 [Japanese description with link if applicable]
   - Month DD, YYYY [English description with link if applicable]
   ```

2. Add a row at the top of the `news` section's `kv-list` in `js/content.js` (ja and en):
   ```html
   <li>
       <time class="kv-list__key" datetime="YYYY-MM-DD">YYYY年MM月DD日</time>
       <p class="kv-list__value">[description]</p>
   </li>
   ```

### Adding a New Publication to Research

1. Add to `PROFILE.md` under the appropriate research subsection
2. Add an `<li>` to the matching `pub-list` in the `research` section (ja and en); prefix with `<span class="pub-type">…</span>` when the publication type is known
3. Follow citation format consistently; ensure author names, year, title, venue are accurate
4. Re-embed PROFILE.md into `index.ai.html`

### Adding a New Training Session to Advisory

1. Add to `PROFILE.md` under `### 学校・先生のための研修`
2. Update the `advisory` section in `js/content.js`
3. Include date, description, and location
4. Maintain chronological order

### Adding a New Section

1. Add the content to `PROFILE.md` (Japanese and English)
2. Add a section object to `ja.sections` and `en.sections` in `js/content.js` at the desired position (`id`, `nav`, `title`, optional `subtitle`/`lead`, `content`)
3. The nav link and section are rendered automatically — no HTML or CSS changes needed
4. A new nav label widens the header: re-check the 1280px breakpoint (see Breakpoints)

## Deployment

This site is deployed via GitHub Pages:

1. Changes pushed to the `main` branch are automatically deployed
2. Site is available at: `https://tomohitoy.com` (with CNAME configuration)
3. No build process required - this is a static site

### Commit Message Guidelines

- Use clear, descriptive messages in English
- Format: `[type]: description`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `content`
- Examples:
  - `content: Add WALS2025 presentation to research section`
  - `feat: Add What's New section to homepage`
  - `fix: Correct grid layout on mobile devices`

## Security Considerations

- All external links must include `rel="noopener noreferrer"` (handled centrally in main.js)
- No sensitive data should be committed (API keys, credentials, etc.)
- Email is public and intentionally displayed
- Images should be optimized before committing

## SEO and Metadata

- Both HTML files have comprehensive meta tags
- Structured data (JSON-LD) for Person and ProfessionalService. The Person node mirrors the hero: `worksFor` (main titles + part-time posts), `affiliation` (Keio doctoral program), and `sameAs` (the profiles in `siteContent.social`) — keep these in sync with `profile.affiliations` / `profile.subAffiliations`
- Language alternates: `index.html` and `index.en.html` form the hreflang pair, with `x-default` → `index.en.html`. `index.ai.html` is not a translation, so it stays out of the hreflang cluster

### Crawler and AI-agent access

`index.html` / `index.en.html` render sections with JavaScript, and most AI crawlers do not run JavaScript. They get the full content from these static sources instead:

- `PROFILE.md` — served raw as `text/markdown` by GitHub Pages; advertised via `<link rel="alternate" type="text/markdown">` in every head
- `index.ai.html` — PROFILE.md embedded as static HTML, linked from the `<noscript>` fallback and listed in `sitemap.xml`
- `llms.txt` — short site index (name forms, current titles, key links); `robots.txt` points to it
- Canonical URLs set correctly
- Favicon: all three HTML heads link `favicon.ico` (`sizes="32x32"`) first, then `favicon.svg`. The SVG switches `#006e54` / `#ffffff` itself with `prefers-color-scheme`; if the artwork or `--moegi` changes, regenerate the ICO from the SVG too
- Open Graph and Twitter Card metadata included
- Update `sitemap.xml` `<lastmod>` when content changes

## Common Pitfalls and Solutions

### Horizontal Scrolling on Narrow Screens

**Cause**: a long unbreakable string (URL, DOI) or a grid track without `minmax(0, …)`
**Solution**: keep content inside `.section__body` (which wraps anywhere) and use `minmax(0, 1fr)` for grid columns

### Header Overflow Just Above the Breakpoint

**Cause**: nav labels got longer than the space available at the 1280px breakpoint
**Solution**: shorten the `nav` label or raise the breakpoint in both `css/main.css` and `js/main.js`

### Link Click Triggers Other UI

**Cause**: a click handler on an element that contains links (the old card + modal design opened a dialog while the link opened a new tab)
**Solution**: do not attach click handlers to content containers; keep links as plain anchors

## Notes for AI Coding Agents

- **Always** check `PROFILE.md` first when updating content
- Maintain bilingual parity - if you update Japanese, update English too
- Keep `index.ai.html`'s embedded PROFILE.md in sync
- Test changes by viewing the actual HTML files in a browser
- Preserve existing code style and structure
- **CRITICAL**: After layout changes, verify there is no horizontal scrolling at any width from 320px up
- Date formats must be culturally appropriate (Japanese vs English conventions)
- Keep the design text-first and moegi-centered; avoid card/bento styling

## Links and Resources

- **Live Site**: https://tomohitoy.com
- **GitHub Repository**: https://github.com/tomohitoy/tomohitoy.github.io
- **Design Reference**: https://www.susancarey.net/
- **Font Awesome Icons**: https://fontawesome.com/icons
- **Google Fonts**: https://fonts.google.com/

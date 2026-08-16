# Viewlist

**Viewlist** is a clean, ranked directory of the best free websites for movies, anime, manga, live TV, sports, music, ebooks, games, software, AI tools, ad blockers, and VPN services.

Live site: [https://viewlist.net](https://viewlist.net)

> Every good site. One clean list.

---

## Why Viewlist?

Finding useful free sites is hard. Random lists are messy. Viewlist keeps everything ranked, searchable, and organized by category - so users can quickly find alternatives and jump to the best links.

---

## Categories

Viewlist covers popular niches in one place:

| Category | Clean URL |
| --- | --- |
| Movies & TV Shows | `/movies-and-tv-shows` |
| AI Tools & Resources | `/ai` |
| Anime Streaming | `/anime-streaming` |
| Manga & Webtoons | `/manga-and-webtoons` |
| Live TV & Channels | `/live-tv-and-channels` |
| Live Sports Streams | `/live-sports-streams` |
| Music & Audio | `/music-and-audio` |
| eBooks & Audiobooks | `/ebooks-and-audiobooks` |
| Comics | `/comics` |
| Asian Drama | `/asian-drama` |
| Games | `/games` |
| Free & Open Source Software | `/free-and-open-source-software` |
| Courses & Learning | `/courses-and-learning` |
| Ad Blockers & Privacy Tools | `/ad-blockers-and-privacy-tools` |
| VPN Services | `/vpn-services` |

---

## Features

- Ranked website lists (not random)
- Fast search across sites, tags, and categories
- Clean SEO-friendly URLs (no `index.html`, no query params)
- Category filters (when configured)
- Premium + pinned highlighting for promoted sites
- Mobile-first responsive UI
- Static HTML for better SEO and crawler support
- Sitemap + structured data for Search Console discovery
- Local SVG icons (fast, no CDN dependency)

---

## Keywords / Topics

`best free sites` · `free movie sites` · `anime streaming sites` · `manga readers` · `live TV directories` · `live sports streams` · `free music sites` · `free ebooks` · `free games` · `open source software` · `AI tools directory` · `ad blockers` · `VPN services` · `website alternatives` · `ranked website list` · `Viewlist`

---

## Project structure

```text
viewlist/
├── index.html                 # Homepage
├── category.html              # Fallback category template (noindex)
├── movies-and-tv-shows        # Static category pages (extensionless)
├── anime-streaming
├── ai
├── ...
├── css/style.css              # Styles
├── js/data.js                 # Main catalog (edit this)
├── js/app.js                  # App logic
├── icons/                     # Local SVG icons
├── sitemap.xml
├── robots.txt
└── cloudpanel-nginx-cache.conf
```

---

## Edit the catalog

All rankings and website data live in one file:

```text
js/data.js
```

You can:

1. Change site name / domain / social links
2. Add / remove / reorder categories
3. Add / remove / reorder websites
4. Set `featured`, `premium`, `pinned`, and `premiumRank`
5. Add category `filters`

Ranking rule:

- Array order = normal ranking
- `premium + pinned` sites appear at the top by `premiumRank`
- `premium` only sites appear above normal sites by `premiumRank`

---

## Local preview

Open `index.html` in a browser, or serve the folder with any static server.

Example:

```bash
npx serve .
```

Then open:

- Homepage: `/`
- Category example: `/movies-and-tv-shows`

---

## Deploy notes (CloudPanel / Nginx)

This site uses extensionless category files. Use the included Nginx snippet:

```text
cloudpanel-nginx-cache.conf
```

Important:

- Serve category paths as `text/html`
- Keep `js/data.js` on no-cache / must-revalidate so ranking updates appear instantly
- Cache icons/images for long TTL

---

## SEO checklist included

- Unique titles and meta descriptions per page
- Canonical URLs
- Open Graph / Twitter cards
- Pre-rendered site names in category HTML
- ItemList structured data
- `sitemap.xml`
- `robots.txt`

---

## Community

- Discord: [Join Viewlist](https://discord.gg/2VWXMpzMj6)
- Reddit: [r/viewlist](https://www.reddit.com/r/viewlist)

---

## License

Use for your own Viewlist deployment. Keep rankings accurate and update regularly.

---

## Website

**Viewlist** — best free sites, ranked and clean.

[https://viewlist.net](https://viewlist.net)

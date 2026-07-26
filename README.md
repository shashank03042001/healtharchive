# HealthArchive — Landing Page

Annual healthcare support membership for parents living independently in India, aimed at adult children living abroad. Built with Next.js 16, Tailwind v4, and `motion` (framer-motion).

```bash
npm run dev   # http://localhost:3000
```

## Design system

- **Concept:** "The Archive Ledger" — sections numbered Entry 00–08, dashed ledger rules, passport-stamp "is-not" list, mono labels.
- **Fonts:** Outfit (display + body), IBM Plex Mono (eyebrows, tags, codes) — via `next/font`, tokens `--font-outfit` / `--font-plex-mono`.
- **Colors:** defined in `app/globals.css` `@theme` — `indigo-ha #14213D`, `indigo-deep #0B1226`, `marigold #E8983A`, `marigold-light #F3C07A`, `paper #F6EFE3`, `paper-white #FDFBF5`, `betel #3F6B4F`, `ink`, `muted`, `muted-dark`, `line`.
- **Tier coding:** Essential → betel green, Care ⭐ → marigold. Used consistently in tags, pricing, year timelines.

## Content rules (do not break)

- Visit-count facts must stay consistent everywhere: Essential = 4 home / 2 accompanied per parent; Care = 12 home / 6 accompanied per parent; bloodwork = up to 4/yr, both tiers.
- Visit allowances are **per parent** — call it out anywhere counts appear.
- Bloodwork is **need-based, not calendar-based** — never phrase it as a fixed schedule.
- The "Year with HealthArchive" section is **illustrative only** — keep the "example" badges, "e.g." month prefixes, and the footnote.

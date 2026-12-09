# SelfHostDeck

A modern, fast directory of open-source self-hosted alternatives to commercial SaaS, complete with production-ready `docker-compose.yml` recipes and an interactive multi-container stack builder.

- **Live Site:** [https://selfhostdeck.com](https://selfhostdeck.com)
- **Docker Compose Stacker:** [https://selfhostdeck.com/en/stacker](https://selfhostdeck.com/en/stacker)

<!--
## Stacker Preview

Uncomment the line below once you add a screenshot of the Docker Compose Stacker:

![SelfHostDeck Docker Compose Stacker](./public/stacker-preview.png)
-->

---

## Key Features

- **Bilingual Catalog (ES / EN):** Curated self-hosted alternatives to popular commercial SaaS (Google Photos, Notion, Trello, Slack, etc.) with real-time search, category filtering, GitHub star metrics, head-to-head comparisons, and pre-built stacks.
- **Docker Compose Stacker:** Combine multiple self-hosted applications into a single, ready-to-deploy `docker-compose.yml` with **automatic service and volume collision resolution**, host port conflict warnings, shareable stack URLs, and on-the-fly `.env` secret generation.
- **Hardware Sizer:** Real-time sizing engine that estimates minimum RAM requirements, validates `ARM64` (Raspberry Pi) vs. `x86_64` compatibility, and recommends an appropriate homelab hardware tier for your selected stack.
- **Automated Pipeline:** Automated data ingestion and enrichment workflows alongside scheduled GitHub Actions jobs to keep tool metadata, repository metrics, and backend services continuously up to date.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | [Astro](https://astro.build/) (static-first architecture + native ES/EN i18n), TypeScript, modular CSS |
| **Database** | [Supabase](https://supabase.com/) (PostgreSQL with Row Level Security) |
| **Hosting & Edge** | [Vercel](https://vercel.com/) |
| **Containerization** | [Docker](https://www.docker.com/) & Docker Compose (`docker-compose.yml` / `.env` generation) |
| **Automation** | [GitHub Actions](https://github.com/features/actions) (scheduled maintenance & automated pipelines) |

---

## Local Development

### Prerequisites

- **Node.js** `>= 22.12.0`
- **npm**

### Setup

```bash
git clone https://github.com/DenisCS0/directorio-selfhosted.git
cd directorio-selfhosted
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Astro development server |
| `npm run build` | Build the static production site into `./dist` |
| `npm run preview` | Preview the production build locally |

---

## License & Copyright

© 2026 **SelfHostDeck** — All rights reserved. See [LICENSE.md](./LICENSE.md) for full terms.

This repository is publicly available strictly for educational purposes, technical review, and portfolio showcase. Commercial use, redistribution, resale, or public redeployment of this platform or its datasets without prior written permission from the copyright holder is prohibited.

For bug reports, tool suggestions, or collaboration inquiries, feel free to open an Issue or reach out via the contact form on [selfhostdeck.com](https://selfhostdeck.com).

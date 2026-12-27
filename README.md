<div align="center">

<img src="./assets/loopio-hero.jpg" alt="LOOPIO — Intelligent Connections. Meaningful Growth." width="100%" />

<h1>LOOPIO</h1>

<p><strong>Intelligent Connections. Meaningful Growth.</strong></p>

<p>
  Open-source customer engagement, visual workflow automation, and multi-channel messaging platform — built on the <a href="https://github.com/dittofeed/dittofeed">Dittofeed</a> engine with the LOOPIO brand identity, dashboard experience, and AI assistant layer.
</p>

<p>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-B4F82B?style=for-the-badge&logoColor=0B0E11&labelColor=0B0E11" alt="MIT License" /></a>
  <a href="https://github.com/dittofeed/dittofeed"><img src="https://img.shields.io/badge/Based%20on-Dittofeed-84CC16?style=for-the-badge&logoColor=0B0E11&labelColor=0B0E11" alt="Based on Dittofeed" /></a>
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0B0E11" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Next.js-Dashboard-FFFFFF?style=for-the-badge&logo=next.js&logoColor=white&labelColor=0B0E11" alt="Next.js" />
  <img src="https://img.shields.io/badge/Yarn-4.1.1-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white&labelColor=0B0E11" alt="Yarn 4.1.1" />
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white&labelColor=0B0E11" alt="Docker Ready" />
</p>

<p>
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/ClickHouse-Analytics-FFCC01?style=flat-square&logo=clickhouse&logoColor=0B0E11" alt="ClickHouse" />
  <img src="https://img.shields.io/badge/Temporal-Workflows-141414?style=flat-square&logo=temporal&logoColor=white" alt="Temporal" />
  <img src="https://img.shields.io/badge/Email%20%7C%20SMS%20%7C%20Push%20%7C%20Webhooks-Multi--Channel-B4F82B?style=flat-square&labelColor=0B0E11" alt="Multi-Channel Messaging" />
</p>

<br />

<img src="./assets/loopio-dashboard.png" alt="LOOPIO Dashboard Preview" width="100%" />

</div>

---

## Overview

**LOOPIO** is a unified, self-hostable customer engagement monorepo combining the full production-proven **Dittofeed** runtime stack with:

- **Brand Identity System:** `#0B0E11` obsidian dark surface and `#B4F82B` electric lime accent, vector SVG & high-resolution PNG logos, and custom favicon assets (`logo.svg`, `logo.png`, `favicon.svg`, `favicon.png`, `favicon.ico`).
- **LOOPIO Dashboard Experience:** Customized header, metadata, navigation palette, journey node styling, and dedicated landing/home experience.
- **Built-in AI Assistant Layer:** `LoopioAiAssistant` drawer UI paired with an authenticated `/api/ai/assistant` endpoint and process-local rate limiting.
- **Complete Upstream Documentation:** Full `packages/docs` documentation workspace merged back alongside all core runtime packages.

## Core Capabilities

- **Visual Customer Journeys:** Event-triggered, time-delayed, and segmented automation workflows powered by Temporal.
- **Multi-Channel Messaging:** Email, SMS, Mobile Push, and Webhook broadcasts and transactional triggers.
- **Rich Email Editor (`Emailo`):** Block-based email template editor built with TipTap and ProseMirror.
- **Dynamic Segmentation & Analytics:** Real-time user properties, behavioral cohorts, and ClickHouse event analytics.
- **Developer & Self-Hosting Ready:** Docker Compose (standard & lite profiles), Helm charts, Git workflows, and admin CLI.


## Product Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./assets/loopio-journey-builder.jpg" alt="LOOPIO Visual Journey Builder" width="100%" />
      <br /><sub><strong>Visual Journey Builder</strong> — Event-triggered branching workflows</sub>
    </td>
    <td width="50%" align="center">
      <img src="./assets/loopio-analytics-ai.jpg" alt="LOOPIO Campaign Analytics & AI Assistant" width="100%" />
      <br /><sub><strong>Campaign Analytics & AI Assistant</strong> — Live KPIs & smart copy generation</sub>
    </td>
  </tr>
</table>

## Monorepo Architecture

| Package | Path | Responsibility |
| --- | --- | --- |
| **Dashboard** | `packages/dashboard` | Next.js web app, LOOPIO branding, visual journey builder, and AI assistant UI |
| **API** | `packages/api` | Fastify REST API for events, segments, broadcasts, journeys, and subscriptions |
| **Worker** | `packages/worker` | Temporal worker processing asynchronous journeys and message delivery |
| **Backend Lib** | `packages/backend-lib` | PostgreSQL (Drizzle), ClickHouse, messaging providers, and domain logic |
| **Isomorphic Lib** | `packages/isomorphic-lib` | Shared TypeScript types, schemas (TypeBox), constants, and utilities |
| **Emailo** | `packages/emailo` | Embeddable visual email template editor |
| **Lite** | `packages/lite` | Combined single-container deployment runtime |
| **Admin CLI** | `packages/admin-cli` | Bootstrap, migration, and workspace administration CLI |
| **Docs** | `packages/docs` | Upstream documentation site and guides |

## Quick Start

### Prerequisites

- **Node.js** 20+
- **Yarn** 4.1.1 (pinned via `packageManager` in `package.json`)
- **Docker** & **Docker Compose** (for PostgreSQL, ClickHouse, and Temporal)

### 1. Configure Environment

```bash
cp .env.example .env
```

Review and set your database credentials, secret keys, and optional messaging/AI provider keys inside `.env`. Never commit `.env` or production secrets.

### 2. Install Dependencies

```bash
yarn install
```

### 3. Start Infrastructure

```bash
# Standard development stack
docker compose up -d

# Or memory-constrained lite profile (uses clickhouse_config.lite.xml)
docker compose -f docker-compose.lite.yaml up -d
```

### 4. Run the Dashboard

```bash
yarn dev
```

Open `http://localhost:3000` in your browser.

### Useful Scripts

| Command | Description |
| --- | --- |
| `yarn dev` | Start the LOOPIO dashboard in development mode |
| `yarn build` | Build the dashboard package |
| `yarn build:all` | Build all workspaces |
| `yarn check:all` | Run TypeScript checks across all workspaces |
| `yarn lint:all` | Run ESLint across all workspaces |
| `yarn admin` | Run the `admin-cli` tool |

## Brand Assets

| Asset | Path |
| --- | --- |
| Hero Banner | `assets/loopio-hero.jpg` |
| Journey Builder Showcase | `assets/loopio-journey-builder.jpg` |
| Analytics & AI Showcase | `assets/loopio-analytics-ai.jpg` |
| Primary Logo Banner | `assets/loopio-logo.png` |
| Dashboard Showcase | `assets/loopio-dashboard.png` |
| Vector Logo (App) | `packages/dashboard/public/logo.svg` |
| Vector Favicon (App) | `packages/dashboard/public/favicon.svg` |
| PNG Logo & Favicon | `packages/dashboard/public/logo.png`, `favicon.png`, `favicon.ico` |

## Upstream Attribution & Licensing

This repository is distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for full license terms and [`NOTICE`](./NOTICE) for upstream attribution details.

- **Upstream Engine:** Derived from [Dittofeed](https://github.com/dittofeed/dittofeed), Copyright © 2023 Idea Market inc. (MIT License).
- **LOOPIO Customizations:** Branding assets, visual theme palette, README/documentation presentation, dashboard integration, and AI assistant extensions, Copyright © 2026 Loopio (MIT License).

> **Deployment Note:** The inherited `render.yaml` still references upstream Dittofeed container images. Build and deploy from local LOOPIO Dockerfiles when self-hosting.

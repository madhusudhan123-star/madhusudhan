# Madhu Sudhan — Portfolio, reference-structured revision

A Next.js App Router, React, TypeScript and Tailwind CSS portfolio. This revision replaces the previous dark/lime design with an editorial layout based on the **public information hierarchy** of https://www.sergij14.dev/: compact navigation, minimal name/title hero, grouped skills, numbered case studies, role/scope/outcome blocks, standalone article pages, and side-project previews. All copy is Madhu's; no third-party code, identity, images or case-study claims are copied.

## Important: exact colour and typography matching

The reference's public text and section hierarchy were accessible during development, but the rendered CSS, screenshots and actual colours were not. The shipped palette is a **provisional neutral fallback**, not an assertion that the reference looks exactly this way. The included optional browser sampler reads computed public styling directly from the reference when you run it on your internet-connected machine. It writes a separate override block to `app/reference-theme.css` with observed colours, font families/sizes/weights, button/card radii, width and available spacing values. Desktop and mobile screenshots plus sampled values are saved in `reference-audit/` for your comparison. It does not copy source code, images or font files. A visual review is still necessary: exact pixel equivalence is not guaranteed, and a font might not be installed locally.

## Run locally

Requires Node.js 20.9 or later (22 recommended).

```bash
npm install
# Optional: match the reference's observed colours and typography before starting.
npx playwright install chromium
npm run match-reference
npm run dev
```

Open http://localhost:3000. To sample the reference in its dark system colour scheme instead, run `REFERENCE_SCHEME=dark npm run match-reference` on macOS/Linux, or set the equivalent environment variable in Windows. The sampler is optional: the portfolio works without it. If the reference site cannot be reached or changes its structure, the sampler exits with an error and the previous stylesheet remains unchanged. To undo the sampler, remove the `LIVE_REFERENCE_TOKENS` block in `app/reference-theme.css`.

## Build and deploy

```bash
npm run typecheck
npm run build
npm run start
```

Static HTML is exported to `out/`. Upload to Vercel or another static hosting provider. No database or separate backend is required. The npm registry was unavailable during generation, so a full Next.js production build has not been executed in the generation environment. The source was checked via TypeScript transpilation and an offline browser preview; verify the actual build on your machine.

## Customize

- `lib/content.ts`: resume facts, all 40 project links, skills, experience, case studies, and social links.
- `components/portfolio.tsx`: home page, navigation, selected work and side project descriptions.
- `components/case-article.tsx`: standalone case study layout and illustrative flow diagrams.
- `components/project-archive.tsx`: searchable 40-link list, category selection and expansion.
- `app/reference-theme.css`: centralized tokens (all are editable; sampler updates its override block).
- `app/globals.css`: responsive layout and component styling, with Tailwind CSS.
- `app/selected-work/[slug]/page.tsx`: statically generated case-study routes.
- `public/madhu-sudhan-resume.pdf`: updated resume included from previous revision.
- `public/project-previews/`: optional genuine project screenshots. Use the filenames and enable their IDs as documented there. Until supplied, the cards show explicitly labelled conceptual diagrams instead of fabricated screenshots.

## Content decisions

- 40 unique project links: all 37 in the latest brief plus Zyppys, Physio Chandra and Unitee. Alternate deployments remain separate links, not separate claimed client engagements.
- 6 detailed case studies: Creators Touch client work, Zyppys, internal chat, e-commerce automation, Unitee wallet and Schedule. Results are scope/feature facts from the provided resume, not invented percentages or business metrics.
- No unprovided certificates, passwords, employer architecture diagrams or project-specific technology claims. No private chats or data. Confirm permission to publicly share internal tools and verify all project URLs and project categories before publishing.

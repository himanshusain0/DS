# DIOMIR Professional

DIOMIR Professional is a prestige hair care website built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Motion for React, and Lucide React.

## Run locally

```powershell
npm run dev
```

## UI architecture

Aceternity UI is the preferred source for new animated visual components. Components are kept in `src/components/ui/3d-card.tsx` and use the existing `@/lib/utils` class helper, Tailwind tokens, and installed `motion` package. The free Aceternity 3D Card pattern is adapted in `src/components/ui/3d-card.tsx` and used by product cards. The sticky header now uses a reduced-motion-aware resizable animation inspired by the free Aceternity Resizable Navbar pattern. The shared Button API also renders the gold moving-border effect across site buttons.

The official Aceternity registry is configured in `components.json`. Its CLI install was attempted but this environment denied the registry network connection. The 3D Card source was reviewed from the official public registry and manually adapted to this app. `clsx` and `tailwind-merge` were added for the typed shared `cn()` utility; `motion` was already installed.

Existing shadcn/Radix components remain where they provide working behavior or accessibility: Dialog and Command for product search, Sheet for the mobile menu, Accordion for FAQs, Embla for reviews, and Button as the shared button API. These preserve focus handling, Escape behavior, keyboard navigation, and existing routes. Sonner remains for notifications. Unused UI files and packages have not been deleted while these imports remain.

See [the migration map](docs/ui-migration.md) for the current status and retained dependencies. See [Phase 03 asset requirements](docs/phase-03-assets.md) for client assets and content requiring verification.

## Future integrations

Google Sheets configuration placeholders are documented in `.env.example`. Integration work remains for a later phase; no API calls or secrets are included here.




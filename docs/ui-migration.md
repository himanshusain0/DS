# UI migration map: Aceternity UI adoption

This is an incremental visual migration. Existing routing, product data, search behavior, navigation configuration, brand tokens, layout, Sonner setup, and page content remain in place.

## Current mapping

| Existing surface | Current implementation | Aceternity migration status |
| --- | --- | --- |
| Product cards | App product card plus shared artwork | Uses `src/components/ui/3d-card.tsx`, a reduced-motion-safe adaptation of the official free 3D Card pattern. Product links, price, size, and enquiry URL remain unchanged. |
| Sticky header | Existing route-aware header and shared nav configuration | Resizes between 80px and 68px on scroll using Motion, following the free Resizable Navbar interaction pattern. Search, links, active route state, partner CTA, and mobile drawer stay intact. |
| Shared buttons | Existing Button API and Radix Slot | Every shared Button now includes a slim animated gold border around the existing brand variant, size, Link slot, and focus styles. Motion is omitted when reduced motion is requested. |
| Product search | Existing Dialog and Command components | Retained for accessible focus management, Escape handling, keyboard selection, and routing. |
| Mobile menu | Existing Radix Sheet and links | Retained for focus management, scroll locking, Escape, and closing on navigation. |
| FAQ | Existing Accordion primitive | Retained for keyboard and screen-reader behavior; brand styling and content remain. |
| Reviews | Embla carousel and approved-review data | Retained; current approved data is empty, so no fabricated review content is shown. |
| Notifications | Sonner | Retained. |

## Registry and compatibility

`components.json` includes the official `@aceternity` registry URL. The official docs list React 19, Tailwind CSS v4, and TypeScript as supported and use imports from `motion/react`; the project already meets those requirements. The registry CLI was attempted but network access to `ui.aceternity.com` was denied from the shell environment. The public `3d-card` registry source was therefore reviewed and manually adapted.

Official references:

- [Aceternity installation](https://ui.aceternity.com/installation)
- [Aceternity 3D Card Effect](https://ui.aceternity.com/components/3d-card-effect)
- [Aceternity Resizable Navbar](https://ui.aceternity.com/components/resizable-navbar)

## Dependency decisions

Added `clsx` and `tailwind-merge` for `src/lib/utils.ts`. No dependencies were removed. `motion`, `lucide-react`, and `cn` remain in use. Radix UI, cmdk, Embla Carousel, and Sonner remain because they are used by accessible and functional interactions listed above. The existing shadcn component files remain available for those uses.

## Future visual development

Use the requested `src/components/ui/3d-card.tsx` location for this Aceternity card API; additional copied components can live in `src/components/aceternity/`. Keep app-specific components in their existing `home`, `products`, `reviews`, `layout`, and `common` folders. Adapt examples to the ivory, burgundy, gold, product blue, Cormorant Garamond, and Manrope tokens; prefer reduced-motion support and avoid decorative effects that obscure content.

## Assets and pending verification

Product and lifestyle photography is not present. Current product illustrations are labelled placeholders. Ingredient mappings, label-specific claims, MRP tax treatment, and genuine approved customer reviews still require client verification. Details are listed in `docs/phase-03-assets.md`.




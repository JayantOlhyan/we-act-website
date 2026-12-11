# WeAct Global Website (`weactglobal.com`)

Production lead-capture website for **WeAct Global Solutions (OPC) Pvt. Ltd.** — built by Jayant Systems following `DESIGN.md` and the Jayant Systems Frontend Stack Rules.

---

## Project Status

- [x] **Design Foundation (`DESIGN.md`) & Client Go-Live Checklist (`CLIENT_INFO_REQUIRED.md`)**:
  - Locked Daylight Architectural White (`#FDFDFB` / `#F5F3EE` / `#FFFFFF`) + solid WeAct Charcoal (`#282828`) + solid WeAct Signal Orange (`#F08030`) with zero AI gradients, glows, decorative dots, or invented codes
  - Created `CLIENT_INFO_REQUIRED.md` documenting every pending client sign-off, optional logo/testimonial/metric approval, asset upgrade, and DNS/analytics credential required before pointing `weactglobal.com` live
- [x] **Competitive Research (`research/`)**: Reference website benchmarks (`Perfios.ai` live 3D-scroll teardown, `AuthBridge`, `Netrika Consulting`, `IDfy`, `Signzy`, `Kroll`, `First Advantage`, `SGS`) and copy/compliance/attribution matrix.
- [x] **Editorial Stand-In Photography (`public/images/`)**:
  - 6 cohesive daylight editorial photographs (`hero-field-ops.jpg`, `field-verification.jpg`, `insurance-kyc.jpg`, `merchant-audit.jpg`, `field-it-engineer.jpg`, `dealer-audit.jpg`) eliminating visual duplication across the Hero, Practice Cards, Sector Switcher, and Service Pages (ready to swap with real WeAct field photos once supplied — tracked in `CLIENT_INFO_REQUIRED.md`)
- [x] **Complete 7-Route B2B Architecture**:
  - `/` — Daylight Hero with verified corporate/SLA credentials, Three Core Field Practices, 5-chapter 3D scroll narrative (`HomeScrollStory` with "Why Partner With WeAct Global", Field-to-ERP Architecture Bar, Interactive Sector Switcher, Interactive Verification Lifecycle Console), Interactive 3-Zone PAN-India Coverage Map (`indiamap` state-by-state SVG covering all 28 states & 8 UTs including Jammu & Kashmir and Ladakh across `North`, `South`, and `East` zones), ISO 9001:2015 Controls + Company at a Glance Ledger, and Director Desk Enquiry
  - `/verification-kyc`, `/merchant-onboarding`, `/field-it-support` — Full buyer-specific landing pages with cross-practice navigation, pre-selected enquiry forms, WhatsApp/Call, and Company Profile links
  - `/company-profile`, `/thank-you`, `/privacy` — Gated 5-page PDF download (`public/WeAct_Global_Company_Profile_Vendor_Empanelment.pdf`), confirmation + WhatsApp escalation, and DPDP Act 2023 privacy notice
  - **Calm B2B Motion & Immersive Route Transitions**: Slow quintic full-page glide (`SmoothScrollProvider`) on every `#enquiry` trigger, airy daylight page-to-page transitions (`src/app/template.tsx`), animated proof counters (`AnimatedMetric`), `AnimatePresence` switcher crossfades, Audit-Ready Report Specimen grid, and `Reveal` card entrances, all honoring `prefers-reduced-motion`
  - **Micro-Interaction System** (Jayant Systems `micro-interactions` skill): shared spring/fade tokens (`src/lib/motion.ts`), global `<MotionConfig reducedMotion="user">` (`src/components/motion-provider.tsx`), non-destructive CSS reduced-motion rule in `src/app/globals.css`, spring press feedback on every button (`MotionButton` + `active:scale-[0.97]` on link-buttons via `src/components/ui/button-variants.ts`), sliding `layoutId` tab indicators (header nav with `aria-current="page"`, sector switcher, lifecycle console, India zone selector), direction-aware panel slides, spring-driven proof counters, Menu/X and submit-state icon morphs, animated mobile menu (Escape to close), and gate-form to download-card crossfade. Route transitions now settle in about 350ms, and hover-zoom only runs on hover-capable pointers
  - **Brand & SEO Polish**: Vector SVG favicon (`src/app/icon.svg`), dynamic OpenGraph social card (`src/app/opengraph-image.tsx`), branded 404 page (`src/app/not-found.tsx`), canonical/Twitter metadata, and `Organization` JSON-LD structured data
- [x] **Attribution & Enquiry Pipeline**: First-touch UTM capture (`src/lib/attribution.ts`, upgrades direct-visit sessions when incoming UTM parameters arrive), honeypot spam trap, server-side `zod` validation (`/api/enquiry`), Resend email hook, and production Netlify Forms static registry (`public/__forms.html`, skipped on `localhost`).
- [x] **Build, Lint, E2E Form & Multi-Aspect-Ratio Browser QA**:
  - Verified `npm run typecheck`, `npm run lint` (`0` warnings, `0` errors), and `npm run build` (all 15 routes including `/icon.svg`, `/opengraph-image`, and `/_not-found`)
  - Verified live across desktop (`1440x900`) and mobile (`375x812`) viewports, sector tabs (including rapid switching and keyboard `Tab`/`Enter`), lifecycle console, India SVG map state clicks, mobile Escape-to-close menu, and live E2E submission of both the Enquiry Form (`/api/enquiry` `200 OK` -> `/thank-you`) and Company Profile Gate Form (`/api/enquiry` `200 OK` -> PDF unlock, with responsive button wrap)
- [ ] **Remaining Go-Live Items**: See `CLIENT_INFO_REQUIRED.md` (client approvals, Netlify deploy, `weactglobal.com` DNS, GA4/LinkedIn IDs, and mobile Lighthouse audit).

---

## Stack

- **Framework:** Next.js 15 (App Router) + TypeScript (strict)
- **Styling:** Tailwind CSS v4 (CSS-first tokens in `src/app/globals.css`)
- **UI Primitives:** shadcn/ui (`components.json` configured with `@magicui` and `@kibo-ui` registries)
- **Forms & Validation:** `react-hook-form` + `zod` (client & server)
- **Motion:** `motion` (`motion/react`), shared tokens in `src/lib/motion.ts`, interruptible springs, reduced-motion falls back to opacity fades
- **Icons:** `lucide-react`
- **Hosting & Forms:** Netlify (`netlify.toml` + `public/__forms.html`)

---

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

### Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Compliance & Content Guardrails

- **Approved figures only:** `3,200+` trained field staff, `585+` cities, `10,000+` PIN codes, `1M+` verifications delivered, `ISO 9001:2015` certified, `48–72 hour` turnaround commitments (subject to scope & SLA).
- **Zero unapproved claims:** No client names, logos, testimonials, or contextual performance percentages are published until WeAct provides written confirmation.
- **DPDP Act 2023:** Every form requires explicit consent linking to `/privacy`.

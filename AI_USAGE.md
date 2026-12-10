# AI Evidence & Prompt Engineering Log — UI Pirates (AVYAKT 5.0)

## 1. Master Prompt Used to Architect the Innotech Club Website

> Design and build a globally responsive, animated, accessible website for **Innotech Club** (CSE Department, GIET University, Gunupur — tagline: *"Pioneering Tomorrow's Tech Today"*), created for the **UI Pirates — Design the Innotech Nexus** challenge under **AVYAKT 5.0**.
>
> **Verified Assets & Data (`Ruturaj998/ui_pirates`)**:
> - Official dark & light logos (`logo-dark.jpeg`, `logo-light.webp`, `favicon.png`) and 9 verified photographs (`p1.webp`–`p9.webp`) from the October 7, 2026 Recruitment Session at GIET University Administrative Block.
> - Four technical domains: **Web Development**, **AI / ML**, **Design**, and **Competitive Programming**.
> - Clearly separate verified facts from sample/demo content (mark demo intake form, demo dispatch alerts, and pending official social handles explicitly).
>
> **Architecture & Component Stack**:
> - **Meta Astryx (`@astryxdesign/core` + `@astryxdesign/theme-neutral`)**: Custom `defineTheme` (`innotechTheme`) with dual dark/light color tokens (`#FBD50A` Gold & `#2E9DDE`/`#0E6BA8` Cyan-Blue), `<Theme>`, `<Button>`, `<Badge>`, `<Card>`, `<TabList>`/`<Tab>`, `<SegmentedControl>`, `<Dialog>`/`<DialogHeader>`, `<Drawer>`/`<DrawerHeader>`, `<TextInput>`, `<Selector presentation="adaptive">`, `<TextArea>`, and `<Switch>`.
> - **React Bits (`reactbits.dev`)**: `<Aurora>` WebGL2 animated shader hero, `<BlurText>`, `<DecryptedText>`, `<ShinyText>`, `<CountUp>`, `<SpotlightCard>`, `<TiltedCard>`, `<Magnet>`, and `<ClickSpark>` (with full `prefers-reduced-motion` safety).
> - **UI/UX Pro Max (`nextlevelbuilder/ui-ux-pro-max-skill`)**: Tech Startup + Developer Mono typography (`Space Grotesk` + `DM Sans` + `JetBrains Mono`), Bento Grid layout, >=4.5:1 WCAG AA color contrast in both dark and light modes, `>=44px` interactive touch targets, blur-triggered form validation that clears immediately on fix, keyboard-accessible dialogs/lightbox, and a detailed 4-column global responsive footer.

---

## 2. Iterative Refinements Applied

1. **Dual-Theme Logo & Contrast Pairing**:
   - Extracted both dark-background (`9.38.47 AM.jpeg`) and light-background (`9.38.48 AM.jpeg` / `logo.webp`) official Innotech logos from `innotech logo.zip` so dark mode never renders an awkward white box around the emblem.
   - Calibrated light-mode accent to `#0E6BA8` (Ocean Blue) and dark-mode accent to `#FBD50A` (Innotech Gold) inside Astryx `defineTheme` so contrast exceeds 4.5:1 across both modes.
2. **Authentic Event Evidence Integration**:
   - Verified session timestamps and venue directly from the GPS metadata in the official recruitment photos (`07 Oct 2026 · Administrative Block, GIET University, Gunupur, Odisha`).
   - Recreated the actual Q12 Linear Regression Kahoot quiz visible on the seminar hall projector in `p8.webp` as an interactive mini-quiz card inside the Events section.
3. **Accessibility & Mobile Ergonomics**:
   - Replaced custom un-trapped mobile menus with Meta Astryx `<Drawer>` and replaced plain modals with `<Dialog>` + keyboard ArrowLeft/ArrowRight lightbox support.
   - Enforced `overflow-x: clip` and responsive Bento grids across `375px`, `768px`, `1024px`, and `1440px` viewports.

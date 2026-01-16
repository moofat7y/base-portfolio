I have analyzed your requirements and the current environment. The directory is empty, so I will start by initializing a fresh Next.js 16 project and then build out the requested architecture.

Here is the implementation plan:

# Next.js 16 Portfolio Implementation Plan

## 1. Project Initialization & Setup
- Initialize Next.js 16 project with:
  - TypeScript, Tailwind CSS, ESLint, App Router, src directory (optional but recommended for clean structure, or we can stick to root `app` as requested `app/` vs `features/` implies root level structure). I will use the root structure to match your specific folder requirements exactly.
  - Import alias `@/*`.
- Install additional dependencies: `gsap`, `clsx`, `tailwind-merge` (for robust class handling).

## 2. Architecture & Folder Structure
- Create the mandatory folder structure:
  - `app/` (Routing, Layouts, SEO)
  - `features/` (Domain logic: `hero`, `projects`, `contact`)
  - `components/` (Shared UI: `ui`, `layout`)
  - `lib/` (Utils, constants)
  - `hooks/` (Custom hooks: `useGsapScroll`)
  - `data/` (Static content)
  - `styles/` (Global styles)

## 3. Core Configuration
- **Tailwind**: Configure colors, fonts (Inter/Geist), and dark mode.
- **Fonts**: Setup `next/font` for optimized loading.
- **Types**: Define strict interfaces for `Project`, `Skill`, etc.

## 4. Base Components & Utilities
- **Utils**: `cn` helper for Tailwind class merging.
- **Hooks**: Implement `useGsapScroll` for isolated, accessible animations.
- **UI Components**:
  - `Container`: For consistent max-width and padding.
  - `SectionWrapper`: Semantic `<section>` wrapper with spacing.
  - `AnimatedText`: Reusable text reveal component.
  - `Navbar` & `Footer`: Responsive layout components.

## 5. Feature Implementation
- **Data Layer**: Populate `data/projects.ts` and `data/skills.ts` with placeholder data adhering to types.
- **Home Page**:
  - Hero Section (Entrance animation).
  - Tech Stack (Grid layout).
  - Featured Projects (Card components).
- **Inner Pages**:
  - `/projects`: Grid view of all projects.
  - `/about`: Bio and experience.
  - `/contact`: Simple contact layout/CTA.

## 6. SEO & Performance
- **Metadata**: Implement `generateMetadata` for dynamic SEO tags.
- **Files**: Create `sitemap.ts` and `robots.ts` using Next.js Route Handlers/Metadata API.
- **Optimization**: Ensure semantic HTML, proper image loading, and dynamic imports if needed.

## 7. Verification
- Verify strictly typed code.
- Check GSAP animations (client-side only, reduced-motion safe).
- Validate folder structure alignment with requirements.

I am ready to start with Project Initialization. Shall I proceed?
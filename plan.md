# Implementation Plan: CBE Resource Center

Building a specialized resource center for "CBE" (likely referring to Competency-Based Education or a specific organization like Commercial Bank of Ethiopia, but we will design for a generic high-professionalism "Competency-Based Education" resource hub unless clarified).

## Scope Summary
- **Landing Page:** Hero section with search, featured resources, and categories.
- **Resource Directory:** Searchable and filterable list of documents, guides, and tools.
- **Resource Detail View:** Individual pages for resources with descriptions, download links/previews.
- **Categorization:** Logical grouping by topic, format (PDF, Video, Link), and difficulty level.
- **Professional UI:** Clean, trustworthy design using shadcn/ui components.

## Non-Goals
- Real-time collaboration features.
- User accounts/authentication (will use mock state for now).
- Server-side database (client-only persistence if needed).

## Assumptions & Open Questions
- **Assumption:** "CBE" refers to Competency-Based Education.
- **Question:** Does the user have specific branding (colors/logos) for "CBE"? I will default to a professional blue/gold palette often associated with institutional resource centers.
- **Question:** Is there a specific set of initial resources? I will provide high-quality placeholder data.

## Affected Areas
- **Frontend:** New pages (Home, Resources, Detail), New components (Resource Card, Search Bar, Filter Sidebar).
- **Assets:** Placeholder icons/images for resource types.

## Ordered Phases

### Phase 1: Setup & Data Structure
- Define the `Resource` type and create a mock dataset in `src/data/resources.ts`.
- Deliverable: Mock data file.
- Owner: `frontend_engineer`

### Phase 2: Core Layout & Navigation
- Update `App.tsx` with a professional layout including a Header and Footer.
- Implement basic routing (Home, Directory, Detail).
- Deliverable: Functional navigation.
- Owner: `frontend_engineer`

### Phase 3: Home & Resource Discovery
- Build the Hero section with a prominent search bar.
- Build "Featured Resources" and "Browse by Category" sections.
- Deliverable: Landing page UI.
- Owner: `frontend_engineer`

### Phase 4: Resource Directory & Filtering
- Build the main `/resources` page.
- Implement client-side filtering by category, format, and search query.
- Deliverable: Searchable/filterable resource list.
- Owner: `frontend_engineer`

### Phase 5: Resource Detail & Polish
- Create the individual resource page.
- Add "Related Resources" suggestions.
- Final CSS/Theme polish.
- Deliverable: Complete functional application.
- Owner: `quick_fix_engineer` (for polish/styling)

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Setup data and core UI framework.
2. quick_fix_engineer — Final styling and polish.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Create mock data, setup routing, build the Home page, and the Resource Directory with filtering logic.
- **Files:** `src/data/resources.ts`, `src/App.tsx`, `src/pages/Home.tsx`, `src/pages/Directory.tsx`, `src/components/ResourceCard.tsx`.
- **Depends on:** none
- **Acceptance criteria:** Users can browse resources, search by name, and filter by category.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:** Finalize the Detail page and apply professional styling/theming (e.g., CBE colors).
- **Files:** `src/pages/ResourceDetail.tsx`, `src/index.css`.
- **Depends on:** frontend_engineer
- **Acceptance criteria:** UI looks professional and the Detail page displays all mock metadata correctly.

# Polirank Frontend

## Project Overview

Polirank is a professor rating platform for the Politecnico Colombiano (El Poli). Students authenticate with their institutional email (`@elpoli.edu.co`), browse professors, view ratings, and submit reviews. Admins can manage users and moderate reported reviews.

## Tech Stack

- **Framework**: React 19 (JavaScript, not TypeScript) with Vite 7
- **Routing**: React Router DOM v7
- **Styling**: Tailwind CSS 3 + shadcn/ui (New York style, JSX not TSX)
- **UI Components**: Radix UI primitives via shadcn/ui (`src/components/ui/`)
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios (configured in `src/lib/api.js`)
- **Auth**: Supabase for auth provider + custom backend JWT
- **Notifications**: Sonner (toast)
- **Charts**: Recharts
- **Fonts**: Manrope (body) + Outfit (headings)

## Project Structure

```
src/
  App.js              # Router + route guards (ProtectedRoute, AdminRoute)
  index.js            # Entry point
  index.css           # Global styles, CSS variables, Tailwind imports
  App.css             # App-specific styles
  lib/
    api.js            # Axios instance + API modules (auth, profesores, resenas, admin)
    supabase.js       # Supabase client init
    utils.js          # cn() helper + avatar URL generator
  pages/
    Landing.js        # Login/Register (institutional email validation)
    Home.js           # Professor listing, search, Top 3 podium
    ProfesorDetalle.js # Professor detail + reviews
    CrearResena.js    # Create review form
    Perfil.js         # User profile
    Admin.js          # Admin panel (users, reported reviews)
  components/
    ui/               # shadcn/ui components (DO NOT edit manually, use shadcn CLI)
    Footer.js
    GlassCard.js
    ProfesorCard.js
    ReviewCard.js
    SearchBar.js
    StarRating.js
    Top3Podium.js
    Modal.js
    ReportReviewModal.js
  hooks/
    use-toast.js
```

## Key Conventions

### Language
- The codebase is in **Spanish** (variable names, UI text, API endpoints). Maintain this convention.
- Code comments and CLAUDE.md files can be in English or Spanish.

### Path Aliases
- `@/` maps to `src/` (configured in `vite.config.js` and `jsconfig.json`)

### API Layer
- All backend calls go through `src/lib/api.js`
- API modules: `authAPI`, `profesoresAPI`, `resenasAPI`, `adminAPI`
- Auth token stored in `localStorage` as `token`, user data as `usuario`
- Backend URL configured via `VITE_BACKEND_URL` env variable

### Environment Variables
- `VITE_BACKEND_URL` - Backend API base URL
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key
- Legacy `REACT_APP_*` prefixes also supported for CRA compatibility

### Styling
- Use Tailwind utility classes; custom colors prefixed with `poli-` (e.g., `poli-green`, `poli-yellow`, `poli-dark`, `poli-leaf`)
- Glass morphism effects used throughout (`backdrop-blur`, `bg-*/80`, `border-white/10`)
- Dark theme by default (background: `#001a03`)
- shadcn/ui components are in `src/components/ui/` -- add new ones via `npx shadcn@latest add <component>`

### Component Patterns
- Pages are in `src/pages/`, reusable components in `src/components/`
- State management: local state with `useState` + `useEffect` (no global store)
- Auth guards: `ProtectedRoute` (requires token) and `AdminRoute` (requires admin role)

## Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Build for production (output: build/)
npm run preview  # Preview production build
```

## Git Workflow

- **Main branch**: `master`
- **Development branch**: `develop`
- Work on feature branches from `develop`, merge to `develop`, then to `master`

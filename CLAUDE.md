# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

All commands should be run from the root of the project:

- `npm run dev` - Starts the development server at `localhost:4321`
- `npm run build` - Builds the production site to `./dist/`
- `npm run preview` - Previews the build locally before deploying
- `npm run astro ...` - Runs Astro CLI commands (e.g., `npm run astro add`, `npm run astro check`)

## Project Architecture

This is an Astro 5.x project using the "basics" starter template with TypeScript support. The project follows Astro's standard conventions:

### Core Structure
- **Pages**: Located in `src/pages/` - these become routes (e.g., `index.astro` becomes `/`)
- **Components**: Located in `src/components/` - reusable Astro components
- **Layouts**: Located in `src/layouts/` - page layout templates that wrap content
- **Assets**: Static assets in `src/assets/` (processed) and `public/` (static)

### Component Architecture
- **Layout.astro**: Base HTML layout with meta tags, provides `<slot />` for page content
- **Welcome.astro**: Main landing page component with hero section and styled content
- **index.astro**: Homepage that imports and uses the Welcome component within Layout

### Key Technologies
- **Astro 5.x**: Static site generator with component islands architecture
- **TypeScript**: Configured with strict settings (`astro/tsconfigs/strict`)
- **CSS**: Component-scoped styles using Astro's built-in styling

### Build Configuration
- Uses standard Astro configuration (minimal setup in `astro.config.mjs`)
- TypeScript strict mode enabled
- Builds output to `./dist/` directory
- Development server runs on port 4321
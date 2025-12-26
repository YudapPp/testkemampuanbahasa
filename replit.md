# NihonGo - Japanese Character Learning App

## Overview

NihonGo is a web-based Japanese language learning application focused on teaching Hiragana, Katakana, and basic Kanji characters. The app features an interactive quiz system with score tracking and a global leaderboard. Built with a modern React frontend and Express backend, it uses a dark cyberpunk/Tokyo-inspired design theme.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for page transitions and interactions
- **Effects**: canvas-confetti for celebration animations

The frontend follows a pages-based structure:
- `Home` - Category selection (Hiragana, Katakana, Kanji)
- `Quiz` - Interactive character learning quiz
- `Leaderboard` - Global score rankings

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **API Design**: REST endpoints defined in `shared/routes.ts`
- **Validation**: Zod schemas for input validation

The backend uses a simple storage layer pattern:
- `storage.ts` - Database operations abstraction
- `routes.ts` - API endpoint handlers
- `db.ts` - Database connection setup

### Data Storage
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Schema**: Single `scores` table tracking quiz results with category, score, total questions, and timestamp
- **Migrations**: Drizzle Kit for schema management (`db:push` command)

### Build System
- **Development**: Vite dev server with HMR
- **Production**: esbuild for server bundling, Vite for client
- **Shared Code**: Common types and schemas in `shared/` directory

## External Dependencies

### Database
- PostgreSQL database (required via DATABASE_URL environment variable)
- Drizzle ORM for database operations
- connect-pg-simple for session storage (if sessions are added)

### Frontend Libraries
- @radix-ui/* - Accessible UI primitives
- framer-motion - Animation library
- canvas-confetti - Visual effects
- @tanstack/react-query - Data fetching and caching

### Fonts (External)
- Google Fonts: Inter, Space Grotesk, Noto Sans JP (for Japanese characters)

### Development Tools
- Replit-specific plugins for development (cartographer, dev-banner, error overlay)
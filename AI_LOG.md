# AI_LOG.md

## Tools Used

| Tool | Purpose |
|---|---|
| Claude (Anthropic) | Frontend-code generation, UI design, documentation |
| Gemini | Backend-code generation, documentation |

## What AI Generated

- NestJS module scaffolding (auth, tasks, users)
- Mongoose schemas and DTO validation classes
- JWT strategy and guard setup
- Tailwind UI layout and component styling
- ARCHITECTURE.md and README structure

## What Was Reviewed and Changed

- Removed `@nestjs/config` dependency — replaced with plain `dotenv/config` import in `main.ts`
- Verified all enum values match between backend schema and frontend form fields
- Adjusted Tailwind color palette to use custom `ink` scale instead of generic grays
- Confirmed auth guard is applied to all task routes
- Tested that `localStorage` hydration runs client-side only to avoid SSR mismatch
- Added the important details in ARCHITECTURE.md
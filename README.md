# Gymapplicatie

Een moderne gymapp waarmee users kunnen inloggen, oefeningen kiezen, weekschema's bouwen en sets/reps/kg/RIR loggen.

## Stack

- Next.js App Router
- TypeScript
- Supabase Auth + Postgres + Storage
- Vercel-ready
- Plain CSS design system

## Lokaal starten

```bash
npm install
npm run dev
```

Maak lokaal een `.env.local` met:

```txt
NEXT_PUBLIC_SUPABASE_URL=jouw_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=jouw_supabase_anon_key
```

## Supabase database

Voer `supabase/schema.sql` uit in de Supabase SQL editor.

## RIR-formule

De app gebruikt een Epley-gebaseerde schatting:

```ts
e1RM = weightKg * (1 + (reps + rir) / 30)
estimatedRir = 30 * (e1RM / weightKg - 1) - reps
```

RIR blijft een schatting. De app wordt accurater als de user af en toe zelf een echte RIR invult.

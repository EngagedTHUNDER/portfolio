# Anders Carlsson – Portfolio

Min personliga portfolio, byggd med Next.js, TypeScript och Tailwind CSS.

## Funktioner

- Svenska, norska och engelska, med automatiskt språkval utifrån webbläsaren
- Statiskt genererade sidor
- Anpassad för mobil och desktop
- CV som går att ladda ned

## Kör lokalt

```bash
npm install
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000) i webbläsaren.

## Struktur

- `app/[lang]/` – sidan, layouten och språkväljaren
- `app/[lang]/dictionaries/` – texter per språk
- `proxy.ts` – skickar besökaren till rätt språk
- `public/cv.pdf` – CV:t som laddas ned från sidan

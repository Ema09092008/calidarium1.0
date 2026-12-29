# Guida al sito Calidarium

## Come è organizzato
- `src/routes/`: una pagina per file. `index` = Home, poi `menu`, `chi-siamo`, `recensioni`, `contatti`, `privacy`, `cookie`.
- `src/routes/__root.tsx`: la cornice comune (font, testata, fondo pagina, pagina 404).
- `src/components/site.tsx`: testata, footer, orari e riquadri usati in più pagine.
- `src/components/pizza-mese.tsx`: la pizza del mese.
- `src/components/ui/`: pezzi grafici standard di libreria, senza commenti; di norma non si toccano.
- `src/lib/`: dati e funzioni (menu, telefono, orari, dati legali, consenso mappa).
- `src/styles.css`: colori, caratteri, disposizione.
- `src/test/`: controlli automatici.
- `public/`: file serviti così come sono (icona, immagine della home).
- `src/routeTree.gen.ts`: generato automaticamente, non modificarlo.
- File in cima alla cartella (`package.json`, `vite.config.ts`, `tsconfig.json`): impostazioni del progetto.

## Voglio cambiare...
| Cosa | File |
|---|---|
| Prezzi e piatti | `src/lib/menu-data.json` |
| Pizza del mese | `src/components/pizza-mese.tsx` |
| Telefono, link Maps e Facebook | `src/lib/restaurant.ts` (il numero scritto a schermo è anche nelle pagine: cercalo con Ctrl+Shift+F) |
| Orari | `src/components/site.tsx` (testo) e `src/lib/restaurant.ts` (aperto/chiuso) |
| Ragione sociale, P.IVA, email | `src/lib/legal.ts` |
| Colori | variabili in `:root` dentro `src/styles.css` |
| Voto e numero di recensioni | `src/routes/recensioni.tsx` e `src/routes/index.tsx` |

## Comandi
- `bun install`: installa (la prima volta).
- `bun run dev`: apre il sito sul tuo computer.
- `bun run test`: esegue i controlli.
- `bun run build`: prepara la versione da pubblicare.

---
name: tailwind-only
description: Impone l'uso esclusivo di Tailwind CSS per qualsiasi modifica o creazione di stili, layout, componenti UI o pagine web. Da attivare sempre quando si scrive o si aggiorna codice frontend o CSS.
---

# Regola: Solo Tailwind CSS

Quando crei o modifichi componenti, pagine, layout o stili nell'interfaccia utente, devi utilizzare **esclusivamente Tailwind CSS**.

## Regole obbligatorie

1. **Solo utility class di Tailwind**
   - Applica ogni stile (spaziature, layout Flexbox/Grid, colori, tipografia, bordi, ombre, transizioni, responsive `sm:`/`md:`/`lg:`, dark mode `dark:`, stati `hover:`/`focus-visible:`) tramite utility class di Tailwind CSS.

2. **Divieto di CSS alternativo e framework esterni**
   - **Non** installare né utilizzare altri framework o librerie UI/CSS (es. Bootstrap, Bulma, Material UI, Chakra, styled-components, Emotion, Sass/SCSS).
   - **Non** creare nuovi file `.css`, `.scss` o `.module.css` per i componenti.
   - **Non** usare tag `<style>` nei componenti.

3. **Divieto di stili inline (`style={{ ... }}`)**
   - Evita l'attributo `style` in JSX/HTML.
   - Unica eccezione ammessa: valori puramente dinamici calcolati a runtime che non possono essere espressi staticamente con classi Tailwind (es. coordinate o percentuali variabili, preferibilmente passate come CSS custom properties).

4. **Gestione di `globals.css`**
   - Limita `src/app/globals.css` a `@import "tailwindcss";`, definizioni `@theme` / variabili CSS di base e regole globali indispensabili.
   - **Non** aggiungere classi custom o `@apply` quando è possibile usare direttamente le utility class nei componenti; se uno stile si ripete spesso, estrai un componente riutilizzabile.

5. **Verifica finale**
   - Prima di completare una modifica UI, controlla che non siano stati introdotti stili inline, file CSS superflui o classi custom evitabili.
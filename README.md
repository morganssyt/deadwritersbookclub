# Dead Writers Book Club: sito

Sito statico (HTML, CSS, un po' di JS), pubblicato su **Vercel** a ogni push sul ramo `main`.
Il modulo d'iscrizione usa **Formspree**.

```
index.html          ← pagina principale (tutti i testi)
privacy.html        ← privacy policy
cookies.html        ← cookie policy (nessun banner: il sito non usa cookie)
fonts/              ← Cinzel ed EB Garamond, ospitati sul sito (niente Google Fonts)
vercel.json         ← configurazione Vercel (header di sicurezza, URL puliti)
favicon.svg, favicon-32.png, apple-touch-icon.png  ← monogramma DW
css/style.css       ← stile (colori e font nelle variabili in cima)
js/main.js          ← animazioni + invio del modulo
images/             ← sostituisci i segnaposto (vedi sotto)
```

## Cosa modificare

In `index.html` cerca **`✏️ EDIT`** per trovare tutti i punti modificabili.

| Cosa | Dove |
|---|---|
| ID del modulo Formspree (`moewnqva`) | `index.html`, attributo `action` del form |
| Libro del mese, autore, pagine, descrizione | `index.html`, sezione "3. THIS MONTH" |
| Data della discussione | `index.html`, riga con "End of January 2027 · date to be announced" |
| Prezzo e formato | `index.html`, sezione "4. MEMBERSHIP" |
| Testo "About the host" | `index.html`, blocco "✏️ WRITE THIS YOURSELF" |
| Orario tipico delle call | `index.html`, FAQ "What time are the calls?" |
| Instagram | `index.html`, footer |
| Dominio (condivisione link) | `index.html`, `<head>`: `og:url`, `og:image`, `canonical` |
| Cookie policy | `cookies.html`: se aggiungi analytics, video incorporati o pixel serve un banner con consenso vero: chiedimelo |
| Privacy policy | `privacy.html`: aggiorna i dati e la data "Last updated" se cambia qualcosa |

## Immagini

Per ogni immagine servono **due file con lo stesso nome**: `.jpg` e `.webp`.

| File | Dimensioni ideali | Note |
|---|---|---|
| `hero.jpg` | 2400 × 1600 px (minimo 1920 di larghezza), < 400 KB | Soggetto al centro: su mobile si vede una striscia verticale centrale. Serve anche come anteprima su WhatsApp/Instagram. |
| `book-of-the-month.jpg` | 900 × 1200 px (3:4, verticale), < 200 KB | Ritratto di Dostoevskij di Perov (1872). |
| `bg-how-it-works.jpg` | 1920 × 1080 px, < 250 KB | Sfondo scuro: puoi comprimere molto. |
| `bg-join.jpg` | 1920 × 1080 px, < 250 KB | Come sopra. |

Il CSS scurisce già le immagini per rendere il testo leggibile. Per passare al bianco e nero, in `css/style.css` cambia `--desat: 0` in `--desat: .9`.
Per creare il `.webp` gratis: https://squoosh.app (apri il JPG, scegli WebP qualità ~75, scarica).
Se il soggetto del hero viene tagliato male su mobile, modifica `object-position: 50% 40%` in `css/style.css`.

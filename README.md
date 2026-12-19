# Azeroth Survivors

Roguelite a ondate in **pixel art**, in stile *Vampire Survivors*: guidi **Illidan l'Eletto**, le armi attaccano
da sole, ogni livello scegli un potere. Sopravvivi 10 minuti.

Sito statico: **niente build, niente Node per giocare**. Servono `index.html`, `game.js`, `sw.js`, `hero.png`,
manifest e icone.

## Giocare

Apri l'URL del gioco in **Chrome o Safari** sul telefono: parte subito, a schermo intero.

- **Muovi**: trascina il dito in qualsiasi punto dello schermo (joystick virtuale). Su desktop: WASD / frecce.
- **Warglaive**: arma iniziale di Illidan. Le lame inseguono il nemico più vicino e tornano indietro trapassando la fila.
- **Esperienza**: le gemme cadono dai nemici. Le sfere verdi curano.
- **Livelli**: a ogni livello scegli 1 di 3 carte. Massimo 6 linee tra armi e passivi.
- **Mondi**: quattro aree a tema che si susseguono ogni 2:30, con nemici diversi.
- **Vittoria**: arriva a 10:00.

### Abilità (armi automatiche)

Warglaive (iniziale di Illidan), Palla di Fuoco, Turbine, Nova Sacra, Fulmine a Catena, Dardo d'Ombra, Consacrazione.
Ogni abilità ha 6 livelli.

### Talenti (passivi)

Forza, Rapidità, Ampiezza, Velocità, Richiamo, Armatura, Vitalità, Sapienza, Rigenerazione.
Illidan ha già una rigenerazione demoniaca di base (0.35 vita/s); il talento la somma.

### Mondi

La corsa attraversa quattro mondi, uno ogni 2:30, ognuno con pavimento e mostri propri:

| Mondo | Nemici |
| --- | --- |
| Durotar | Kobold, Murloc, Bandito Defias |
| Fel Outland | Felhound, Warlock, Kobold, Defias |
| Corona di Ghiaccio | Lich, Felhound, Infernal, Warlock |
| Tempio Nero | Abominio, Infernal, Lich, Warlock, Felhound |

Il boss è il **Signore del Terrore**, a 4:00 e a 8:00 (più forte il secondo).

### HUD

Barra XP in alto, vita, livello, tempo, uccisioni, nome del mondo, barra del boss, icone delle abilità (a sinistra)
e dei talenti (a destra) con il livello come pip. Tutto disegnato con font bitmap, non testo del browser.

## Installare sulla Home dell'iPhone

1. Apri l'URL in **Safari** (l'installazione da Home funziona solo da Safari, non da Chrome).
2. **Condividi** → **Aggiungi a Home**.
3. Aprilo dall'icona: schermo intero, senza barra degli indirizzi.

Il service worker mette in cache il gioco: dopo il primo avvio funziona anche offline. Serve HTTPS —
un URL GitHub Pages va bene, `file://` no.

## Pubblicare con GitHub Pages

1. Repository → **Settings** → **Pages**.
2. *Source*: `Deploy from a branch`, branch `main`, cartella `/ (root)`.
3. Dopo un minuto: `https://<utente>.github.io/<repo>/`.

## Come è fatto

```
index.html            schermate (titolo, level-up, game over) + CSS
game.js               motore: mondo, camera, ondate, armi, XP, HUD
hero.png              sprite 20x26 di Illidan (scalato in CSS, pixelated)
sw.js                 cache offline
manifest.webmanifest  metadati PWA
icon-180/192/512.png  icone
tools/simulate.js     simulatore di bilanciamento (opzionale, richiede Node)
```

### Pixel art

Tutto il gioco è disegnato in un buffer a bassa risoluzione (1 pixel d'arte = 2 px CSS) e poi ingrandito con
nearest-neighbor: da qui l'aspetto a blocchi netti.

- **Eroe**: `HERO_SPRITE` / `HERO_PAL`, griglia 20x26 di caratteri con palette.
- **Nemici**: `ENEMY_ART`, nove sprite (14x12 fino a 28x28) con palette dedicata per tipo; ogni sprite viene
  pre-renderizzato in un canvas una volta sola all'avvio e poi blittato, con una versione bianca per il flash
  dei colpi.
- **HUD**: font bitmap 3x5 disegnato a mano (`FONT`), non testo del browser.
- **Mondi**: ogni area ha pavimento, due tonalità di detriti e decorazioni (rocce, ciottoli) generate da un hash
  sulle coordinate, quindi stabili mentre ti muovi.

## Bilanciamento (opzionale)

`tools/simulate.js` fa girare il motore vero dentro Node con DOM e canvas finti: nessun browser, nessuna
dipendenza. Un bot schiva nemici e proiettili e sceglie gli upgrade, poi stampa sopravvivenza, livello e kill.

```bash
node tools/simulate.js        # 600s, una run
node tools/simulate.js 300 3  # 300s, tre run
```

Il codice di debug (`window.__AZ`) si attiva solo con `?debug` nell'URL.

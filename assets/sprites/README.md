# Sprite della forgia

Asset prodotti da `tools/forge/` (Python + Pillow), non a mano dentro `game.js`.
Ogni sprite e' un PNG con **sfondo trasparente**, alpha netto (nessun bordo sfumato),
palette ridotta e griglia di pixel nativa dichiarata qui sotto.

| File | Nativo | Uso in gioco |
| --- | --- | --- |
| `hero_illidan.png` | 128x128 | protagonista: 96 px nel Crocevia, 62 px in partita |

Regole:

- La dimensione nativa e la dimensione a schermo sono **indipendenti**: il collision box
  resta quello del gameplay, lo sprite viene scalato con campionamento nearest.
- Se un PNG manca o non si carica, il gioco usa la sprite disegnata in `game.js`: nessun buco visivo.
- Rigenerare: `python3 tools/forge/illidan.py assets/sprites/hero_illidan.png`.

La pipeline (vedi `tools/forge/artkit.py`) costruisce la figura a 4x con ombreggiature continue,
la riduce alla griglia nativa, poi applica contorno, rim light e riduzione di palette.

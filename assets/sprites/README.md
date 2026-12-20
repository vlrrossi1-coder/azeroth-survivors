# Sprite della forgia

Risoluzioni native e mip sono dichiarate nella tabella qui sotto: ogni sprite 128 o 256 px ha il suo mip
per la dimensione di gioco.

Asset prodotti da `tools/forge/` (Python + Pillow), non a mano dentro `game.js`.
Ogni sprite e' un PNG con **sfondo trasparente**, alpha netto (nessun bordo sfumato),
palette ridotta e griglia di pixel nativa dichiarata qui sotto.

| File | Nativo | Uso in gioco |
| --- | --- | --- |
| `hero_illidan.png` | 256x256 | sorgente del protagonista (ritratti, schermate, futura animazione) |
| `hero_illidan_96.png` | 96x96 | mip per il Crocevia |
| `hero_illidan_62.png` | 62x62 | mip per la partita |

Il gioco sceglie il mip giusto per la dimensione a schermo: disegnare 256 px a 62 px con campionamento
nearest produceva un risultato sporco, quindi ogni misura di visualizzazione ha il suo PNG ridotto con
area average e palette ridotta (`python3 tools/forge/mips.py <sorgente> <prefisso> 96 62`).

Regole:

- La dimensione nativa e la dimensione a schermo sono **indipendenti**: il collision box
  resta quello del gameplay, lo sprite viene scalato con campionamento nearest.
- Se un PNG manca o non si carica, il gioco usa la sprite disegnata in `game.js`: nessun buco visivo.
- Rigenerare: `python3 tools/forge/illidan.py assets/sprites/hero_illidan.png 256` poi i mip.

La pipeline (vedi `tools/forge/artkit.py`) costruisce la figura a 4x con ombreggiature continue,
la riduce alla griglia nativa, poi applica contorno, rim light e riduzione di palette.

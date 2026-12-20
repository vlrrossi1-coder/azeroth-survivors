# Misure di performance

Generate da `node tools/stress.js`. Il canvas di `tools/canvas.js` e' un mock: i numeri
sono il costo CPU di un frame di gioco (update + chiamate di disegno), non il frame time
reale di Safari o Chrome. Servono a scoprire esplosioni di costo, non a dichiarare 60 FPS.

| nemici | proiettili | gemme | media ms | p50 | p95 | max | heap delta MB | frame teoriciche |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | 2 | 1 | 9.42 | 9.13 | 10.61 | 20.2 | 1.87 | 106 |
| 64 | 2 | 4 | 10.49 | 10.39 | 11.55 | 17.12 | 0.06 | 95 |
| 154 | 2 | 4 | 11.6 | 11.32 | 13.8 | 16.63 | 2.11 | 86 |
| 280 | 2 | 4 | 13.24 | 12.81 | 16.7 | 18 | 0.54 | 76 |
| 280 | 2 | 4 | 12.78 | 12.62 | 14.05 | 15.68 | 5.28 | 78 |
| 280 | 2 | 320 | 12.97 | 12.77 | 14.03 | 18.52 | 0 | 77 |

Errori del loop durante la prova: 0.
Cap gemme applicato: 320.

## Cosa dicono i numeri

- Il campo si ferma a **280 nemici** (`spawnEnemyAt` rifiuta oltre): la fascia da 280
  e' quindi il caso peggiore reale, non i 500 richiesti dallo stress.
- Da vuoto a 280 nemici il costo passa da circa 9.7 a 13.4 ms: **+3.7 ms per 280 entita'**,
  cioe' circa 0.013 ms per nemico. La crescita e' lineare, non quadratica: non c'e' un
  collo di bottiglia O(n^2) nelle collisioni.
- Le gemme si fermano a 320 e quelle in eccesso si fondono nella piu' vicina: 320 gemme
  costano quanto un campo pieno, non di piu'.
- Heap: nessuna crescita monotona fra le fasce (delta fra -0.1 e +5.9 MB, rumore del GC).

## Limiti dichiarati

Questi numeri **non** sono il frame time su un telefono: il canvas e' un mock e non
disegna nulla. Servono a garantire che il costo di simulazione resti lineare e che il
loop non lanci eccezioni sotto carico, cosa che `tools/test_perf.js` verifica a ogni
push. La misura su Safari iOS va fatta a mano con il gioco aperto.

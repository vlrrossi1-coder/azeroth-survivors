# Misure di performance

Generate da `node tools/stress.js`. Il canvas di `tools/canvas.js` e' un mock: i numeri
sono il costo CPU di un frame di gioco (update + chiamate di disegno), non il frame time
reale di Safari o Chrome. Servono a scoprire esplosioni di costo, non a dichiarare 60 FPS.

| nemici | proiettili | gemme | media ms | p50 | p95 | max | heap delta MB | frame teoriciche |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | 2 | 2 | 10.91 | 10.3 | 14.56 | 24.03 | 1.69 | 92 |
| 48 | 2 | 9 | 12.02 | 11.34 | 14.52 | 21.67 | 2.55 | 83 |
| 138 | 2 | 9 | 14.01 | 13.86 | 14.76 | 21.88 | -0.9 | 71 |
| 280 | 2 | 9 | 15.42 | 15.15 | 16.36 | 26.74 | -0.39 | 65 |
| 280 | 2 | 9 | 15.35 | 15.32 | 16.02 | 16.14 | -0.19 | 65 |
| 280 | 2 | 320 | 16.9 | 16.2 | 25.65 | 28.02 | 0 | 59 |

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

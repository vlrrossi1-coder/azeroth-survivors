# Bilanciamento misurato

`node tools/bench.js [secondi] [semi]` fa girare la build con quattro stili
(corridore, tank, area, vetro) in tre modi (storia, assedio, sfida del giorno) e
stampa una tabella ripetibile: i semi sono fissi, quindi due esecuzioni con gli
stessi argomenti danno gli stessi numeri.

Il canvas del banco e' un contesto finto che non disegna nulla: misura la
**simulazione**, non il frame time. Per quello ci sono `tools/test_perf.js` e
`tools/stress.js`.

## Ultima misura (v76, 150 s, 1 seme per cella)

| modo | stile | secondi | livello | uccisi | picco nemici |
|---|---|---|---|---|---|
| storia | corridore | 150 | 19 | 1500 | 40 |
| storia | tank | 150 | 19 | 1450 | 40 |
| assedio | corridore | 122 | 19 | 380 | 150 |
| sfida | corridore | 150 | 25 | 1868 | 22 |

## Cosa e' cambiato per arrivarci

- **Curva XP**: da `4 + L + 0.3 L²` a `14 + 3.6 L + 0.34 L²`. Livello 10 costa
  84 invece di 44, livello 23 costa 264 invece di 179: il primo mondo non e' piu'
  una sfilata di carte.
- **XP per mondo**: ogni mondo paga `+32%` di esperienza per mondo, cosi' il
  livello massimo arriva giocando in profondita' e non nella prima mappa.
- **Assedio**: la folla di contorno cresce piu' lenta (un nemico ogni 44 s di
  tempo trascorso invece di 28) e il ritmo di spawn e' quasi doppio: il campione
  resta il protagonista del fight. Picco nemici sceso da 260 (tetto) a ~150.

## Come si legge

- Se "secondi" resta al tetto in tutti gli stili, il banco e' troppo facile per
  giudicare: alzare i secondi o i semi.
- Se uno stile crolla mentre gli altri restano, la colpa e' di una scelta di
  carte (arma/area/difesa), non del modo.
- Un calo uniforme dopo una modifica significa che la modifica ha reso il gioco
  piu' duro per tutti: e' quello che e' successo con la curva XP nuova, ed e'
  voluto.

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
- **Il Crocevia** (hub alla Hades): ci torni a ogni morte. Tre vendor spendono i **Frammenti** guadagnati in corsa —
  tutto ciò che compri **resta tra le run**.
- **Modalità**: **Storia** (10 minuti, vittoria a 10:00) e **Endless**, che si sblocca vincendo la storia
  una volta: i cinque mondi ruotano all'infinito e la difficoltà continua a salire.
- **Casse**: gli elite lasciano una cassa che regala subito un upgrade.

### Il Crocevia

| Vendor | Cosa dà | Costo |
| --- | --- | --- |
| **Fucina delle Lame** | +5% danno permanente per livello (max 10) | 60 + 40 × livello |
| **Armeria** | +10 vita e -2% danni subiti per livello (max 10) | 50 + 35 × livello |
| **Fontana Fel** | sei talenti permanenti, 5 livelli ciascuno | 25–230 |

Talenti della Fontana: Vigore (+12 vita), Furia (+6% danno), Alacrità (+4% velocità d'attacco),
Prestanza (+3% movimento), Fame (+15% raccolta XP), Cupidigia (+10% frammenti).

I frammenti si guadagnano a fine corsa: `uccisioni / 8 + secondi / 6 + 60 se vinci`, moltiplicati da Cupidigia.
Per ora è **una sola valuta**, pensata per essere differenziata più avanti.

### Icone

Ogni abilità, talento, voce di negozio e la valuta ha un'icona 12×12 in pixel art (`ICON_ART`), usata nell'HUD,
nelle carte del level-up e nei vendor del Crocevia. Le icone vengono pre-renderizzate in canvas una volta sola.

### Evoluzioni

Un'abilità al livello massimo può **evolvere** se possiedi il talento collegato almeno a livello 2
(es. Warglaive + Rigenerazione). L'evoluzione dà +45% danno, ricarica più rapida e area maggiore.

### Abilità (armi automatiche)

Warglaive (iniziale di Illidan), Palla di Fuoco, Turbine, Nova Sacra, Fulmine a Catena, Dardo d'Ombra, Consacrazione.
Ogni abilità ha 6 livelli.

### Talenti (passivi)

Forza, Rapidità, Ampiezza, Velocità, Richiamo, Armatura, Vitalità, Sapienza, Rigenerazione.
Illidan ha già una rigenerazione demoniaca di base (0.35 vita/s); il talento la somma.

### Mondi

La corsa attraversa cinque mondi, uno ogni 2:00, ognuno con pavimento e mostri propri:

| Mondo | Nemici |
| --- | --- |
| Durotar | Kobold, Murloc, Bandito Defias |
| Fel Outland | Felhound, Warlock, Kobold, Defias |
| Corona di Ghiaccio | Lich, Felhound, Infernal, Warlock |
| Tempio Nero | Abominio, Infernal, Lich, Warlock, Felhound |
| Zangarmarsh | Murloc, Warlock, Lich, Abominio |

Il boss è il **Signore del Terrore**, a 4:00 e a 8:00 (più forte il secondo).

### Feel e comandi

- **Pausa** e **mute** con i due pulsanti in basso a destra; pausa automatica quando esci dall'app.
- **Hitstop** sui colpi pesanti, flash bianco al level up, flash rosso quando vieni colpito,
  leggero knockback sui nemici, zoom quando entra il boss, suono diverso per ogni abilità.
- **Qualità adattiva**: se il frame rate scende sotto i 46 fps le particelle vengono dimezzate.
- **Tutorial**: la scritta "trascina per muoverti" appare solo al primo avvio.
- **FPS**: apri l'URL con `?debug` per vederli nell'HUD.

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
node tools/simulate.js               # storia, 600s
node tools/simulate.js 300 3         # 300s, tre run
node tools/simulate.js 600 1 endless # modalità endless
AZ_META='{"shards":1000,"weapon":3,"armor":4,"talents":{"vigor":2}}' node tools/simulate.js 5 1
```

`AZ_META` inietta uno stato del Crocevia per verificare che i bonus permanenti arrivino davvero alla run
(es. 160 → 224 vita massima con quei valori).

Il codice di debug (`window.__AZ`) si attiva solo con `?debug` nell'URL.

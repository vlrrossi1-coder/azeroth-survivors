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
- **Il Crocevia** (hub camminabile alla Hades): una piazzetta che attraversi a piedi, con due vendor, la fontana
  e il portale. Ci torni a ogni morte e spendi i **Frammenti** guadagnati in corsa: quello che compri **resta**.
- **Modalità**: **Storia** (10 minuti, vittoria a 10:00) e **Endless**, che si sblocca vincendo la storia
  una volta: i cinque mondi ruotano all'infinito e la difficoltà continua a salire.
- **Casse**: gli elite lasciano una cassa che regala subito un upgrade.

### Il Crocevia

Non è un menu: è una scena di gioco. Illidan si muove col joystick (o WASD/frecce), la camera lo segue,
i banchi hanno collisioni e si aprono solo quando gli sei davanti.

| Posto | Chi | Cosa dà |
| --- | --- | --- |
| **Fucina delle Lame** (sinistra) | il Re Lich | rastrelliera delle armi (una volta sola, resta per sempre) e +5% danno permanente per livello |
| **Armeria** (destra) | Garrosh | +10 vita massima e -2% danni subiti per livello (max 10) |
| **Fontana Fel** (centro) | nessuno, parla l'acqua | albero dei talenti a tre gradi + la scheda di chi sei diventato |
| **Portale del Fel** (in basso) | nessuno | selezione modalità: Storia o Endless |

- **Come si interagisce**: la barra in basso è un vero bottone — quando sei vicino a un banco ci trovi il suo nome
  e "TOCCA PER APRIRE" (o "TOCCA PER ENTRARE" al portale) e basta toccarla. In alternativa puoi toccare **direttamente
  l'edificio o l'NPC** che vuoi aprire, anche da lontano: ogni banco ha la sua insegna sopra.
- Un **tocco** apre, un **trascinamento** muove: se il dito si sposta più di 14 px o resta giù più di 450 ms diventa
  movimento e non fa partire nessuna interazione, così non si aprono più fogli per sbaglio passando davanti a un banco.
- Il **giro completo** è: Crocevia → portale → modalità → mondo → combattimento → level-up → boss o morte →
  riepilogo → Crocevia → spesa → nuova corsa.
- Torni dal portale dopo ogni morte, con i frammenti già accreditati; la spesa è immediata e persistente.
- Ambientazione: pavimento a lastre, mura con torce e stendardi, statua di Illidan, mosaico fel, trophies,
  rampicanti, casse, bracieri e braci che salgono. Ogni banco ha la sua luce (gelo a sinistra, fuoco a destra).

Talenti della Fontana: Vigore (+12 vita), Furia (+6% danno), Alacrità (+4% velocità d'attacco),
Prestanza (+3% movimento), Fame (+15% raccolta XP), Cupidigia (+10% frammenti).

I frammenti si guadagnano a fine corsa: `uccisioni / 8 + secondi / 6 + 60 se vinci`, moltiplicati da Cupidigia.

### Icone

Tutte le icone di abilità, armi, passive ed evoluzioni sono file locali in `assets/icons/`,
organizzati per categoria e registrati in un unico posto:

```
assets/icons/abilities/    7 icone (12x12 -> jpg 56x56)
assets/icons/weapons/      7 icone (una per arma della rastrelliera)
assets/icons/passives/     9 icone
assets/icons/evolutions/   7 icone
assets/icons/icons.js      registro runtime (window.AZ_ICONS + AZ_ICON_CATEGORY)
assets/icons/registry.json metadati: file, sorgente, byte, dimensioni, sha256
assets/icons/PROVENANCE.md tabella di provenienza asset per asset
```

- **Cornici per categoria**: ferro per le abilità, acciaio per le armi, bronzo per le passive,
  **oro con bagliore animato** per le evoluzioni.
- Le icone sono caricate una volta a runtime, disegnate su canvas a 56×56 e poi riusate: nessuna
  richiesta alla CDN mentre giochi, nessun 404 possibile (i percorsi sono verificati dal test).
- Se un'icona manca o l'immagine non è ancora caricata, il motore ricade sull'icona in pixel art
  disegnata a mano: nessun buco visivo.

```bash
python3 tools/fetch_icons.py     # scarica e valida il set (idempotente)
python3 tools/gen_icons_js.py    # rigenera assets/icons/icons.js dal registro
node tools/test_icons.js         # 30 icone, file validi, copertura di ogni abilità/arma/evo
```

**Provenienza**: le icone sono artwork di World of Warcraft (© Blizzard Entertainment), scaricate una
volta dal CDN Wowhead/Zamimg e servite localmente. Sono accettabili per questo progetto fan; prima di
qualsiasi pubblicazione commerciale vanno sostituite con arte originale. Il dettaglio per file è in
`assets/icons/PROVENANCE.md`.

### Martello della Luce

Settima arma della rastrelliera: 172 vita, 158 velocità, 180 frammenti, abilità iniziale
**Consacrazione** — così ogni abilità del gioco è raggiungibile anche dal Crocevia (prima Consacrazione
era orfana).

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

### Audio

Tutta la musica è **procedurale**, generata a runtime con WebAudio: nessun file audio, nessuna licenza.
Sei temi (Crocevia + cinque mondi) con scala, tempo, timbro e giro armonico diversi, più un **strato boss**
che entra quando un Campione scende in campo e sparisce quando lo uccidi.

- Il motore non usa timer: `musicTick()` viene chiamato nel loop di gioco e mette in coda le note con
  ~220 ms di anticipo sull'orologio di `AudioContext`, così il ritmo non dipende dal frame rate.
- **Mixer a tre canali** (musica, effetti, generale), salvato in `localStorage['azeroth.mix']` e applicato
  a ogni avvio. Si apre dalla **cassa acustica in alto a destra nel Crocevia** o da **Pausa → MIXER AUDIO**.
- La pausa abbassa la musica al 35% invece di tagliarla; il mute la spegne del tutto.
- Effetti dedicati per arma, uccisione, danno, level-up, boss, acquisto, vittoria e sconfitta.

```bash
node tools/test_audio.js    # grafo, tema per scena, strato boss, mixer, persistenza, frequenze finite
```

### Interfacce

Tutti i banchi del Crocevia usano la stessa griglia di **tessere**: icona, nome, effetto, pip del livello e prezzo,
tutto visibile in una schermata sola.

- **Fucina**: sette armi in griglia 2 colonne con rarita' e colore, piu' la Tempra del Re Lich.
- **Armeria**: la Corazza di Garrosh e la vita di partenza.
- **Moonwell**: nove talenti in griglia 3x3, i gradi chiusi sono spenti finche' non compri quelli del grado prima.
- **Campioni di Azeroth**: undici ritratti in griglia, sagoma nera finche' non li incontri, scritta d'oro quando li batti.
- **Portale**: due carte modalita' con icona e pulsante PARTI.

Ogni abilita', passiva, evoluzione, arma e talento ha la sua icona: 30 jpg locali in `assets/icons/`
piu' un set di icone in pixel art disegnate a mano per tutto quello che manca (frammenti, lama della fucina,
proiettili), quindi non esiste un buco visivo.

### Forgia degli sprite

Le immagini dei personaggi non sono piu' matrici ASCII dentro `game.js`: c'e' una pipeline Python
(`tools/forge/`) che costruisce la figura a 4x con ombreggiature continue, la riduce alla griglia
nativa, poi applica contorno, rim light e riduzione di palette a 54 colori.

- `tools/forge/artkit.py` — kit di costruzione: capsule con ombreggiatura cilindrica, ellissi,
  poligoni con bulge, strisce per lame e vestiti, glow, contorni, despeckle, quantizzazione.
- `tools/forge/illidan.py` — protagonista 128x128: anatomia, capelli, armatura, tatuaggi fel,
  benda e due Warglaive. Rigenera con `python3 tools/forge/illidan.py assets/sprites/hero_illidan.png`.
- `tools/forge/arthas.py` — Lich King 128x128: mantello a pieghe, piastre con spuntoni, Helm of Domination
  con occhi ciano e Frostmourne puntata in basso (lama, guardia a teschio, impugnatura).
- `tools/forge/garrosh.py` — Garrosh 128x128: orco con zanne, armatura nera con inserti rossi, Gorehowl di traverso.
- `tools/forge/footman.py` e `tools/forge/grunt.py` — i due nemici base a 64x64, con lo stesso impianto
  (fante di Stormwind con scudo e spada, grunt orco con ascia).
- `tools/forge/bench.py` e `tools/forge/bench_npc.py` — fogli di confronto: sprite vecchio, nuovo al nativo,
  zoom, dimensione reale in gioco. Versionati in `docs/art/bench-illidan.png`, `docs/art/bench-vendors.png`
  e `docs/art/bench-enemies.png`.

I nemici con un PNG in `assets/enemies/<id>.png` vengono disegnati con quello, compresa la sagoma bianca
del colpo e la dissolvenza della morte; gli altri continuano a usare la sprite in `game.js`. Il box di
collisione resta `e.r`, indipendente dallo sprite.

La dimensione nativa e quella a schermo restano indipendenti: collisioni invariate, disegno
nearest-neighbor, e se un PNG manca il gioco ricade sulla sprite disegnata a mano.

### Ritratti degli NPC

Il Crocevia disegna Lich King e Garrosh con sprite in pixel art, ma ha gia' uno slot per ritratti
illustrati: se compare `assets/npc/lichking.png` o `assets/npc/garrosh.png` il gioco lo usa da solo,
nel Crocevia (alto 128/132 px) e come ritratto nell'intestazione del banco. Specifiche in
`assets/npc/README.md` (PNG trasparente, figura intera, piedi sul bordo inferiore, 512-1024 px).

### Feel e comandi

- **Pausa** e **mute** con i due pulsanti in basso a destra; pausa automatica quando esci dall'app.
  La musica si abbassa in pausa e il mixer a tre canali si apre dal Crocevia o dalla pausa.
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
index.html            canvas + fogli dei vendor, level-up, game over, CSS
game.js               motore: Crocevia, mondi, camera, ondate, armi, XP, HUD
hero.png              sprite 20x26 di Illidan (scalato in CSS, pixelated)
sw.js                 cache offline
manifest.webmanifest  metadati PWA
icon-180/192/512.png  icone
tools/simulate.js     simulatore di bilanciamento
tools/test_hub.js     test del Crocevia e del giro completo (cammina, apre, compra, muore, torna)
tools/shot.js         render headless di un frame in PNG (per guardare la scena senza browser)
tools/sheet.js        tavola di sprite in PNG per rivedere l'arte da vicino
tools/canvas.js       canvas software: fillRect, path, ellipse, stroke, drawImage
tools/png.js          scrittore PNG (zlib) per gli screenshot
tools/harness.js      DOM + canvas finti per far girare game.js dentro Node
tools/npcgen.py       generatore degli sprite dei vendor (rettangoli + passata di contorno)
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

### Test del Crocevia

```bash
node tools/test_hub.js
```

Cammina fino a ogni banco verificando che l'interazione si armi, apre i quattro fogli, compra qualcosa
controllando che i frammenti calino, entra nel portale, avvia la run, la fa finire e verifica il ritorno
al Crocevia con i frammenti accreditati e il salvataggio persistito.

### Guardare la scena senza browser

```bash
node tools/shot.js /tmp/hub.png hub 120      # Crocevia, 120 frame
node tools/shot.js /tmp/play.png play 240    # combattimento
node tools/shot.js /tmp/npc.png station forge forge
node tools/sheet.js HUB_NPC_ART /tmp/npc.png 9
```

Il codice di debug (`window.__AZ`) si attiva solo con `?debug` nell'URL: espone `S`, `P`, `hub`,
`stations`, `openStation`, `closeStation`, `startRun`, `endRun`, `meta`, `audio`, `setMix`, `openAudio`.

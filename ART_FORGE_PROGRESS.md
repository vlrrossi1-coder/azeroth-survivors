# ART FORGE — stato della produzione artistica

Aggiornato: sessione corrente. Ogni voce "in gioco" significa: PNG versionato, precache del service
worker aggiornato, test automatici che lo coprono, deploy verificato su GitHub Pages.

## Fase corrente

**AF01-AF05 completate**: protagonista, 12 nemici, 11 campioni, 7 armi e **30 icone disegnate da noi**.
**AF07 quasi chiusa**: quindici arredi del Crocevia sono sprite forgiati e gia' in gioco (fontana lunare,
portale del Fel, Trono Gelido, armeria, statua, braciere, torcia, leggio, stendardo, cassa, botte,
cristallo, trofeo, rampicante, tappeto). Restano solo la pavimentazione e le pareti, ancora procedurali.
Prossime: AF06 animazione, AF08 effetti.

## AF01 — Protagonista (rifatto)

La prima versione aveva le due warglaive staccate dalle mani (una addirittura fuori dal corpo, in
alto a sinistra) e la massa di capelli disegnata sopra la faccia, che la cancellava. Ricostruito da
zero: ali demoniache attaccate alle spalle, corna di montone con costolature, fascia sugli occhi con
luce fel, mani con dita attorno a un **impugnatura visibile** da cui partono le due lame, zoccoli.
Lettura critica a 256 px: 9/10. Foglio: `docs/art/bench-hero-resolutions.png`.


| Prova | Nativo | Esito |
| --- | --- | --- |
| A | 128x128 | dettaglio insufficiente, contorni morbidi a 62 px |
| B | 192x192 | buon compromesso, ma i mip restano più impastati |
| C | 256x256 | **scelta**: dettaglio migliore e lettura più pulita a 62 px |

- Benchmark: `docs/art/bench-hero-resolutions.png` (nativo 2x + dimensione reale 62 px per ognuna).
- Pipeline: `tools/forge/illidan.py` accetta `native`, usa `ss` automatico e scala tutte le coordinate
  su `native/128`; il contorno scala con la risoluzione.
- Mip: `tools/forge/mips.py` produce `hero_illidan_96.png` e `hero_illidan_62.png` (area average +
  palette ridotta) perché il nearest da 256 a 62 impastava i pixel.
- In gioco: hub 96 px, run 62 px, fallback sulla sprite disegnata se i PNG mancano.
- Valutazione critica: **7.5/10**. Restano deboli le ciocche di capelli (masse invece di ciocche),
  le dita sull'impugnatura e la posa frontale simmetrica.

## AF02 — Nemici

| Nemico | Nativo | Stato | Voto |
| --- | --- | --- | --- |
| footman | 64 | in gioco | 9/10 |
| grunt | 64 | in gioco | 8/10 |
| sentinel | 64 | in gioco | 9/10 |
| rifleman | 64 | in gioco | 9/10 |
| druid | 64 | in gioco | 9/10 |
| kirintor | 64 | in gioco | 9/10 |
| priest | 64 | in gioco | 8/10 |
| paladin | 64 | in gioco | 10/10 |
| huntress | 64 | in gioco | 8/10 |
| knight | 64 | in gioco | 10/10 |
| treant (élite) | 96 | in gioco | 8/10 |
| elemental (élite) | 96 | in gioco | 8/10 |
| campioni (mini-boss) | 192 | in gioco | 9/10 |

Pipeline attiva: `assets/enemies/<id>.png` sostituisce la sprite ASCII, con sagoma bianca per il colpo
e dissolvenza della morte; collisione invariata (`e.r`). Fogli: `docs/art/bench-enemy-roster.png`
(ogni nemico a 2x e alla dimensione reale di 28 px).

Costruzione: `tools/forge/footman.py` e `tools/forge/grunt.py` per i primi due, poi `tools/forge/enemies.py`
(sentinel, rifleman, kirintor) — ognuno con anatomia, equipaggiamento e palette propri, non ricoloriti.
Il sentinel ha corporatura snella, arco curvo e faretra; il rifleman è basso e massiccio con barba a trecce
e blunderbuss; il Kirin Tor è una figura incappucciata senza gambe visibili, con bastone e orbe fluttuante.

## AF03 — Boss

| Campione | Nativo | Stato | Voto |
| --- | --- | --- | --- |
| maiev | 192 | in gioco | 9/10 |
| tyrande | 192 | in gioco | 9/10 |
| malfurion | 192 | in gioco | 9/10 |
| jaina | 192 | in gioco | 9/10 |
| thrall | 192 | in gioco | 9/10 |
| varian | 192 | in gioco | 9/10 |
| uther | 192 | in gioco | 10/10 |
| anduin | 192 | in gioco | 8/10 |
| khadgar | 192 | in gioco | 8/10 |
| velen | 192 | in gioco | 8/10 |
| amanthul (fine gioco) | 384 | in gioco | 8/10 |

Tyrande (`tools/forge/bosses.py`): veste bianca con orlo d'argento, corazza a mezzaluna, capelli teal,
tiara con gemma lunare, arco di Elune con freccia incoccata. Jaina: cappotto bianco su tabardo blu,
gemma di ghiaccio alla cintura, capelli biondi con ciocca bianca, bastone con cristallo di ghiaccio e
schegge sospese. Entrambe le facce hanno sopracciglia, naso e bocca ombreggiati, non un ovale vuoto.
Foglio: `docs/art/bench-champions.png` (sei campioni a nativo + 84 px, la dimensione reale in campo).

Uther, Anduin, Khadgar e Velen (`tools/forge/bosses3.py`): Uther ha martello da guerra con becco e
faccia piatta, libram aperto e barba bianca separata dall'elmo da una linea scura; Anduin piastre
chiare con leone d'oro sul petto, mace a testa di leone e luce sacra con raggi nella mano sinistra;
Khadgar veste lunga senza gambe, glifi arcani disegnati come segni e non ovali; Velen pelle blu
draenei, corna con costolature, barba bianca con trefoli e bastone di luce.

Malfurion, Thrall e Varian (`tools/forge/bosses2.py`) sono costruiti con la stessa griglia da 128
unità degli altri. Nella prima passata sono stati corretti: occhi infossati (prima erano due macchie
chiare), mani con dita separate invece di muffole, ombre di contatto sotto manto/spallacci/cintura,
e una rampa colore con ombre più profonde e luci più alte per dare volume alle piastre.
Il martello di Thrall è stato semplificato: testa pulita con fasce d'oro, runa centrale e punte
laterali, perché le due teste di lupo si impastavano a 84 px.

**Bug di scala corretto**: `bosses.py` disegnava le coordinate su una griglia da 128 dentro una tela
da 192, quindi Tyrande e Jaina occupavano solo il 37% della loro immagine e restavano piccole e
spostate in alto a sinistra. `tools/forge/scale.py` (`Scaled`) moltiplica coordinate, raggi e
spessori di linea per `native/128`: ora i campioni riempiono la tela e in partita hanno la stessa
dimensione di Maiev.

Maiev (`tools/forge/maiev.py`): maschera incappucciata con occhi ciano, piastre viola con spuntoni,
cappotto a pannelli, catene sulla spalla e Umbra Crescent ad anello. Il PNG sostituisce anche il
ritratto nella barra del boss e nella card di ingresso in scena — non solo lo sprite in campo.
Benchmark: `docs/art/bench-maiev.png` (vecchio, nuovo a nativo, 80 px in campo).

Aman'Thul (`tools/forge/amanthul.py`) e' un titano, non un mortale: armatura di bronzo su corpo di
stelle, corazza con nucleo cosmico, corona a tre guglie con gemme, barba di luce, anelli runici che
orbitano attorno al busto, una stella nella mano sinistra e una clessidra in quella destra. 384 px
nativi, 72 colori, 49 KB. In gioco appare a 124 px, il piu' grande del roster.

## AF04 — Armi (completata)

| Arma | File | Stato | Nota |
| --- | --- | --- | --- |
| Warglaive di Azzinoth | wglaive | in gioco | lame fel a X, nucleo dorato |
| Ashbringer Corrotta | wchaos | in gioco | lama viola con rune, guardia a teschio |
| Bastone Illusorio | wflame | in gioco | cristallo arcano con schegge |
| Lama Lunare | wmoon | in gioco | corta, guardia a mezzaluna |
| Tomo del Vuoto | wvoid | in gioco | dorso, blocco pagine, sigillo, fibbia |
| Falce del Disfatore | wsoul | in gioco | lama larga, volto luminoso sull'asta |
| Sulfuras | wlight | in gioco | testa in acciaio e oro, tre gemme sacre |

Ogni arma ha il PNG a 128 e un **mip icona a 56** (`tools/forge/mips.py`), usato dalla fucina,
dalle card di level-up e dai tooltip al posto delle icone jpg. Costruzione in `tools/forge/weapons.py`.
Foglio: `docs/art/bench-weapons.png` (nativo + icona reale).

Due armi sono state rifatte dopo la prima lettura critica: il tomo sembrava una cassa (aggiunti dorso,
pagine e fibbia) e la falce aveva la lama troppo piccola (allargata e schiarita sul filo).

## AF05 — Icone (completata)

Le 30 icone sono PNG da 64 px costruiti da `tools/forge/icons.py`: piastra con bordo per categoria
(ferro abilita', bronzo passive, oro evoluzioni), alone del proprio elemento e un emblema per icona —
lama fel incrociata, sfera di fuoco con fiamme, tre fulmini, teschio d'ombra, martello con gemme,
tomo, falce, cuore, scudo, magnete, stivale alato, glifi arcani, occhio della sapienza e cosi' via.

Il registro (`assets/icons/registry.json`, `icons.js`, `PROVENANCE.md`) e' rigenerato da
`tools/forge/gen_icon_registry.py`: ogni voce dichiara `source: forged`, dimensione, byte e sha256.
**I 30 jpg presi dal database di WoW sono stati cancellati**: non c'e' piu' nessun asset di terzi nel
repository. Foglio di confronto: `docs/art/bench-icons.png` (64 px a 2x e 28 px, la dimensione in HUD).

Tre icone sono state rifatte dopo la lettura della silhouette (falce, guanto, stivale alato): la prima
versione era una macchia scura illeggibile a 28 px.

## AF06 — Animazione

Non iniziata. La produzione statica e' chiusa (personaggi, nemici, campioni, armi, icone): ora ogni
personaggio puo' avere un pivot coerente e un foglio di frame (idle 4-8, walk 6-8, attack 6-12).

## AF07 — Ambienti (in corso)

Gli arredi del Crocevia sono sprite veri, non piu' primitive nel canvas:

| Prop | Nativo | Disegnato | Note |
| --- | --- | --- | --- |
| Fountain (Moonwell) | 224x144 | 112x72 | bacino a tre gradini, getto centrale, cristallo, rune |
| Gate (portale Fel) | 256x232 | 128x116 | pilastri runici, architrave, vortice a onde concentriche, schegge |
| Throne (Re Lich) | 224x248 | 112x124 | basamento a gradoni, schienale, teschi, corona di ghiaccio |
| Armory (Garrosh) | 248x224 | 124x112 | incudine e martello, rastrelliera con tre lame, stendardo, corazza |
| Statue | 184x248 | 92x124 | guardiano cornuto con glaive, occhi Fel, muschio sulle pietre |
| Brazier | 88x124 | 36x50 | tre lingue di fuoco caldo, braci ardenti |
| Torch | 68x144 | 26x54 | fiaccola su palo, cesto in ferro, fiamma calda |
| Codex | 168x160 | 84x80 | leggio in pietra, libro aperto con pagine e runa Fel |
| Banner | 72x120 | 36x60 | stendardo di velluto cremisi, asta in legno, sigillo Fel dorato |
| Crate | 60x60 | 30x30 | cassa in legno, listelli, angolari in ferro, chiodi |
| Barrel | 56x68 | 28x34 | botte a doghe con due cerchi in ferro e coperchio |
| Crystal | 68x88 | 34x44 | grappolo di cristalli Fel su roccia, con bagliore |
| Trophy | 60x104 | 30x52 | coppa d'oro su piedistallo, fiamma interna, braci sospese |
| Vine | 60x116 | 30x58 | rampicante appeso con foglie e bacche Fel luminose |
| Rug | 192x304 | 96x152 | tappeto di velluto viola, bordura e rombi dorati, runa Fel, frange |

Pipeline: `tools/forge/props.py` (autore in unita' d'arte, rendering al doppio, quantizzazione a 56
colori). Foglio di confronto: `docs/art/bench-props.png` e `bench-props-zoom.png`. Composizione a
scala reale dell'hub: `python3 tools/forge/hub_mock.py` (verifica di ancoraggio e proporzioni senza
browser). In gioco il prop si disegna con `hubPropDraw`; se il PNG manca si torna alle primitive, e
`tools/test_hub.js` copre file, dimensioni, alpha, proporzioni e assenza di errori di disegno.
Il tappeto e' disegnato prima di tutto il resto (`oy` per l'ancoraggio centrale) cosi' non copre
mai fontana, leggio o giocatore.

Resta da fare solo la pavimentazione (piastrelle procedurali con giunti, crepe e muschio) e le pareti
dell'hub.

## AF08 — Effetti

Particelle e glow procedurali, nessun asset dedicato.

## AF09 — Interfaccia

Tessere e griglie fatte, ma senza cornici e texture proprie: le icone nuove di AF05 guideranno
il resto.

## Performance misurata

`node tools/stress.js` scrive `docs/PERF.md`; `tools/test_perf.js` lo verifica a ogni push. Il campo si
ferma a 280 nemici e il costo passa da 9.7 ms (vuoto) a 13.4 ms (280 nemici): crescita lineare, nessun
collo di bottiglia quadratico, zero eccezioni del loop. I numeri sono CPU su canvas mock: il frame time
su iPhone va misurato a mano.

## Bug noti risolti

- **Schermo nero al level up (v41)**: la regola CSS `canvas{position:fixed;inset:0;width:100%;
  height:100%}` si applicava anche alle canvas delle icone. Le carte del level up creavano una canvas
  icona che veniva quindi stirata a **tutto schermo sopra il gioco**: le icone scure sembravano uno
  schermo nero, quella della sapienza si vedeva come un occhio gigante sfocato. Ora la regola e' su
  `#game` e le canvas icona hanno `position:static` con dimensione propria.

## AF10 — QA artistica

| Strumento | Cosa fa |
| --- | --- |
| `tools/forge/bench.py` | sprite vecchio/nuovo/nativo/zoom/dimensione gameplay |
| `tools/forge/bench_npc.py` | confronto dei due venditori |
| `tools/test_sprites.js` | PNG validi, dimensioni native, alpha, peso, percorsi, fallback, mip, run senza errori |

Misure reali: sprite protagonista 21 KB (256), mip 96 = 9 KB, mip 62 = 5 KB, nemici 64 = 5-8 KB.
Nessuna regressione di frame: 180 frame di run con sprite forzati, `errors: 0`.

## Problemi tecnici noti

- `np.roll` avvolgeva i pixel da un bordo all'altro nell'outline, nel rim light e nel despeckle:
  risolto con uno shift a riempimento zero. Ha spiegato le barrette nere sopra le teste.
- Il nearest da 256 a 62 impasta: risolto con i mip.
- Il carattere bitmap del gioco non ha accenti né minuscole: ogni testo canvas va in maiuscolo.

## Prossime azioni

1. AF07: chiudere con pavimentazione e pareti dell'hub.
2. AF06: fogli di animazione per Illidan e per i campioni.
3. AF08: libreria di effetti per elemento (Fel, gelo, fuoco, sacro, ombra, natura).

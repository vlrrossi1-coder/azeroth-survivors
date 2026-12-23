# ART FORGE — stato della produzione artistica

Aggiornato: sessione corrente. Ogni voce "in gioco" significa: PNG versionato, precache del service
worker aggiornato, test automatici che lo coprono, deploy verificato su GitHub Pages.

## Fase corrente

**AF01-AF05 completate**: protagonista, 12 nemici, 11 campioni, 7 armi e **30 icone disegnate da noi**.
**AF06, AF07 e AF08 chiuse**: quindici arredi del Crocevia, pavimento e pareti come sprite; Illidan
animato su 16 frame (idle 4, camminata 6, attacco 6); libreria di impatti per otto elementi con forme
distintive, dissolvenza dei morti a moti ascendenti, scia dei proiettili e telegraph dei boss finalmente
disegnati. **AF06 esteso a tutto il roster**: 12 nemici con ciclo di camminata a 4 frame e 11 campioni
con idle a 4 frame. Prossime: AF09 interfaccia, poi bilanciamento.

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

## AF06 — Animazione (protagonista)

`tools/forge/hero_anim.py` chiama 16 volte lo stesso generatore con un dizionario di posa: ali, due
gambe, braccia con warglaive, torso e testa sono disegnati su layer separati e composti con
`illidan.paste` (offset intero nello spazio supersampled). Foglio 384x192 in
`assets/sprites/hero_anim.png`, righe: idle 4 (4 fps), camminata 6 (10 fps), attacco 6 (27 fps).
Il gioco sceglie la riga dallo stato (`P.moving`, `P.swing`) sia in partita sia nel Crocevia, con
fallback allo sprite statico se il foglio non e' caricato.

| Riga | Frame | Come si muove |
| --- | --- | --- |
| idle | 4 | respiro (bob del torso e testa), colpo d'ala, braccia che seguono |
| walk | 6 | passo alternato con oscillazione laterale, controllo del peso, braccia in controfase |
| attack | 6 | caricamento con ali spiegate, colpo in avanti, ritorno |

Benchmark: `docs/art/bench-hero-anim.png`.

### I nemici camminano (AF06 esteso a tutto il roster)

`tools/forge/walk_anim.py` costruisce il passo dai PNG gia' approvati, senza ridisegnare niente:
la sprite viene tagliata sulla linea dell'anca (62% dell'altezza) e le due meta' della fascia
gambe vengono sollevate a turno, mentre il torso fa mezzo passo di bob. La fascia viene prima
svuotata e poi ridipinta nella posizione nuova, quindi non resta nessun piede fantasma e il
piede conserva tutti i pixel; sotto il piede alzato resta trasparente, che e' esattamente
l'aria del passo.

| Dettaglio | Scelta |
| --- | --- |
| Frame | 4 (neutro, sinistro, neutro, destro) |
| Frequenza | 7 fps, sfasata per nemico da `e.wob` |
| Alzata gamba | 5,5% del nativo (3 px a 64, 5 px a 96) |
| Bob del torso | meta' dell'alzata |

Le ampiezze non sono arbitrarie: in partita un nemico sta in 28-42 px, dove **un pixel nativo
vale meno di mezzo pixel a schermo**. Sotto i 3 px nativi il nearest-neighbour cancella il
movimento, sopra i 6 px il passo sembra un salto.

Il treant e l'elementale non hanno gambe da alzare: il loro passo e' un'inclinazione di tutto
cio' che sta sopra la base (4% del nativo), perche' la prima versione a gambe spezzava la base
in due lastre con una fessura orizzontale.

Fogli: `assets/enemies/<id>_walk.png` (256x64, 384x96 per gli elite), 60 KB in totale.
Benchmark a 2x e alla dimensione reale: `docs/art/bench-enemy-walk.png`.

### I due vendor del Crocevia

Garrosh e il Re Lich usano la stessa tecnica: `garrosh.build(native, pose)` e
`arthas.build(native, pose)` disegnano gambe, torso, spalle, braccia, testa e arma
su layer separati e li compongono con `layers.paste`, quindi la testa e il busto
possono respirare senza deformare il resto. `tools/forge/npc_anim.py` produce
`assets/npc/lichking_anim.png` e `garrosh_anim.png` (quattro frame da 128 px,
3 fps), che il Crocevia riproduce in loop: i vendor non sono piu' statue.

Il Re Lich e' stato ripulito: meno rune luminose sul petto, mani leggibili
sull'elsa, lama di Frostmourne con la punta verso il basso. Garrosh e' stato
rifatto sulla reference: **pelle rosso ruggine da orco Mag'har** (ramp campionata
dai colori della fan art: medio `#92502c`, ombre `#4d2716`), zanne, pauldron
spinoso e Gorehowl con la testa d'ascia a mezzaluna impugnata davvero dal pugno.
Benchmark: `docs/art/bench-npc.png`. Nemici e campioni hanno ancora l'animazione procedurale
(respiro, inclinazione, scatto) e non un foglio di frame proprio: e' il prossimo passo naturale.

## AF07 — Ambienti (chiusa)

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

### Pavimento e pareti

`tools/forge/tiles.py` forgia nove tessere in **esattamente la griglia di pixel del canvas**: il
Crocevia e' disegnato a una unita' d'arte ogni due pixel, quindi una piastrella da 46 unita' e' larga
23 px. Le tessere sono native 23x23 e vengono ridisegnate a 46 unita': un pixel di sprite su un pixel
di canvas, senza ricampionamento.

| Tessera | Nativo | Uso |
| --- | --- | --- |
| floor0-1 | 23x23 | lastra base, due varianti di tono |
| floor2 | 23x23 | scheggiata |
| floor3 | 23x23 | muschio (piu' raro) |
| floor4 | 23x23 | incrinata (piu' rara) |
| floor5 | 23x23 | macchia Fel tenue |
| path0-2 | 23x23 | sentiero piu' chiaro, rombo dorato, crepe |
| brick0-1 | 22x9 | conci della parete nord |

La scelta e' pesata su `hash2` per una distribuzione stabile: 34% lastra chiara, 28% base, 12%
scheggiata, 10% muschio, 9% incrinata, 7% Fel. Benchmark: `docs/art/bench-tiles.png`.
AF07 e' chiusa: nessun prop, tessera o parete del Crocevia e' piu' disegnato a rettangoli.

## AF08 — Effetti

Libreria per elemento in `game.js` (`ELEMENT_FX` + `ELEMENT_SHAPE_GEO`), otto famiglie con palette,
forma e fisica proprie:

| Elemento | Forma | Fisica | Fonte |
| --- | --- | --- | --- |
| fel | schegge verticali 1x3.4 | spinta forte, gravita' leggera | Warglaive |
| fire | faville 2x2 | salgono (gravita' -140), freno alto | Palla di Fuoco |
| frost | schegge | lente, si allungano | Turbine |
| holy | raggi 1x4.2 | verso l'alto, vita breve | Nova Sacra, Consacrazione |
| shadow | volute 2.6x2.6 | lente, salgono | Dardo d'Ombra |
| nature | foglie 2.4x1.4 | cadono (gravita' +24) | druidi, treant |
| arcane | schegge fredde | medie | Fulmine a Catena |
| physical | scintille 1.6x1.6 | rapidissime, si spengono subito | colpi fisici |

In piu': dissolvenza dei nemici con moti che salgono (18 per i campioni), burst bianco-dorato sui
critici, scia a tre pixel dietro ogni proiettile, e **i telegraph dei boss ora si vedono**: prima
esistevano nella logica (danno ad area, cono, radice) ma non venivano disegnati, quindi si subivano
colpi ad area senza nessun avviso. Ora c'e' cerchio che si riempie con anello pulsante e scintille
sul bordo, oppure striscia ruotata per i raggi.

Il pool delle particelle resta limitato a 420 elementi e `S.lowFx` dimezza i conteggi.

## AF09 — Interfaccia (cornici forgiate)

Le carte del level up hanno una **cornice per tipo**: verde Fel per le abilita,
bronzo per i talenti, oro con bagliore interno per le evoluzioni, viola per
l'Ascensione.

I pannelli, le carte e la barra dell'HUD non sono piu rettangoli CSS: `tools/forge/ui_frame.py`
forgia cinque ritagli a nove caselle in `assets/ui/`.

| Ritaglio | Nativo | Dove |
| --- | --- | --- |
| `plate.png` | 64, bordo 10 | pannelli dei vendor, pausa, statistiche finali |
| `plate_gold.png` | 64, bordo 10 | cornice d'oro, intestazioni |
| `plate_thin.png` | 40, bordo 7 | carte del level up |
| `plate_thin_gold.png` | 40, bordo 7 | carte leggendarie ed evoluzioni |
| `rail.png` / `rail_hud.png` | 20x9 / 12x7 | barre dell'HUD (vita, tempo, contatori, strip abilita) |
| `ornament.png` | 16x11 (4x) | gemma centrale dei titoli di sezione |

Regola d'oro imparata qui: **un bordo si legge se il fascio superiore-sinistro e chiaro e
quello inferiore-destro e scuro.** La prima versione usava la stessa rampa sui quattro lati e
sembrava piatta; girando la rampa opposta sul lato in ombra il metallo compare. I rivetti
hanno un contorno nero, altrimenti si confondono con la fascia su cui stanno: la prima bozza
era invisibile perche usava gli stessi colori del bordo.

Due pesi, non uno: il pannello usa il bordo da 10 px (18 px CSS), le carte da 7 px (10 px CSS),
perche una cornice pesante su una carta alta 70 px mangia icona e testo.

L'HUD disegnato su canvas usa la rotaia a tre caselle (cappucci da 3 px) al posto del
`fillRect` con bordo a 1 px: `uiRail()` in `game.js`, con il ripiego al rettangolo piatto se
l'immagine non e ancora caricata.

## AF08 — Effetti delle evoluzioni (chiusa)

Prima un'abilita evoluta cambiava solo i numeri: stesso proiettile, stesso colore, stessa forma.
Ora ogni evoluzione ha una firma riconoscibile a colpo d'occhio, disegnata su canvas (nessun PNG
nuovo da scaricare) e accesa solo quando `w.evo` e vero.

| Evoluzione | Firma visiva |
| --- | --- |
| Warglaive | scia dorata, alone con tre scintille orbitanti, lama gemella controlante |
| Fireball | alone dorato sul proiettile, scia calda |
| Whirlwind | otto raggi che ruotano dentro l'onda |
| Holy Nova | seconda onda interna piu un giro di colonne di luce |
| Chain | biforcazioni dal punto medio di ogni segmento e nodi bianchi |
| Shadow Bolt | alone dorato sul proiettile viola |
| Consecration | zona con due archi runici che ruotano e otto sigilli sul bordo |

La traccia di scia di un proiettile evoluto passa da verde Fel a oro: e il segnale piu leggibile
durante un'orda, perche si vede in movimento anche quando la forma e coperta dai nemici.

Le biforcazioni del fulmine sono deterministiche (nessun `Math.random` nel disegno): un effetto
casuale per frame avrebbe tremato e reso i test non riproducibili.

## W06 — Pericoli ambientali (chiusa)

Ogni mondo ora ha **un pericolo proprio**, non solo una tavolozza diversa. `HZ` in `game.js`:

| Mondo | Pericolo | Telegrafo | Raggio | Cosa fa |
| --- | --- | --- | --- | --- |
| DUROTAR | Frana | 1,25 s | 64 | botta fisica, 6% vita al giocatore |
| FEL OUTLAND | Pioggia Fel | 1,15 s | 72 | danno Fel, 7% vita |
| CORONA DI GHIACCIO | Scheggia di ghiaccio | 0,95 s | 58 | danno gelo e rallentamento 1,6 s |
| TEMPIO NERO | Fessura d'ombra | 1,35 s | 78 | danno ombra e blocco 0,55 s |
| ZANGARMARSH | Spore tossiche | 1,10 s | 84 | danno natura e rallentamento 2,2 s |

Il telegrafo e un cerchio che si riempie, con tre scintille che ruotano sul bordo: si legge anche
con venti nemici addosso, perche il riempimento dice *quanto manca* e non solo *dove*. Quando
colpisce, l'anello si espande e parte il burst dell'elemento giusto.

Il pericolo e tarato sul giocatore, non contro di lui: il danno ai nemici scala con il tempo
(120 di base, +1 ogni 1,5 s), quello al giocatore e una percentuale fissa della vita massima
(4-8%) e non puo scendere sotto 1. Prima comparsa a 10 s, poi una ogni 7-12 s, doppia dopo i
2 minuti, massimo sei in campo.

## R1 — P0: nomi, una schermata, armeria piena (chiusa)

**Targhe dei vendor.** La scritta `TAPPA` accanto al nome veniva letta come un cognome ("GARROSH
TAPPA"): tolta dal motore e dalla pagina, il suggerimento resta solo nella barra in basso. La targa
ora e un blocco da 19 px con bordo 2 px, testo a 2x, e un **puntatore** verso il personaggio.
La posizione non e piu calcolata sull'altezza dichiarata dello sprite ma sul **primo pixel opaco**
dell'immagine (`measureNpcTop`, misurato una volta al caricamento): cosi la targa sta sopra la testa
anche quando l'art ha margini trasparenti diversi, e c'e un clamp che impedisce di finire sul busto.

**Regola "una schermata".** Il pannello del vendor e alto `100dvh` e non scorre per scelta: righe da
3 px di padding, icone 22 px, nomi 10,5 px, descrizioni su una riga clippata, pulsanti 40x9.
Se il contenuto supera comunque l'altezza, `fitStation()` lo misura al primo frame e applica
`.tight` e poi `.tighter` (nasconde le descrizioni, poi le note): la misura la fa il dispositivo, non
una stima scritta a mano.

**Armeria.** Da 2 righe a **8 pezzi** (`GEAR`) piu 2 potenziamenti: elmo, spalle, petto, bracciali,
gambali, stivali, cintura, tabarro, ognuno con un bonus diverso, piu due **set bonus** a 4 e 8 pezzi
(+20 vita; +5% danno e -5% danni). I pezzi si salvano in `meta.gear`, entrano in `metaMods()` e
sopravvivono al caricamento di un salvataggio vecchio (senza il campo, parte vuoto).

## R1 — P1: Paragon infinito e talenti profondi (chiusa)

**Paragon del Traditore** (Fontana, sopra i talenti). Grado senza tetto: costo `140 x 1,15^grado`,
ogni grado da **+1% danno e +0,5% area**, e **una scelta di perk ogni 5 gradi**. Sei perk
perpetui, cinque livelli ciascuno: Furia Perpetua (+4% danno), Vigore Perpetuo (+15 vita), Passo
Infinito (+3% movimento), Mano Celere (+3% attacco), Sete d'Oro (+6% frammenti), Occhio del
Traditore (+2% critico). Lo stato vive in `meta.paragon` (`grade`, `perks`, `pending`), quindi le
scelte non spese restano in sospeso anche chiudendo il gioco.

| Grado | Costo | Danno cumulato |
| --- | --- | --- |
| 1 | 161 | +1% |
| 10 | 566 | +10% |
| 20 | 2290 | +20% |
| 30 | 9266 | +30% |

**Talenti a 72 livelli.** Le sei statistiche passano da 5 a **8 livelli** (costi fino a 530) e
arrivano **sei nodi meccanici** in due nuovi gradi del ramo:

| Nodo | Grado | Max | Cosa fa davvero |
| --- | --- | --- | --- |
| Esecuzione | IV (12 talenti) | 3 | +25% danno sotto il 25% di vita del bersaglio |
| Spine | IV | 3 | chi ti colpisce da vicino subisce 8 danni per livello |
| Sanguisuga | IV | 3 | +1 vita per uccisione, per livello |
| Predatore | V (22 talenti) | 3 | +10% danno a campioni ed elite |
| Risonanza | V | 2 | +1 perforazione e +8% area per livello |
| Giocatore | V | 3 | +2% critico e +15% danno critico per livello |

I nodi non sono percentuali travestite: Esecuzione cambia il breakpoint di un bersaglio quasi
morto, Spine punisce chi ti sta addosso, Risonanza cambia quanti nemici attraversa un proiettile.

## R1 — P1.3 economia e AF06 attacchi (chiuse)

**Curva dei frammenti** (`runReward`): prima `uccisioni/8 + tempo/6 + 60 vittoria`, ora
`uccisioni/6 + tempo/5 + profondita x 25 + 80 vittoria`, sempre moltiplicato per Cupidigia. Una buona
run da 150 s con 1500 uccisioni paga **355** frammenti invece di ~250, e la profondita (il mondo
raggiunto) per la prima volta conta.

| Traguardo | Costo | Run forti necessarie |
| --- | --- | --- |
| Albero talenti completo (72 livelli) | 18 580 | ~53 |
| Paragon grado 10 | ~2 843 | ~9 |
| Paragon grado 20 | ~14 337 | ~40 |

La schermata di fine corsa ora **spiega il pagamento**: "237 da uccisioni · 30 da tempo · 50 da
profondita", invece del solo totale.

**AF06 — i nemici colpiscono.** `tools/forge/atk_anim.py` ricava da ogni sprite un foglio di 4
frame: il corpo arretra, poi scatta in avanti con la fascia alta (tagliata al petto) che anticipa il
colpo, poi rientra. I piedi restano piantati, quindi si legge come una stoccata e non come un
saltello. L'ampiezza e il 5% del nativo: a 30 px di gioco servono almeno 3 px nativi perche il
nearest-neighbour non cancelli il movimento.

`e.atk` (0,30 s) viene armato quando il nemico colpisce in mischia, quando scaglia un proiettile e
quando un campione carica; `drawEnemy` sceglie il frame dalla fase della stoccata. Fogli:
`assets/enemies/<id>_atk.png` (256x64, 384x96 per gli elite), 60 KB. Benchmark:
`docs/art/bench-enemy-atk.png`.

## W07 — Eventi dinamici di mondo (chiusa)

Ogni 45-70 secondi la mappa propone qualcosa che non e un nemico in piu. Un solo evento alla volta,
annunciato da una targhetta sotto il timer.

| Evento | Durata | Cosa succede |
| --- | --- | --- |
| Altare del Fel | 22 s | cerchio runico a terra: entrandoci prendi il 35% dell'XP del prossimo livello e 12 vita, una volta sola |
| Mercante Errante | 20 s | un forziere con lanterna: raggiungerlo paga 45-75 frammenti (per Cupidigia), una volta |
| Ondata Speciale | 3 s | dieci nemici in cerchio con vita x1,7 e **XP doppio** |
| Tempesta di Mana | 12 s | tutti i nemici rallentano del 25% per la durata |

Il disegno usa lo stesso linguaggio dei pericoli: cerchio che pulsa, scintille sul bordo, e il colore
dell'elemento (Fel per l'altare, oro per il mercante). Un evento non si sovrappone mai a un altro:
`startWorldEvent` sostituisce quello in corso, e il timer riparte solo quando il precedente e finito.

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

## v56 - Eventi spettacolari e ritmo dei livelli

- Eventi di mondo: colonna di luce, anelli runici orbitanti, alone radiale, cornice a tempo,
  onda d'urto all'apparizione e al prelievo, numeri fluttuanti ("+XP", "+PV", "+shard").
- Indicatore a schermo: freccia ai bordi del viewport con distanza in metri quando l'evento e fuori
  campo, chevron pulsante sopra il bersaglio quando e dentro.
- Annuncio centrale grande (scala 2) con sottotitolo, al posto della placchetta da 9 px.
- Ondata speciale: flash rosso, shake 13, due onde d'urto, 12 getti di particelle in cerchio.
- Tempesta di mana: tinta blu sullo schermo e 26 scie di pioggia per tutta la durata.
- Ritmo: `xpForLevel` 12 x 1,55^(lvl-1) con `XP_SCALE` 0,7. Misurato con `tools/simulate.js 180 1`:
  livello 11 a 2:48 (prima il tetto si toccava a 2:30). `tools/test_pacing.js` blinda la curva.

## v57 - Il Portale Oscuro (W13)

- Asset derivati dalla pixel art fornita: `assets/art/portal/dark_portal.png` (128x72),
  `dark_portal_icon.png` (64x36), `dark_portal_hero.png` (512x289, fondale della transizione).
  Sorgente conservata in `assets/source/dark_portal_ref.jpg`, pipeline `tools/forge/dark_portal.py`
  (maschera per colore + sagoma ad arco, 60,7% dei pixel conservati).
- Il mondo non avanza piu col tempo: ogni mondo ha un campione, la sua morte accende il portale
  (3,2 s di carica), attraversarlo porta al mondo successivo. Il quinto portale chiude la run in vittoria.
- Gate dormiente visibile dall'inizio di ogni mondo, con etichetta (`SIGILLATO` / `SI APRE` / `ENTRA`).
- Transizione: zoom sul vortice, fondale del portale a schermo intero, iride, flash verde, taglio netto.
- Wayfinding unificato: `drawMarkerTo` serve eventi e portale (freccia al bordo + distanza).
- `tools/test_portal.js`: 22 asserzioni su gate dormiente, gate che non si apre col tempo, uccisione del
  campione, carica, apertura, attraversamento, mondo successivo, divieto a portale chiuso, vittoria
  sull'ultimo portale, endless senza portale.

## v58 - La Fucina errante (W13b)

- Nuovo evento di mondo `forge`: un incudine da fabbro con martello, scintille e banco illuminato,
  raggiungibile a piedi, annunciato e signpostato come gli altri.
- Effetto: porta **un'abilita al livello successivo** (la piu arretrata), con annuncio dedicato
  (`<NOME> POTENZIATA`, livello); a build completa paga esperienza e frammenti.
- Cosi le evoluzioni hanno una strada fisica: si trova la Fucina nel mondo, non si spera nel dado del level-up.

## v59 - Scala dei livelli, build a 10 pezzi, Ascensione disciplinata

- **Livelli 1-60** (`MAX_LEVEL 60`), curva quadratica `xpForLevel = 4 + L + 0.3L^2`.
  Misure con bot immortale: livello 16 a 1:30, 32 a 3:00, 54 a 5:00, tetto verso 6:30-7:00.
  Prima il tetto si toccava a 2:30.
- **Build fissa**: 6 abilita (`WEAPON_SLOTS`) + 4 talenti (`PASSIVE_SLOTS`) = 10 pezzi, slot separati
  (prima i talenti consumavano gli slot delle armi).
- **Abilita fino al livello 12** con scaling dedicato oltre il 6 (`lateSteps`): danno x1.14, area x1.06,
  ricarica x0.96 per passo, cosi i livelli alti contano davvero.
- **Forzieri**: prima davano un pick intero (2-3 pick per livello, build saturata al livello 18);
  ora i forzieri di elite e nemici grossi danno un bonus di esperienza fisso, il pick lo danno solo
  i campioni. Fine del circolo vizioso esperienza -> pick -> esperienza.
- **Nemici piu duri col tempo** (`hpMul` con secondo fattore `1 + t/260`): il tasso di uccisioni non
  esplode, quindi l'esperienza cresce in modo leggibile invece che a valanga.
- **Ascensione**: compare solo al tetto (60) e solo a build completa; ogni grado costa sempre di piu
  (`ascendCost`); dopo 4 gradi la carta mostra la casella **NON CHIEDERMELO PIU** che salva la scelta
  nel profilo e da quel momento il grado si prende in automatico, senza aprire la schermata.
- **HUD onesto**: `LV10` diventa `LV 10` fino al tetto e `LV60 MAX` dopo, con il grado a destra (`ASC n`);
  la carta dell'Ascensione mostra `ASCENSIONE - GRADO n` invece di un livello che sembrava quello del
  personaggio. La schermata di scelta mostra `MAX 60` al tetto.
- Nuovo `tools/test_progress.js` (22 asserzioni) e `tools/test_pacing.js` aggiornato.

## v60 - Passata sugli effetti

- **Particelle a scia**: sopra una certa velocita la particella disegna una linea orientata al moto
  invece di un quadratino, piu nucleo bianco sulle particelle luminose: lame, fulmini e schegge ora
  leggono come movimento.
- **Impatto**: ogni colpo genera una croce di scintille orientata, i critici aggiungono due anelli
  (oro + elemento) e i colpi su campioni ed elite lasciano un anello elementale.
- **Morte**: anello dell'elemento del nemico, secondo anello scuro sui grossi, cosi le ondate si
  leggono anche con 200 nemici a schermo.
- **Gemme**: alone pulsante, nucleo bianco, scintille periodiche, e un piccolo anello al momento
  della raccolta.
- **Livello**: anello dorato + anello bianco sottile + 10 raggi dal personaggio, aura sul corpo e
  bagliore sui bordi dello schermo per mezzo secondo.
- **Ascensione**: onda viola, 14 raggi viola e bianchi, aura persistente sul personaggio.

## v61 - Le arene (W14a)

- **Cinque arene delimitate**, una per mondo, con nome, paletta e props propri:
  ACCAMPAMENTO ORCHI (1240x1560), FAGLIA FEL (1360x1440), PIATTAFORMA DI GHIACCIO (1200x1680),
  SALA DEL TEMPIO (1320x1520), PALUDE ALLAGATA (1400x1600).
- **Mura vere**: oltre il bordo si vede il vuoto, la fascia delle mura ha paletti ogni 120 unita e
  il giocatore non esce (clamp a 26 unita dal bordo). La camera resta dentro l'arena, quindi il
  bordo e sempre leggibile.
- **Props generati con seed** (22 per arena): spuntoni, cristalli fel, pilastri di ghiaccio, bracieri,
  canne di palude. Ombra a terra per ognuno, nessuna collisione: sono lettura dello spazio.
- **Una zona speciale per mondo** che cambia il combattimento: totem rituale (+18% danno e cura
  lenta), faglia fel (brucia chi ci sta dentro), ghiaccio vivo (rallenta al 66%), cerchio maledetto
  (marca i nemici potenziati), acqua bassa (cura ma rallenta).
- Eventi, portale e trappole vengono ora generati **dentro** l'arena, non oltre le mura.
- Nuovo `tools/test_arena.js`: 17 asserzioni su limiti, camera, props, zona, cinque arene distinte.

## v63 - Set piece: il muro di fel (W14b)

- Prima "fuga" dentro l'arena: ogni ~95 s, se nessun campione e in campo e il portale e sigillato,
  un **muro di fel** parte da un lato casuale dell'arena e attraversa la stanza a 92+7 per mondo.
- Chi resta dietro brucia (16 danni al secondo), chi corre avanti e al sicuro. Avviso grande in alto
  (`FUGGI >` con la freccia del lato giusto), banda verde con particelle e flash all'apparizione.
- Ricompensa a fine attraversata: 55 frammenti se non ti ha toccato, 25 se ti ha bruciato, piu
  esperienza nella fuga pulita, con annuncio dedicato.
- Non parte durante il combattimento con un campione ne mentre il portale e aperto, quindi non
  spezza mai un momento importante.
- Nuovo `tools/test_escape.js`: 14 asserzioni su partenza dal bordo, avanzamento, danno dietro,
  sicurezza davanti, uscita dall'arena, pagamento e lati diversi.

## v64 - Set piece: il duello (W14b)

- Secondo set piece: ogni ~140 s, se non ci sono campioni in campo, nessun muro di fel attivo e il
  portale e sigillato, parte un **duello**. Il campo si svuota con un'onda di morte, le ondate si
  fermano e resta un solo nemico potenziato (vita x45 + 6 per secondo di run, danno x1.35, taglia +25%).
- **Cerchio che si stringe**: parte da 210 unita e chiude di 5.4 al secondo fino a 74. Fuori dal
  cerchio si brucia (13 danni al secondo), dentro si e al sicuro: il duello diventa un problema di
  posizione, non solo di danno.
- HUD dedicato: placca `DUELO` con barra vita del nemico; vignetta scura fuori dal cerchio.
- Vittoria: 40 frammenti, esperienza pari al 30% del livello successivo, annuncio `DUELO VINTO`.
- I due set piece non si sovrappongono mai e nessuno dei due parte durante un combattimento con un
  campione o con il portale aperto.
- Nuovo `tools/test_duel.js`: 21 asserzioni su campo vuoto, ondate ferme, chiusura del cerchio,
  danno solo fuori, pavimento del cerchio, vittoria pagata, ritorno delle ondate, mutua esclusione.

## v65 - Set piece: l'assedio (W14b)

- Terzo set piece: ogni ~190 s, se nessun altro set piece e attivo e non ci sono campioni in campo,
  si apre una **breccia** su un lato casuale dell'arena, con tre arcieri alleati che la difendono.
- Gli alleati bersagliano il nemico piu vicino alla breccia (16 + 0.55 per secondo di run, scia di
  frecce visibile). I nemici dentro il raggio della breccia consumano l'integrita (7 al secondo per
  nemico), e durante l'assedio le ondate arrivano al 55% dell'intervallo.
- HUD dedicato: placca `ASSEDIO` con barra di integrita che diventa rossa sotto il 35%.
- Tenere la breccia paga 70 frammenti e il 35% del livello successivo; se cade arrivano sei elite
  in cerchio e nessuna ricompensa.
- Nuovo `tools/test_siege.js`: 16 asserzioni su breccia sul bordo, arcieri che sparano, integrita che
  cala, vittoria pagata, caduta che libera rinforzi, mutua esclusione con duello e muro di fel.

## v66 - Il boss cambia la stanza (W15a)

- In fase 2 il campione **modifica l'arena** invece di limitarsi a picchiare piu forte:
  `roomEffect(champion)` mappa ogni campione su un effetto di stanza.
- **Jaina** ghiaccia il pavimento: 4 lastre di ghiaccio, chi ci sta dentro si muove al 72%, con crepe
  animate e bordo luminoso.
- **Thrall** solleva 4 colonne di pietra: fanno da riparo e **fermano i proiettili nemici** (le palle
  si rompono in schegge all impatto).
- **Maiev** spegne la luce: vignetta quasi totale con un alone di 190 unita attorno al personaggio,
  i telegrafi restano leggibili.
- **Malfurion** fa crescere radici attorno al giocatore, **Tyrande, Velen e Anduin** accendono la
  stanza di luce, gli altri campioni fanno tremare il suolo.
- Annuncio `LA STANZA CAMBIA` con il sottotitolo dell effetto; l effetto dura 45 s e si spegne quando
  il campione muore o si cambia mondo.
- Nuovo `tools/test_room.js`: 11 asserzioni su mappatura dei campioni, presenza di lastre e colonne,
  annuncio, pulizia e attivazione reale al passaggio di fase.

## v67 - Il Crocevia ricorda (W16a)

- Il Crocevia ora ha un **anello di trofei**: ogni campione sconfitto almeno una volta lascia una
  statua su un plinto (sprite del campione, ombra, plinto in pietra con linea d'oro, torretta
  luminosa sopra la testa).
- Le statue si ordinano per numero di vittorie, si distribuiscono su un arco in fondo alla stanza e
  mostrano fino a tre tacche d'oro per le uccisioni ripetute.
- I trofei vengono dal salvataggio (`meta.bestiary[id].wins`), quindi restano fra una sessione e
  l'altra e compaiono anche nel profilo importato.
- Nuovo `tools/test_trophies.js`: 12 asserzioni su anello vuoto, comparsa, ordinamento per vittorie,
  conteggio, posizioni distinte e rendering stabile.

## v68 - Altri tre eventi di mondo (W13b)

- **BRANCO D_ELITE**: tre elite scelti dal pool del mondo, vita x4, danno x1.25, esperienza x4.
  Compaiono in cerchio attorno al giocatore con flash e scossa.
- **ROVINA**: zona con tre trappole del mondo piazzate attorno e tre forzieri di bottino al centro;
  raggiungibile a piedi, annunciata e signpostata come gli altri eventi.
- **PATTO DEL TRADITORE**: altare viola che, se attraversato, paga 90-140 frammenti e **cursa la run**
  (ogni patto +25% danno dei nemici). Annuncio `PATTO SUGGELLATO`, testo fluttuante e scossa.
- Tutti e tre entrano nel sorteggio degli eventi (40%, 40%, 30% di probabilita di essere nel pool) e
  usano il sistema di annuncio, marker e ricompense gia in produzione.

## Prossime azioni

1. Portale Oscuro come uscita di mondo (sbloccato dal boss) - vedi ROADMAP.md, W13.
2. AF06: fogli di attacco anche per i campioni (oggi hanno solo l'idle).
3. P2.3: audio per mondo (una traccia per ciascuno dei cinque).
4. P2.4: Boss Rush e Daily con seed.

## W22 — Il banco che si spiega (v70)

- Le icone non si rubano piu il posto: ogni riquadro disegna la sua tela, quindi il primo pezzo dell'armeria (e ogni doppione) ha di nuovo la sua icona.
- Le descrizioni restano anche quando il pannello si compatta: prima la modalita `tight` le spegneva, ora si rimpiccioliscono soltanto.
- Nuova barra di lettura sotto il pannello: toccando un oggetto si legge nome, livello `x / y`, descrizione e prezzo (`COSTO n · HAI m`), e resta aggiornata dopo l'acquisto.
- ForgIa e armeria salgono a **20 gradi** con traccia numerica `LIV. n / 20` al posto della fila di pallini.
- I perk del Paragon mostrano `PRENDI` invece del prezzo `-1`.

## W23 — Il pericolo si vede (v71)

- **Ogni pericolo ambientale e un oggetto disegnato**, non un cerchio: la frana fa cadere tre massi con ombra e polvere, la pioggia Fel mostra meteore con scia e fiamme verdi a terra, la scheggia di ghiaccio erompe in dieci spuntoni, la fessura d ombra apre una crepa con schegge sospese e zanne, le spore fanno crescere funghi che poi sbuffano.
- **Il lampo non acceca piu**: non e piu un velo su tutto lo schermo ma una cornice a gradini sui bordi, con un velo minimo al centro. Il campo resta leggibile sotto gli effetti.
- **I colpi non sbiancano i nemici**: il flash e una tinta al 42% sopra la posa normale, non la sagoma bianca che la sostituiva.
- **Nova ed esplosioni**: l anello ora e un onda a piu strati con denti perimetrali e nucleo luminoso; la Consacrazione brucia sul bordo con fiammelle e braci che salgono.
- **Nemici dentro l arena**: spinti dai colpi non escono piu dai muri, e l ondata speciale non genera piu orchi fuori dalla mappa.

## AF10 — I due vendor del Crocevia (v72)

- **Garrosh**: armatura rossa e nera con tabardo, cintura nera e borchie, Gorehowl **in mezzo al corpo** con due crescenti larghe e filo luminoso, piedi separati dal basamento. Prima la ascia stava di lato e la piastra leggeva marrone.
- **Re dei Lich**: Frostmourne con filo chiaro e rune che brillano lungo la lama, piastra piu staccata dalla spalla. La posa resta quella iconica.
- `tools/forge/npc_anim.py` ora scrive anche lo sprite fermo accanto alla striscia di respiro, cosi i due file non si disallineano piu.

## AF11 — I dieci campioni (v73)

Ognuno ha ora una sagoma che si riconosce a colpo d occhio a 64 px, non piu lo stesso corpo con l armatura cambiata:

- **Tyrande**: arco di Elune pesante con freccia lunare incoccata, faretra con penne bianche sopra la spalla.
- **Jaina**: mantello arcano largo (sagoma larga, unica fra i maghi) e tre schegge di ghiaccio che le girano attorno.
- **Anduin**: aureola sopra la testa e libram aperto con luce santa in mano.
- **Uther**: martello con asta scura e borchie dorate, libram spostato in basso sull anca: non si fondono piu in un blocco unico.
- **Maiev**: Umbra Crescent piu spessa con filo chiaro, cosi l anello non sembra un cerchio.
- `tools/forge/champ_flush.py` rigenera tutti e dieci gli sprite in un colpo, poi `champ_anim.py` ricostruisce le strisce di respiro.

## W19 — Assedio e Sfida del Giorno (v74)

- **ASSEDIO**: cinque campioni di fila, il primo dopo cinque secondi, il successivo 3.2 s dopo che hai abbattuto il precedente. HUD `ASSEDIO n/5`, annuncio `CAMPIONE ABBATTUTO · n RIMASTI`, vittoria quando la coda e vuota.
- **SFIDA DEL GIORNO**: ordine dei campioni deciso dalla data UTC (uguale per tutti), punteggio del giorno salvato per data, carta nel portale che mostra il tempo di oggi.
- Il portale ora offre quattro carte (Storia, Endless, Assedio, Sfida) e la barra di lettura le spiega.

## W18 — Ogni mondo ha la sua aria (v74)

- Oltre a tempo, tonalita e timbro, ogni tema ha una **tessitura** sua: tamburi di guerra e corno (accampamento), crepitio Fel con drone (faglia), campane di ghiaccio (piattaforma), canto a tre voci (tempio), bolle e gorgoglii (palude). Volume del tamburo calibrato per mondo.

## W21 — La carovana (v74)

- Nuovo evento di mondo: tre carri coperti con ruote a raggi che girano davvero, buoi al traino, cassa e bottino. Attraversano l arena, rimbalzano sui muri e si **saccheggiano toccandoli**: frammenti, gemme, polvere e anello di luce. Quando sono aperti restano come relitti con le assi rotte.
- La freccia a bordo schermo punta al carro piu vicino ancora carico.

## W20 — Rispetto per chi gioca (v75)

- Il gioco legge `prefers-reduced-motion`: se il sistema chiede meno movimento, al primo avvio effetti dimezzati e scossa spenta, senza toccare le scelte gia salvate.
- Anche il lampo si calma (`k *= 0.6`) e la pioggia della tempesta scende da 26 a 12 gocce: meno lavoro per il telefono proprio quando costa.
- Scossa ed effetti restano due interruttori nel menu di pausa.

## W22 — Bilanciamento con i numeri (v76)

- Nuovo `tools/bench.js`: quattro stili (corridore, tank, area, vetro) x tre modi, semi fissi, tabella ripetibile. Documentato in `docs/BALANCE.md`.
- **Curva XP** piu ripida: `14 + 3.6L + 0.34L²`. A 120 s si arriva al livello 19 invece di 23, e il tetto e lontano.
- **XP per mondo** `+32%` per mondo: il livello massimo arriva giocando in profondita, non nella prima mappa.
- **Assedio** respira: la folla di contorno cresce piu lenta e il picco nemici scende da 260 (tetto) a ~150, cosi il campione resta il fight.
- **Test deterministici**: `bootGame({ seed })` semina `Math.random`, quindi tutta la suite (32 file) e il banco danno gli stessi numeri a ogni giro.
- Pannello `?debug` piu utile: fps, nemici, particelle, anelli, gemme, e `stateDump()` per copiare lo stato in un bug report.

## W23 — Record, audio e colori (v77)

- **Record nel codex**: miglior tempo della sfida del giorno con la data, giorni di fila giocati, miglior assedio e assedi vinti. Si salvano nel profilo, non nella sessione.
- **Audio**: limiter sul bus principale (compressore, se il browser lo offre), **ducking** della musica su level-up (0.5) e su campione abbattuto (0.62) che si rialza da solo.
- **Tema boss per campione**: ogni campione sposta la tonalita e cambia tamburo e campana (Jaina fredda, Thrall tribale, Uther corale, Aman'Thul grave).
- **Colori per daltonici**: interruttore nel menu di pausa che sposta elite e indicatori dal giallo al blu, con preferenza salvata.

## W24 — Sesto mondo e trii per mondo (v78)

- **ANTORUS**: nuovo mondo oltre il Dark Portal (arena SALA DEL PANTHEON, fuoco Fel che brucia chi lo attraversa, tema musicale suo piu veloce e grave). La Storia resta di cinque mondi, l Endless ruota su tutti e sei.
- **Ogni mondo ha la sua faccia**: i pool non sono piu quasi identici. Durotar porta fanti e orchi, Fel Outland cacciatrici ed elementali, Corona di Ghiaccio maghi, treant e gelo, Tempio Nero cavalieri, paladini e sacerdoti, Zangarmarsh druidi e huntress, Antorus paladini, treant ed elementali.

## W25 — Nemici esclusivi dei mondi profondi (v79)

- **Imp Felo** (Antorus): demone piccolo e veloce, ali di pipistrello, corna, nucleo Fel che pulsa, attacco a distanza. Sostituisce il treant nel trio di Antorus.
- **Geist di Ghiaccio** (Corona di Ghiaccio): soldato morto e allampanato, tabardo strappato, costole a vista, un occhio di ghiaccio acceso, carica il giocatore. Entra nel trio della Corona al posto dell elementale.
- **Bestia della Palude** (Zangarmarsh): bruto curvo con schiena muschiata e funghi luminosi, pugni enormi, tank lento. Entra nel trio di Zangarmarsh al posto del sacerdote.
- Tutti e tre forgiati con lo stesso kit degli altri: 64 px, contorno a un pixel, rim light a sinistra, palette ridotta. Hanno anche `_walk.png` e `_atk.png` a quattro frame, quindi camminano e colpiscono come il resto del roster.
- Ogni nemico ha il suo disegno di riserva a bassa risoluzione, ricavato dal proprio sprite forgiato (`tools/forge/fallback_rows.py`) invece di riciclare quello di un altro, cosi non appare mai un buco prima che la foto arrivi.

## W26 — Il meteo dei mondi (v80)

- **Ogni mondo ha la sua aria**, disegnata a pixel e non a cerchi: sabbia che scorre di lato a Durotar, braci Fel che salgono a Fel Outland, neve a fiocchi e croci a Corona di Ghiaccio, moti di vuoto nel Tempio Nero, spore con alone a Zangarmarsh, cenere con qualche brace ad Antorus.
- **Due strati di profondita**: uno dietro gli eroi e uno davanti, piu grande e piu acceso, cosi il meteo passa davanti al combattimento invece di restare un fondale piatto.
- **Vento**: la corrente cambia nel tempo (due sinusoidi) e le raffiche cambiano la cadenza della caduta, cosi la scena non e mai un loop perfetto.
- **Costo**: 130-210 rettangoli per fotogramma, nessuna allocazione per frame; con EFFETTI RIDOTTI la quantita scende al 38 per cento.
- Ogni mondo dichiara la sua aria nei dati di tappa (`amb`), quindi aggiungere un mondo nuovo vuol dire una riga.

## W27 — Reliquie: venti regole, non venti percentuali (v81)

- **Venti reliquie**, ognuna con la sua icona forgiata a 64 px e cornice viola (`tools/forge/relics.py`): Occhio di Sargeras, Vena del Pozzo, Scheggia di Ghiaccio, Moneta del Traditore, Specchio di VanCleef, Piuma di Grifone, Calice di Veleno, Teschio di Ghiaccio, Campana di Roccavento, Cuore di Fuoco, Zoccolo di Kodo, Lama del Patto, Polvere di Stella, Braciere Antico, Ago di Maiev, Seme di Teldrassil, Catene di Arthas, Zanna di Loatheb, Corona di Ferro, Fiala del Pozzo.
- **Si trovano nel mondo, non in un menu**: una per Rovina, e una addosso alle elite con una probabilita su tre. Si raccolgono camminandoci sopra, con cornice, scintille, alone a terra e nome scritto sopra.
- **Otto per partita**, e mai due volte la stessa: la reliquia in piu diventa esperienza invece di un doppione inutile.
- **Effetti che si vedono**: esplosioni sui critici, veleno che continua a rodere, vortici che tirano i nemici, gelo sui cadaveri, scia di braci mentre corri, colpi respinti, scudi di catene, un forziere ogni trenta secondi.
- **HUD**: riga di icone dedicate sopra la barra delle abilita, con la stessa cornice del codex.
- **Codex**: sezione RELIQUIE con il conteggio delle trovate, nome e regola per quelle scoperte, sagoma nera per le altre. Le scoperte restano nel profilo.

## W28 — Primo minuto, arene buie, fine partita (v82)

- **Intro in tre passi** al posto della scritta singola: muoviti, raccogli tre gemme, scegli il tuo primo talento. Ogni passo si chiude da solo quando il giocatore fa la cosa giusta, ha tre pallini di stato, si salta con un tocco e sparisce dopo 26 secondi se non viene seguito. Il profilo ricorda di averla vista; nel menu di pausa c'e **RIGIOCA INTRO**.
- **LUCE: ALTA** nel menu di pausa: una lampada calda attorno a Illidan e un alone sotto ogni nemico, perche nelle arene scure (Tempio Nero, Corona) i modelli si perdevano nel pavimento. Preferenza salvata.
- **Schermata di fine partita completa**: tempo, uccisioni, livello, frammenti, **mondo raggiunto**, **chi ti ha ucciso** (nome del nemico), campioni abbattuti, le **reliquie** che portavi con le loro icone, e il sigillo **NUOVO RECORD** quando batti il tuo tempo.
- La modalita debug non fa partire l intro, cosi i test restano deterministici; `dbg.forceTutorial()` la riaccende.

## W29 — Patto del Traditore (v83)

- **Dodici patti combinabili** scelti al Portale del Fel prima di partire, ognuno col suo peso dichiarato (+16 per cento di ricompensa per punto): Furia, Folla, Fretta, Ferro, Buio, Digiuno, Sciame, Lente, Ossa, Mira, Sangue, Campione.
- **Moltiplicatore onesto**: la ricompensa finale e `base x (1 + 0,16 x peso)`, scritto in cima al tabellone e ripetuto nella schermata di fine corsa. Con tutti e dodici attivi si arriva a x3,56.
- **Effetti veri nel gioco**: danno nemico, numero di nemici per ondata, velocita, vita, gemme che svaniscono, cure dimezzate, elite in piu, ricariche piu lente, vita di partenza ridotta, tiratori piu rapidi, sanguinamento ogni 45 s, campioni piu grossi.
- **La sfida del giorno ignora i patti**, cosi resta uguale per tutti; Storia, Endless e Assedio li accettano.
- Tabellone nel Portale con icone, regola e stato per ogni patto, e preferenze salvate nel profilo.

## W30 — Settimo mondo: Teldrassil e il Signore dell'Incubo (v84)

- **Xavius**, il primo satiro, forgiato a 192 px con la stessa pipeline degli altri campioni (`tools/forge/xavius.py`): zampe caprine digitigrade con zoccoli fessi, manto di pelliccia, teschio cornuto, fuoco Fel nelle orbite, due lame maledette tenute basse. Foglio di respiro `xavius_anim.png` (768x192) generato con `tools/forge/champ_anim.py`.
- **Ritratto nel codex** disegnato a mano a 24x32 (`BOSS_ART.xavius`), non un rimpicciolimento del PNG: corna ossee a due archi, occhi Fel, gonnellino scarlatto, zoccoli neri.
- **Teldrassil** come settimo mondo: pavimento di muschio, trio druido/sentinella/treant, tema musicale `w6` (lire, 88 bpm, senza batteria) e tema del campione dedicato.
- **RADURA DEL POZZO**, la sua arena: una pozza di luna che cura chi ci resta dentro (2 PV al secondo) e accorcia le ricariche dell'11 per cento, con croce di luce, sette scintille orbitanti e una luna crescente che galleggia sopra il cerchio.
- **Petalo di notte** come aria del mondo: petali lilla che scendono ondeggiando, due strati, stessa fisica del vento degli altri mondi.
- **Campagna**: la storia arriva a Teldrassil dopo Antorus, e il Portale si apre solo quando Xavius cade. La sfida del giorno ed Endless ruotano su sette mondi.

## W31 — I campioni attaccano davvero (v85)

- **Dodici strisce d'attacco a quattro fotogrammi** (`tools/forge/champ_atk.py`), una per campione, costruite dallo sprite approvato: piega, carica indietro, affondo in avanti, ritorno. Ogni fotogramma e uno spostamento di pixel interi, quindi la griglia non viene mai ricampionata e il contorno resta netto.
- **Inchino a shear, non a bande**: spostare la testa di lato avrebbe aperto una cucitura sul collo, quindi e l intera silhouette a piegarsi riga per riga con i piedi piantati a terra. Il fotogramma di affondo sposta la testa di 19 px su 192, il 10 per cento dell altezza: si legge anche a 88 px di gioco.
- **Aura a cornici, non sfocatura**: tre anelli di dilatazione sulla sagoma nel colore del campione (viola per Maiev, oro per Uther, verde Fel per Xavius...). Una sfocatura avrebbe bande visibili e cinquanta kilobyte di PNG in piu; le cornici costano poco e sembrano disegnate a mano.
- **Un solo innesco**: `fireBossAttack` alza il timer `e.atk`, il disegno sceglie la striscia d'attacco finche il timer e vivo e poi torna al respiro. I nemici comuni usavano gia lo stesso meccanismo da v48, quindi il codice e lo stesso ramo.
- **Peso**: 551 KB per dodici strisce, in precache. Aman, a 384 px per fotogramma, e l unico sopra i 120 KB.

## W32 — Ottavo mondo: Lordaeron e la Regina Banshee (v86)

- **Sylvanas Windrunner**, forgiata a 128 px (`tools/forge/sylvanas.py`): cappa e cappuccio lilla strappati, faccia di morta con due braci rosse al posto degli occhi, orecchie elfiche fuori dal cappuccio, faretra di frecce con punte rosse sulla spalla, arco ricurvo osseo tenuto basso. Striscia di respiro e striscia d'attacco generate come per gli altri.
- **Ritratto del codex a 24x32** disegnato a mano, con arco a mezzaluna e freccia incoccata.
- **LORD AERON** come ottavo mondo: pietra viola, trio geist/sacerdote/cavaliere, tema `w7` (78 bpm, modo frigio, senza batteria) e tema del campione dedicato.
- **CORTILE DEI LAMENTI**: la pozza di peste rode chiunque ci stia dentro — 2,4 PV al secondo a te, il 9 per cento della vita al secondo ai nemici. Bolli verdi, spore che salgono, cerchio scuro al centro: si capisce che e veleno prima di entrarci.
- **Miasma** come aria del mondo: banchi di nebbia verdastra che scorrono bassi, disegnati a strati larghi invece che a puntini.
- **Bug trovato e chiuso**: lo sprite di Xavius era disegnato in unita 128 su una tela da 192, quindi il corpo restava sospeso nei due terzi alti con una fascia vuota prima dell ombra. Ora e a 128 nativo come Sylvanas, e un nuovo test (`no champion floats above its shadow`, con un lettore PNG vero) impedisce che ricapiti.

## W33 — La Fucina smette di decidere per te (v87)

- **Tre pezzi a terra, scegli tu**: quando entri nel cerchio della Fucina non ricevi piu un potenziamento automatico all arma piu debole. Vengono posati tre pezzi su un anello attorno al centro, ognuno con la sua icona, il suo colore e il suo nome scritto sotto; camminarci sopra prende quello e lascia gli altri.
- **Cosa puo uscire**: potenziamenti delle abilita che hai, talenti passivi e, se la condizione e soddisfatta, un pezzo di **evoluzione**. La scelta e quindi tattica: la Fucina non e piu una tassa, e una decisione.
- **Non ferma il gioco**: nessuna schermata modale, nessuna pausa. I pezzi restano quattordici secondi, poi svaniscono con la scritta SVANITA, quindi non puoi accumularli per il boss.
- **Si legge**: cornice nel colore del pezzo, scintille che orbitano, disco di luce a terra, etichetta a due pixel. Quando lo prendi: anello di luce, scintille di fuoco, annuncio con il nome e la scritta FORGIATA o EVOLUZIONE.
- **Test nuovo `test_forge.js`**: tre pezzi distinti con nome, lontani dal centro, annuncio FUCINA; prenderne uno lo consuma e cambia davvero la build; gli altri due restano; se non li prendi svaniscono; nessun frame rotto.

## W34 — Nono mondo: Nagrand e Grommash (v88)

- **Grommash Hellscream** a 128 px (`tools/forge/grommash.py`): orco verde con topknot nero, zanne bianche fuori dalla bocca, occhi gialli con alone caldo, cicatrici sul petto nudo, cinghie di cuoio incrociate, spallaccio chiodato su una spalla sola e **Gorehowl** tenuta a terra nella destra, testa larga in alto e manico fino al pugno.
- Prima stesura arrabbiata e illeggibile: le zanne sparivano sotto la bocca (disegnate prima), il manico copriva il braccio destro e lo spallaccio era una macchia grigia. Correzioni: zanne ridisegnate **dopo** la bocca, ascia spostata di sei unita a destra, tre chiodi veri sullo spallaccio.
- **NAGRAND** come nono mondo: terra rossa, trio grunt/fuciliere/elementale, tema `w8` (104 bpm, frigio, con la cassa) e tema del campione dedicato. Seconda fase con turbine e onda d urto.
- **ALTURE DEL VENTO**: nuova meccanica d arena `gust`. Un vortice ruota al centro e **ti spinge davvero**: dentro il cerchio il vento ti trascina di lato senza che tu tocchi nulla, e piu sei vicino al centro piu spinge. Non fa danno: ti sposta, quindi va cavalcato.
- **Vento in aria**: nuova aria del mondo con scie orizzontali veloci, riusando la forma `streak` che gia serviva la polvere.
- **Ritratto del codex a 24x32** con ascia impugnata (manico che finisce nel pugno, non un bastone appoggiato).

## W35 — La seconda fase di tutti (v89)

- Le quattro campagne piu recenti avevano **due** mosse in seconda fase, le prime dieci una sola: dopo la meta della vita i vecchi campioni diventavano prevedibili. Ora ognuno ne ha due.
- Ogni seconda fase deve portare **almeno una mossa mai vista** in prima fase, non solo una versione piu grossa della stessa. Aggiunte: Maiev un ventaglio di pugnali che si apre (`shockwave`), Tyrande una freccia di Elune (`beam`), Malfurion radici che tremano (`quake`), Jaina una bufera che gira (`whirl`), Thrall una catena che rimbalza (`shockwave`), Varian un salto che spacca (`quake`), Uther una nova sacra (`shockwave`), Anduin una lama di luce (`beam`), Khadgar una pioggia arcana (`meteor`), Velen una trappola di Vuoto (`trap`).
- Xavius ripeteva il ventaglio anche in fase due: sostituito con un'onda di spine, cosi la sua seconda fase e davvero un'altra cosa.
- **Test nuovo in `test_boss`**: "turns angrier in phase two" (almeno due mosse) e "brings a move it never used before" (almeno una della seconda fase non compare nella prima).

## W36 — La Rovina diventa una scommessa (v90)

- Prima la Rovina era un regalo con gli interessi: tre casse identiche, tutte e tre apribili, tutte e tre esperienza gratis, piu una reliquia garantita. Non c'era nessuna scelta da fare: si passava sopra e si prendeva tutto.
- Ora la Rovina posa **tre casse chiuse e identiche** e se ne apre **una sola**. Dentro ci sono due regali diversi e **una trappola**, mescolati: shard, un potenziamento d arma, una reliquia a terra, oppure ventidue per cento della vita massima in meno piu due trappole nuove sul campo.
- Le casse non dicono niente: stesso legno, stessa luce a terra, stesso lucchetto. L unica informazione e il sottotitolo dell annuncio, TRE CASSE UNA E TRAPPOLA, quindi la decisione e davvero alla cieca.
- Appena ne apri una, le altre due si sbriciolano in fumo: niente ritorno, niente ripensamenti. Se non scegli entro venti secondi le perdi tutte.
- **Test nuovo `test_ruin.js`**: tre casse, una e la trappola, gli altri due regali sono diversi, aprire una chiude le altre, la trappola toglie vita davvero (12 tentativi su 12), le casse non si accumulano e non rompono il frame.

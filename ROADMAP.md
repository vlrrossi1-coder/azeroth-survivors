# AZEROTH SURVIVORS — ROADMAP R2: LA CAMPAGNA DEI PORTALI

Stato di partenza: v56 online, 23 suite verdi, 5 mondi, 10 campioni, Crocevia fisico,
progressione permanente (Paragon, 15 talenti, armeria, fucina). Il combattimento c'e.
Quello che manca e **la forma della partita**: oggi il loop e un cerchio, deve diventare un viaggio.

Principio guida: **un mondo non si attraversa per timer, si conquista**. Il campione apre la strada,
il giocatore la percorre a piedi dentro il Portale Oscuro e passa al mondo successivo. Cinque mondi,
cinque campioni, una strada sola: nessuna mappa ramificata da gestire.

---

## ATTO I — IL PORTALE (fondamenta del nuovo loop)

### W13 — Il Portale Oscuro come uscita fisica di mondo (FATTO, v57)
Il portale non e un menu: e un oggetto nello spazio che si accende quando il campione cade.

- **Asset**: la pixel art fornita dall'utente viene scontornata in pipeline (maschera per colore +
  componente connessa, poi pulizia manuale dei residui JPEG). Tre taglie: `dark_portal.png` 128 px
  per il mondo, `dark_portal_hero.png` 512 px per la transizione, `dark_portal_icon.png` 64 px per HUD
  e Crocevia. Vortice interno animato in codice (additivo verde/fel + 8 rune).
- **Macchina a stati**: `sealed` → `boss dead` → `igniting` (3 s: rune in sequenza, crepe del suolo che
  si illuminano, particelle che salgono, ronzio crescente) → `open` (vortice a regime, attira gemme) →
  `entered` (zoom sul vertice, flash verde, taglio netto) → `stage+1`.
- **Accesso**: si entra camminandoci dentro (nessun bottone), con raggio generoso e conferma visiva.
  Se il boss e vivo il portale e `sealed`: pietra spenta, catene, e un suggerimento contestuale.
- **Orientamento**: la freccia a schermo introdotta in v56 diventa il sistema universale di wayfinding
  (portale, eventi, santuari) con distanza in metri.
- **Mondo V → Portale Antico**: dopo l'ultimo campione si apre il portale dorato, attraversarlo chiude
  la run in vittoria.
- **Eventi di mondo estesi** (assorbono le idee dei vecchi nodi, senza mappa ramificata):
  `Fucina` (un'incudine mobile che porta un'abilita al tier successivo), `Elite` (branchi d'elite con
  reliquia garantita), `Rovina` (zona piena di trappole e loot alto), `Patto` (cursa la run per teschi).
  Sono eventi dentro il mondo, con lo stesso sistema di annuncio e indicatore gia in produzione.

### W14 — Arene disegnate a mano dentro i mondi (FATTO in v61 il sistema, restano i set piece)
Fine dello scorrimento infinito: ogni nodo e un'**arena delimitata** con camera che segue dentro i bordi,
spawn dalle soglie. Tre arene per mondo, 15 totali, ognuna con un'idea meccanica propria.

| Mondo | Arena | Idea |
| --- | --- | --- |
| Teldrassil | Radici sospese | ponti di radici che crollano a ondate |
| Teldrassil | Radura del Pozzo | il Pozzo di Luna cura i nemici che ci stanno dentro |
| Northrend | Piattaforma di ghiaccio | il ghiaccio si crepa: buchi che inghiottono |
| Northrend | Cattedrale di ghiaccio | colonne che fanno da riparo e da imbuto |
| Outland | Isole del Fel | vuoto in mezzo, ponti fel, caduta = danno |
| Outland | Cratere | lava che sale lentamente: timer spaziale |
| Roccavento | Mura esterne | barricate distruttibili, vicoli che imbutano |
| Roccavento | Cattedrale | campane da suonare: onda che stordisce |
| Ulduar | Sala dei Rune | placche che potenziano chi ci sta sopra |

- Props distruttibili (botti, casse), bracieri accendibili, campane, leve, ponti.
- Terreno interattivo: altura = bonus gittata, strettoie, pozze purificatrici.
- Set piece dinamici: **Assedio** (tenere una breccia 40 s con arcieri alleati), **Fuga** (un fronte di
  lava/void insegue fino al portale), **Duello** (1v1 in cerchio che si stringe), **Carovana**
  (scortare un carro-mercante).

---

## ATTO II — IL TEATRO (boss, mondi, atmosfera)

### W15 — Boss come evento che cambia la stanza
Ogni campione non e un nemico con piu vita: quando entra in fase 2 **modifica l'arena**.

- Jaina allaga e ghiaccia porzioni di suolo; Malfurion fa crescere radici che bloccano passaggi;
  Thrall solleva colonne di pietra che diventano copertura; Maiev spegne la luce (solo silhouette +
  telegrafi); Uther accende un cerchio consacrato che cura i suoi.
- Telegrafi con linguaggio visivo coerente, finestre di vulnerabilita, dialogo breve all'ingresso.
- Priorita: Maiev, Jaina, Thrall (i tre che insegnano meglio), poi gli altri.

### W16 — Il Crocevia che ricorda
Progressione **visibile**, non solo numeri.

- Ogni campione sconfitto la prima volta lascia una statua nel cerchio dei trofei, uno stendardo nuovo,
  una torcia in piu, il colore dell'acqua che cambia.
- I venditori commentano i progressi; il codicex passa da "silhouette" a ritratto, poi a ritratto con ferite.
- Il portale del Crocevia mostra i mondi conquistati come archi accesi.

### W17 — Identita di build e reliquie (FATTO: build in v59, reliquie in v81)
Build fissa: 6 abilita (fino al livello 12) + 4 talenti, livello massimo 60, Ascensione solo al tetto.
- Le **evoluzioni** non si comprano col level-up: si sbloccano nei nodi `Fucina`, cosi la run ha una
  direzione scelta e non un dado.
- 20 reliquie con effetti strani, non percentuali: "Occhio di Sargeras" (i critici esplodono),
  "Vena del Pozzo" (le gemme curano), "Scheggia di Ghiaccio" (chi ti colpisce rallenta).
- 8 archetipi riconoscibili: Fel critico, Frost controllo, Fire area, Arcane proiettili, Shadow sustain,
  Holy supporto, Nature veleno, Physical velocita.

### W18 — Audio e atmosfera per mondo
- Una traccia ambient per mondo + strato di combattimento che sale con la densita di nemici.
- Stinger per boss e per fase, SFX portale (carica, apertura, attraversamento), suoni di acquisto,
  vittoria, sconfitta. Controlli separati musica/effetti/voce.

---

## ATTO III — IL LUNGO PERIODO

### W19 — Modalita
- **Boss Rush** dal Crocevia: catena di campioni, niente orde, un errore e finita.
- **Daily Run**: seed deterministico, stringa condivisibile, classifica locale.
- **Patto del Traditore** (FATTO in v83): 12 modificatori combinabili, moltiplicatore ricompense
  dichiarato prima di partire.

### W20 — Mobile, performance, accessibilita (FATTO: v76 text/shake/flash, v80 meteo, v82 poca luce)
- Object pooling, partizionamento spaziale, budget particelle adattivo, tetto entita per fascia di device.
- Test a 300+ nemici con misurazione reale di fps e frame time, non dichiarazioni.
- Touch: joystick, aree tap, safe area iOS, niente scroll; tastiera e gamepad.
- Accessibilita: outline nemici alternativo per daltonici, scala testo, riduzione shake e flash,
  modalita "poca luce" per arene buie.

### W36 — Rovina come scommessa (FATTO in v90: tre casse, una sola si apre, una e trappola)
- Non piu bottino gratis: due regali e una trappola mescolati, scegli alla cieca, le altre due si sbriciolano.

### W35 — Seconda fase per tutti (FATTO in v89: due mosse a testa, una sempre nuova)
- Le prime dieci campionesse/campioni passavano alla fase due con una sola mossa: ora ne hanno due e almeno una non si vedeva in fase uno.
- Test: ogni campione deve portare una mossa inedita nella seconda fase.

### W34 — Nono mondo Nagrand (FATTO in v88: Grommash, vortice di vento, scie d aria)
- Campagna a nove mondi costruiti, otto giocabili; Grommash con carica, tremito e seconda fase a turbine.
- Arena `gust`: il vortice spinge il giocatore senza input, quindi si attraversa cavalcando il vento.

### W33 — Fucina con scelta (FATTO in v87: tre pezzi a terra, prendi quello che vuoi)
- La Fucina non potenzia piu da sola l arma piu debole: posa tre pezzi (abilita, talento, evoluzione) e li scegli camminandoci sopra.
- Quattordici secondi per decidere, nessuna pausa: la scelta resta dentro il combattimento.

### W32 — Ottavo mondo Lordaeron (FATTO in v86: Sylvanas, pozza di peste, miasma)
- Campagna a otto mondi costruiti, sette giocabili; Sylvanas con arco, faretra e seconda fase in banshee.
- Arena con pozza di peste che rode te e i nemici; nebbia verdastra come aria del mondo.

### W31 — Attacchi dei campioni (FATTO in v85: dodici strisce a quattro fotogrammi)
- Ogni campione piega, carica, affonda e torna: la posa cambia quando lancia un attacco, non solo il respiro.
- Aura a cornici nel colore del campione, timer condiviso con gli attacchi dei nemici comuni.

### W30 — Settimo mondo Teldrassil (FATTO in v84: Xavius, Pozzo di Luna, petali)
- Campagna a sette mondi: Antorus non e piu l ultimo mondo, il Portale porta a Teldrassil contro Xavius.
- Arena con pozza di luna che cura e accorcia le ricariche; petali lilla come aria del mondo.

### W21 — Release candidate (FATTO in v82: intro in tre passi e riepilogo di fine run)
- Tutorial non invasivo (3 stanze), onboarding del portale, schermate di fine run con record.
- Salvataggi versionati e migrabili, export/import, recupero da corruzione.
- Changelog, crediti, licenze asset, report test reali.

---

## Ordine di esecuzione

1. ~~**W13** portale fisico (asset + macchina a stati + transizione)~~ — fatto in v57.
2. **W13b** eventi Fucina, Elite, Rovina, Patto.
3. **W14a** prime 3 arene disegnate a mano (Teldrassil + Northrend).
4. **W15a** Maiev/Jaina/Thrall con arena che cambia.
5. **W16** Crocevia che ricorda (impatto emotivo alto, costo basso).
6. **W17** reliquie + evoluzioni da Fucina.
7. **W18** audio per mondo.
8. **W14b** arene restanti (Outland, Roccavento, Ulduar) + set piece.
9. **W19** modalita.
10. **W20–W21** rifinitura, misura, release candidate.

## Regole di ingaggio

- Ogni wave si chiude con test verdi, screenshot reali, commit e deploy su Pages.
- Nessuna feature dichiarata finita senza essere stata giocata e guardata.
- Il gioco resta giocabile e deployato a ogni checkpoint.

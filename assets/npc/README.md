# Ritratti degli NPC del Crocevia

`lichking.png` e `garrosh.png` sono gia' presenti, prodotti dalla forgia
(`python3 tools/forge/arthas.py`, `python3 tools/forge/garrosh.py`) a 128x128 nativi.
Il gioco li carica da solo: nel Crocevia (alti 124 px) e come ritratto nell'intestazione del banco.
Sostituendo i file con altre immagini, il gioco usa quelle senza toccare il codice.

Specifiche perche' il risultato sia buono:

- **PNG con sfondo trasparente** (nessun riquadro, nessun fondo bianco o nero).
- **Figura intera**, in piedi, vista di tre quarti o frontale, **piedi appoggiati sul bordo inferiore**.
- Formato consigliato **128x128** (o 512x512 se dipinto): il gioco scala in basso.
- Illuminazione coerente: luce da sinistra, ombre verso destra, come il resto del Crocevia.
- Un solo personaggio per file, centrato, senza testo, senza cornice, senza watermark.

Se il file manca o non si carica, resta la sprite disegnata a mano: nessun buco visivo.

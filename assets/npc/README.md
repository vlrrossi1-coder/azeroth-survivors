# Ritratti degli NPC del Crocevia

Se in questa cartella esiste `lichking.png` o `garrosh.png`, il gioco lo usa automaticamente
al posto della sprite in pixel art: nel Crocevia (alto 128 e 132 px) e come ritratto
nell'intestazione del banco.

Specifiche perche' il risultato sia buono:

- **PNG con sfondo trasparente** (nessun riquadro, nessun fondo bianco o nero).
- **Figura intera**, in piedi, vista di tre quarti o frontale, **piedi appoggiati sul bordo inferiore**.
- Altezza consigliata **512-1024 px**, proporzioni verticali (ritratto): il gioco scala in basso.
- Illuminazione coerente: luce da sinistra, ombre verso destra, come il resto del Crocevia.
- Un solo personaggio per file, centrato, senza testo, senza cornice, senza watermark.

Se il file manca o non si carica, resta la sprite disegnata a mano: nessun buco visivo.

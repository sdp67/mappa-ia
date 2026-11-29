# Mappa servizi IA – Mediamorfosi

Confronto interattivo dei servizi di Claude, ChatGPT e Gemini, pubblicato su https://ia.mediamorfosi.com.

- `index.html` – la pagina (grafica e logica)
- `dati.js` – tutti i contenuti della mappa: è l'unico file che cambia con gli aggiornamenti
- `AGGIORNAMENTO.md` – la procedura seguita dal controllo automatico ogni due giorni
- `CNAME` – dominio personalizzato per GitHub Pages

## Pubblicazione

1. Repository → Settings → Pages → Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
2. Custom domain: `ia.mediamorfosi.com`, poi spunta "Enforce HTTPS" quando diventa disponibile.
3. Nel DNS di mediamorfosi.com aggiungi un record `CNAME` con nome `ia` e valore `sdp67.github.io`.

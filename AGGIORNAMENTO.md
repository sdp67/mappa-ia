# Procedura di aggiornamento della Mappa servizi IA

Questa procedura viene eseguita ogni due giorni da un'attività pianificata di Claude.
Si modifica solo `dati.js`. `index.html` non va toccato salvo errori evidenti.

## 1. Cosa controllare

Cerca le novità pubblicate dopo la data `AGGIORNATO` in `dati.js` su queste fonti ufficiali:

- Claude: https://support.claude.com/en/articles/12138966 (note di rilascio) e il blog claude.com
- ChatGPT: https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- Gemini: https://gemini.google/gemini-drops/ e il blog blog.google (Gemini app)
- Disponibilità in Italia/UE: pagine di supporto ufficiali (es. https://support.google.com/gemini/answer/17094507 per Gemini Spark)

Gli articoli di stampa servono solo come indizio: ogni modifica deve essere confermata da una fonte ufficiale.

## 2. Cosa aggiornare in `dati.js`

- Celle esistenti (`R[...].c[0|1|2]`, nell'ordine Claude, ChatGPT, Gemini): cambia `st`, `t`, `s`, `d`, `n` quando una funzione cambia nome, arriva in Italia, esce dalla beta o viene ritirata.
  - `st: "ok"` solo se la funzione è usabile anche in Italia.
  - `st: "lim"` per solo USA, beta, piani Team/Enterprise o alti; spiega in `n`.
  - `st: "no"` se la funzione non esiste.
  - Se non è chiaro, usa `"lim"` con `n: "Da verificare"`.
- Nuove righe: aggiungile solo per una nuova categoria di servizio rilevante per le aziende, con tutte e tre le celle compilate e un `use` (consiglio) neutrale. Se serve, aggiungi anche una voce in `NEEDS`.
- Non eliminare righe senza una fonte ufficiale che confermi il ritiro.
- `NOVITA`: aggiungi in cima una voce per ogni cambiamento significativo (`d` = data del rilascio, `tool`, `t` = una frase). Tieni al massimo 12 voci.
- `AGGIORNATO`: impostalo alla data di oggi solo se hai cambiato qualcosa.

## 3. Stile dei testi

- Italiano semplice, frasi brevi, nessun gergo superfluo.
- L'IA va sempre presentata come supporto che aumenta produttività e qualità del lavoro, mai come sostituzione delle persone.
- Nessun giudizio di parte tra i fornitori: il campo `use` indica quale strumento si adatta meglio a quel bisogno e perché.

## 4. Verifica e pubblicazione

1. Controlla che il file sia valido:
   `node -e "global.window={};require('./dati.js');const m=window.MAPPA;if(!m.R.every(r=>r.c.length===3))throw 1;console.log(m.R.length,m.AGGIORNATO)"`
2. Se ci sono modifiche: commit su `main` con messaggio `Aggiornamento mappa AAAA-MM-GG` e push. GitHub Pages pubblica da solo.
3. Se non è cambiato nulla: nessun commit.
4. Invia a Stefano un breve riepilogo in italiano: cosa è cambiato e con quale fonte, oppure "nessuna novità".

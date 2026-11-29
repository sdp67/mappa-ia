/* Mappa servizi IA - dati
   Questo è l'unico file da aggiornare: index.html legge tutto da qui.
   st: "ok" disponibile anche in Italia | "lim" limitato (solo USA, beta, piani alti) | "no" non presente
   Ogni riga: id, cat, l (bisogno), h (sottotitolo), use (consiglio), c = [Claude, ChatGPT, Gemini] */
window.MAPPA=(function(){
const AGGIORNATO="2026-11-29";
const NOVITA=[
{d:"2026-11-17",tool:"Gemini",t:"I Gem sono migrati automaticamente a skill"},
{d:"2026-11-12",tool:"Claude",t:"Claude Meetings in beta sui piani Team ed Enterprise"},
{d:"2026-11-04",tool:"ChatGPT",t:"ChatGPT Images 2.6 con immagini di riferimento salvate"},
{d:"2026-10-21",tool:"Claude",t:"Claude Duet in research preview, solo USA"}
];
const TOOLS=["Claude","ChatGPT","Gemini"];
const CATS=[["all","Tutte"],["base","Basi"],["lav","Produrre documenti"],["crea","Creatività"],["agt","Agenti e automazioni"],["int","Integrazioni"],["pers","Personale"]];
// st: ok | lim | no ; t: nome ; s: sintesi ; d: dettaglio ; n: nota disponibilità
const R=[
{id:"modelli",cat:"base",l:"Modelli di punta",h:"Quale cervello c'è sotto",use:"Per testi lunghi e ragionamento su processi Claude Opus; per risposte rapide i modelli leggeri di ciascuno.",c:[
{st:"ok",t:"Opus 5.5, Sonnet 5.5, Haiku 5.5",s:"Opus per lavori complessi, Haiku per velocità",d:"Famiglia 5.5 uscita tra settembre e ottobre 2026. Sopra Opus c'è il livello Mythos (Fable 5.2)."},
{st:"ok",t:"GPT-6 e GPT-6.1 Terra",s:"GPT-6 con interfaccia intelligente",d:"GPT-6 è arrivato a ottobre con Intelligent UI, cioè risposte che si impaginano da sole; Terra è la variante 6.1 di fine ottobre."},
{st:"ok",t:"Gemini 4 e Gemini 3.6 Flash",s:"Nuova famiglia 4 da novembre",d:"Google ha rilasciato a novembre 2026 i modelli della famiglia Gemini 4; i Flash restano i modelli veloci e economici."}]},
{id:"modo",cat:"base",l:"Chat e lavoro in un'unica finestra",h:"Domanda veloce o compito lungo",use:"Se vuoi solo chiedere senza scegliere la modalità, Claude è il più semplice; ChatGPT ti fa scegliere tra Chat, Work e Codex.",c:[
{st:"ok",t:"Claude unico (ex Cowork)",s:"Decide da solo se rispondere o lavorare in background",d:"Da settembre 2026 chat e Cowork sono un solo prodotto: lo stesso thread passa da una risposta a un lavoro in più passi, con connettori e skill, anche a portatile chiuso."},
{st:"ok",t:"Chat, Work e Codex",s:"Tre modalità da scegliere",d:"Work, lanciato a luglio 2026, è l'agente per compiti in più passi che restituisce file finiti; Codex è per lo sviluppo software."},
{st:"lim",t:"Gemini Agent",s:"Compiti in più passi",d:"L'agente di Gemini gestisce calendari, prenotazioni e altre attività; è partito dagli abbonati Ultra e l'esecuzione dei task si sta allargando per paese.",n:"Varia per piano e paese"}]},
{id:"proattivo",cat:"agt",l:"Agente personale proattivo",h:"Ti scrive lui quando serve",use:"Nessuno dei tre è oggi pienamente usabile dall'Italia: conviene usare le attività pianificate.",c:[
{st:"lim",t:"Claude Duet",s:"Controlla le app collegate e ti avvisa",d:"App separata in research preview dal 21 ottobre 2026: controlla email e calendario ogni poche ore, prepara il lavoro e ti chiede le decisioni.",n:"Solo USA, Pro e Max, su invito"},
{st:"lim",t:"Dots",s:"Agenti che lavorano e ti mandano messaggi",d:"I dots lavorano in background, ti scrivono per avanzamenti e domande, si possono anche contattare via SMS.",n:"Beta Pro negli USA"},
{st:"lim",t:"Gemini Spark",s:"Agente 24/7 con task, programmi e skill",d:"Lavora anche con telefono e portatile spenti, può navigare con Chrome e agire sulle app Google.",n:"Non disponibile nello Spazio economico europeo"}]},
{id:"ricerca",cat:"base",l:"Ricerca approfondita",h:"Report con fonti citate",use:"Tutti e tre validi; Gemini è forte sul web Google, Claude unisce web e tue app collegate nello stesso report.",c:[
{st:"ok",t:"Research e ricerca web",s:"Report con fonti, anche da app collegate",d:"Cerca sul web e nei connettori (Drive, email, ecc.) e produce un report citato, eventualmente come Doc."},
{st:"ok",t:"Deep Research",s:"Report lunghi con fonti",d:"Disponibile in Chat; in Work usa i limiti di Work."},
{st:"ok",t:"Deep Research",s:"Ricerca su più fonti con link",d:"Integrata nell'app; i modelli più potenti per la ricerca sono nei piani AI Pro e Ultra."}]},
{id:"doc",cat:"lav",l:"Documenti",h:"Report, proposte, verbali",use:"Per documenti da condividere e commentare Claude Docs; se lavori in Google Docs, Gemini Canvas.",c:[
{st:"ok",t:"Claude Docs",s:"Doc modificabili, export Word e PDF",d:"Nato a settembre 2026: documenti che modifichi con Claude e da solo, con commenti e condivisione."},
{st:"ok",t:"Space e Pages",s:"File e pagine da scrivere insieme",d:"Space raccoglie file e Pages; si invitano collaboratori a vedere, commentare o modificare."},
{st:"ok",t:"Canvas",s:"Bozza e revisione, invio a Google Docs",d:"Area di lavoro accanto alla chat per scrivere e rivedere, con esportazione verso Google Docs."}]},
{id:"slide",cat:"lav",l:"Presentazioni",h:"Deck per clienti e riunioni",use:"Claude Slides scarica in PowerPoint; ChatGPT ha slide collaborative dal 16 ottobre.",c:[
{st:"ok",t:"Claude Slides",s:"Crea, modifica, presenta; export PPTX e PDF",d:"Slide nell'editor dedicato, scaricabili come PowerPoint o PDF."},
{st:"ok",t:"Slide in ChatGPT",s:"Creazione e collaborazione",d:"Dal 16 ottobre 2026 si creano slide e si collabora su di esse; anche Work produce deck finiti."},
{st:"ok",t:"Canvas",s:"Bozze di presentazione verso Google Slides",d:"Canvas genera bozze di slide da portare in Google Slides; la rifinitura avviene in Slides."}]},
{id:"dati",cat:"lav",l:"Fogli di calcolo e dati",h:"Tabelle, analisi, dashboard",use:"Per analisi sui dati che ti fanno vedere i numeri, Claude Sheets o Dashboard; Gemini se i dati sono già in Google Sheets.",c:[
{st:"ok",t:"Sheets e Dashboard",s:"Fogli con formule, export xlsx; cruscotti",d:"Fogli condivisi con formule e pagine di dati con grafici; per modelli pesanti genera file Excel."},
{st:"ok",t:"Data plugin e Work",s:"Analisi dati in Work e Codex",d:"Dal 10 settembre 2026 il plugin Data è nelle modalità Chat e Work sul web."},
{st:"ok",t:"Gemini in Sheets",s:"Analisi dentro Google Sheets",d:"Con Workspace lavora direttamente nei fogli Google; Canvas crea anche visualizzazioni interattive."}]},
{id:"web",cat:"crea",l:"Siti, app e mockup",h:"Landing page, prototipi, strumenti",use:"Per prototipi da far vedere a un cliente Claude Design o ChatGPT Sites; Gemini Canvas per prove veloci.",c:[
{st:"ok",t:"Claude Design e artifact",s:"Mockup su canvas, pagine con link",d:"Design lavora dentro la conversazione; gli artifact sono pagine pubblicate con un proprio link, private finché non le condividi."},
{st:"ok",t:"Sites (beta)",s:"Siti e web app condivisibili via URL",d:"Trasforma un'idea in sito o web app, testabile dentro ChatGPT e condivisibile con il team o pubblicamente."},
{st:"ok",t:"Canvas e interfacce generative",s:"Vibe coding e risposte visuali",d:"Canvas costruisce piccole app; le interfacce generative impaginano la risposta in modo visuale."}]},
{id:"img",cat:"crea",l:"Immagini",h:"Generare e modificare foto",use:"Per immagini usa ChatGPT o Gemini: Claude non le genera.",c:[
{st:"no",t:"Non genera immagini",s:"Solo grafiche disegnate in codice (SVG, HTML)",d:"Claude analizza immagini e crea grafici, diagrammi e illustrazioni vettoriali, ma non foto generative."},
{st:"ok",t:"ChatGPT Images 2.6",s:"Immagini rapide, riferimenti salvati",d:"Da novembre 2026 si salvano foto di riferimento da richiamare con @nome nelle chat successive."},
{st:"ok",t:"Nano Banana",s:"Generazione e modifica nell'app",d:"Il modello d'immagine di Google, aggiornato a ottobre 2026, integrato nell'app e in Gemini Live."}]},
{id:"video",cat:"crea",l:"Video e musica",h:"Clip, spot, colonne sonore",use:"Per video e musica generati la scelta è Gemini.",c:[
{st:"no",t:"Non genera video",s:"Solo animazioni costruite in codice",d:"Può scrivere animazioni e storyboard, non video generativi o musica."},
{st:"lim",t:"Non è il punto forte",s:"Il video non è tra le funzioni principali dell'app",d:"La generazione video OpenAI passa da prodotti dedicati; verifica cosa è incluso nel tuo piano.",n:"Da verificare"},
{st:"ok",t:"Gemini Omni, Veo, Lyria 3",s:"Video da qualsiasi input, musica",d:"Omni (da maggio 2026) unisce Gemini e i modelli generativi; Lyria crea brani. Video con limiti maggiori nei piani Pro e Ultra."}]},
{id:"voce",cat:"base",l:"Voce e fotocamera",h:"Parlare e mostrare",use:"Per mostrare un oggetto o lo schermo mentre parli, Gemini Live o la voce con video di ChatGPT.",c:[
{st:"ok",t:"Modalità vocale",s:"Conversazione a voce, anche in auto",d:"Disponibile su app mobile e desktop, anche con CarPlay."},
{st:"ok",t:"Voice e Voice with Video",s:"Voce GPT-Live, video dalla fotocamera",d:"A ottobre 2026 sono arrivate nuove voci e il modello GPT-Live-1.1."},
{st:"ok",t:"Gemini Live",s:"Condivide fotocamera e schermo",d:"Parli mentre mostri ciò che vedi; più veloce e con memoria più lunga dalla versione 3.1."}]},
{id:"mem",cat:"pers",l:"Memoria e progetti",h:"Non ripetere il contesto",use:"Tutti e tre ricordano; Gemini importa anche la memoria da altri assistenti.",c:[
{st:"ok",t:"Memoria, chat passate, Projects",s:"Ricorda e cerca nelle conversazioni",d:"Memoria unica tra chat e lavoro agentico; i Projects possono avere memoria separata."},
{st:"ok",t:"Memoria e Projects",s:"Projects anche condivisi",d:"I progetti condivisi usano una memoria solo di progetto."},
{st:"ok",t:"Personal Intelligence e spazi",s:"Contesto dalle app Google, import memoria",d:"Si può importare memoria e cronologia da altre IA; gli spazi raccolgono chat e file di un progetto.",n:"Alcune funzioni variano per paese"}]},
{id:"conn",cat:"int",l:"Connettori alle tue app",h:"Email, Drive, CRM, gestionali",use:"Per collegare strumenti aziendali eterogenei Claude (MCP) o ChatGPT; per l'ecosistema Google, Gemini.",c:[
{st:"ok",t:"Connettori e plugin",s:"Migliaia nel Marketplace, standard MCP",d:"Collega Drive, Gmail, Notion, CRM e server MCP propri; utile anche per sistemi interni."},
{st:"ok",t:"Plugin",s:"Oltre 4.000 app, Drive in Library",d:"Include Google Drive navigabile da Library, iCloud Mail e Calendar, Slack e Teams."},
{st:"ok",t:"App collegate",s:"Gmail, Drive, Calendar, Maps",d:"Integrazione profonda con l'ecosistema Google e alcune app di terze parti."}]},
{id:"skill",cat:"agt",l:"Istruzioni riusabili",h:"Procedure salvate una volta",use:"Per codificare un processo aziendale da ripetere, gli skill di Claude o di Gemini.",c:[
{st:"ok",t:"Skill e plugin",s:"Procedure e formati salvati",d:"Uno skill è un pacchetto di istruzioni che Claude carica quando serve; i plugin raggruppano skill e comandi."},
{st:"ok",t:"GPT e plugin",s:"Assistenti personalizzati",d:"GPT personalizzati e plugin restano il modo per riutilizzare istruzioni e strumenti."},
{st:"ok",t:"Skill (ex Gem)",s:"I Gem sono diventati skill",d:"Dal 17 novembre 2026 i Gem sono migrati automaticamente a skill."}]},
{id:"plan",cat:"agt",l:"Attività pianificate",h:"Compiti ricorrenti",use:"Per un riepilogo del lunedì o un controllo periodico, tutti e tre; in Italia è la vera alternativa agli agenti proattivi.",c:[
{st:"ok",t:"Attività pianificate",s:"Esecuzioni ricorrenti in background",d:"Ogni esecuzione parte da sola all'orario scelto e lascia il risultato nella conversazione."},
{st:"ok",t:"Scheduled in Work",s:"Compiti programmati dall'agente",d:"Work pianifica i propri task e può portare avanti un progetto per ore."},
{st:"ok",t:"Azioni pianificate",s:"Promemoria e azioni nelle chat",d:"Le pianificazioni avanzate di Spark sono un'altra cosa e non sono disponibili in UE."}]},
{id:"browser",cat:"agt",l:"Navigare e usare il computer",h:"Compilare, cliccare, prenotare",use:"Per agire su siti senza API, Claude in Chrome o ChatGPT Work.",c:[
{st:"ok",t:"Claude in Chrome e uso del computer",s:"Agisce nel browser e nelle app desktop",d:"Opera nel tuo Chrome, nel browser integrato dell'app desktop o in un browser cloud; chiede conferma per le azioni delicate."},
{st:"ok",t:"Computer use in Work",s:"Uso del computer guidato dall'agente",d:"Work e Codex usano il computer; un computer collegato può eseguire passaggi con file e strumenti locali."},
{st:"lim",t:"Gemini in Chrome",s:"Navigazione automatica",d:"Auto browse per acquisti, viaggi e prenotazioni, con conferma prima di agire.",n:"Disponibilità variabile per paese"}]},
{id:"code",cat:"lav",l:"Programmazione",h:"Codice, script, repository",use:"Per sviluppo serio Claude Code o Codex; Gemini per prototipi in Canvas.",c:[
{st:"ok",t:"Claude Code",s:"Agente di sviluppo da terminale, web e desktop",d:"Lavora su repository reali, esegue test, apre pull request."},
{st:"ok",t:"Codex",s:"Modalità dedicata allo sviluppo",d:"Revisione di pull request, più repository per progetto, ambienti cloud riutilizzabili."},
{st:"ok",t:"Canvas e AI Studio",s:"Prototipi e strumenti per sviluppatori",d:"Canvas per app veloci; gli sviluppatori usano AI Studio e le API."}]},
{id:"office",cat:"int",l:"Dentro la suite d'ufficio",h:"Word, Excel, Gmail, Docs",use:"Se l'azienda è su Microsoft, Claude per M365; se è su Google, Gemini è già dentro le app.",c:[
{st:"ok",t:"Claude per M365 e Google Workspace",s:"Dentro Excel, PowerPoint, Word, Outlook",d:"Estensioni che portano Claude direttamente nelle app Office e Google."},
{st:"ok",t:"Slack, Teams, Drive",s:"Integrazioni con gli strumenti di lavoro",d:"ChatGPT si usa da Slack e Teams; Drive si sfoglia dalla Library."},
{st:"ok",t:"Nativo in Workspace",s:"In Gmail, Docs, Sheets, Drive, Meet",d:"Con i piani Workspace che lo includono, Gemini è già nelle app Google."}]},
{id:"meet",cat:"int",l:"Riunioni e audio",h:"Trascrizioni e verbali",use:"Su Google Meet, Gemini prende appunti; altrimenti carica l'audio in ChatGPT.",c:[
{st:"lim",t:"Claude Meetings",s:"Supporto alle riunioni",d:"In beta dal 12 novembre 2026.",n:"Solo piani Team ed Enterprise"},
{st:"ok",t:"Caricamento audio",s:"Trascrive e riassume registrazioni",d:"Da ottobre 2026 si caricano file audio per trascrizioni, riassunti e domande."},
{st:"ok",t:"Note in Google Meet",s:"Appunti automatici",d:"Con Workspace genera note e riepiloghi delle riunioni."}]},
{id:"studio",cat:"pers",l:"Studio",h:"Capire, ripassare, prepararsi",use:"Per l'università: Gemini Notebooks sulle dispense, ChatGPT Study Mode per ripassare.",c:[
{st:"ok",t:"Spiegazioni, quiz e schede",s:"Quiz e flashcard nella chat",d:"Crea quiz interattivi, schede di ripasso e spiegazioni visuali."},
{st:"ok",t:"Study Mode e quiz",s:"Apprendimento guidato",d:"Modalità che guida passo passo e quiz interattivi in conversazione."},
{st:"ok",t:"Notebooks",s:"Lavoro sulle tue fonti",d:"Arrivati ad aprile 2026: raccolgono le fonti e ragionano solo su quelle."}]},
{id:"fin",cat:"pers",l:"Finanza personale",h:"Spese e conti collegati",use:"Per ora non usabile dall'Italia su nessuno dei tre.",c:[
{st:"lim",t:"Personal Finance",s:"Conti collegati e spese",d:"Annunciato a novembre 2026.",n:"Solo USA"},
{st:"lim",t:"Finances",s:"Conti collegati, risparmi, investimenti",d:"Esteso anche ai piani Free e Go a ottobre 2026.",n:"Verificare per l'Italia"},
{st:"no",t:"Non presente",s:"Nessuna funzione dedicata",d:"Nessun servizio di finanza personale dedicato nell'app."}]}
];
const NEEDS=[["Scrivere un report o una proposta","doc"],["Preparare una presentazione","slide"],["Analizzare numeri o un Excel","dati"],["Fare un prototipo o una landing page","web"],["Creare un'immagine","img"],["Creare un video o musica","video"],["Cercare a fondo un tema","ricerca"],["Automatizzare un compito ricorrente","plan"],["Codificare una procedura aziendale","skill"],["Collegare email, Drive o CRM","conn"],["Agire su un sito al posto mio","browser"],["Scrivere codice","code"],["Riassumere una riunione","meet"],["Studiare per un esame","studio"]];
return {AGGIORNATO,NOVITA,TOOLS,CATS,R,NEEDS};
})();

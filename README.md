# Sunnee – Modellazione TypeScript per Beachwear Riciclato

Questo progetto dimostra come modellare, in TypeScript puro, l'ecosistema di un brand di beachwear sostenibile. È stato sviluppato per Sunnee, marchio immaginario che trasforma reti da pesca e plastica marina in costumi tecnici.

## Obiettivo
- Definire interfacce fortemente tipizzate per clienti, prodotti e processi produttivi.
- Implementare classi concrete (`Prodotto`, `Cliente`, `ProcessoProduzione`) che rispettano il contratto delle interfacce.
- Simulare, tramite `SunneeStore`, l'interazione tra clienti, articoli e processi: registrazione, assegnazioni, ordini e report della produzione.
- Eseguire uno scenario demo direttamente da terminale, senza UI o dipendenze extra, così da poterlo copiare/trasferire facilmente (es. CodePen).

## Struttura principale (`app.ts`)
| Sezione | Descrizione |
| --- | --- |
| Primitive e alias (`MetodoPagamento`, `ProdottoTipo`, `ProdottoStato`) | Impostano le stringhe ammesse e i valori di stato. |
| Interfacce `ICliente`, `IProdotto`, `IProcessoProduzione` | Descrivono le proprietà obbligatorie e i metodi (`ordinaProdotto`, `assegnaCliente`, `aggiungiProdotto`). |
| Classi concrete | Implementano la logica di business (assegnazione dello stato, tracking ordini, gestione dei prodotti per processo). |
| `SunneeStore` | Piccolo service layer che mantiene liste in memoria e offre metodi per registrare, aggiungere a un processo e ordinare prodotti. |
| Funzioni `setupSunneeStore`, `runDemoScenario`, `logStoreSummary` | Costruiscono dati realistici, simulano due ordini e stampano un report testuale della produzione. |

## Come eseguire
```bash
# 1. Compilare il TypeScript in JavaScript
npx tsc app.ts

# 2. Lanciare lo script compilato
node app.js
```

L'output nel terminale mostrerà:
1. Log operativi (es. prodotti aggiunti/ordinati).
2. La snapshot finale della filiera: processi, prodotti e clienti con relativi ordini.

## Flusso del codice
1. `setupSunneeStore()` crea tre articoli (Relax, Active, Pareo), due clienti (Sara, Marco) e un processo (“Riciclo Reti Marine”).
2. `runDemoScenario()` ordina due articoli, quindi aggiunge un costume Kids all’unico processo esistente.
3. `logStoreSummary()` attraversa processi e clienti per stampare lo stato corrente (disponibile vs assegnato, prodotti ordinati da ogni persona).

## Adattamenti rapidi
- **Nuovi prodotti o clienti**: basta estendere `setupSunneeStore` o usare direttamente i metodi `registraProdotto`/`registraCliente`.
- **Altri processi**: creare istanze di `ProcessoProduzione` con descrizioni e aggiungervi prodotti via `aggiungiProdotto`.
- **Trasferimento su CodePen/StackBlitz**: incolla il contenuto di `app.ts` (scheda TypeScript) e copia `app.js` generato, oppure usa lo script TypeScript come modulo principale.

Il progetto resta volutamente privo di dipendenze e UI: è un esercizio focalizzato sulla modellazione TypeScript e sui flussi di business legati alla filiera sostenibile Sunnee. Jubil/Validate. 


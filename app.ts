let message: string = 'Hello, World!';
console.log(message);

// Primitive type examples
const age: number = 30;
const userName: string = 'Alice';
const isActive: boolean = true;

type MetodoPagamento = 'carta' | 'paypal' | 'bonifico' | 'crypto';

// Interfaccia per la rappresentazione dei clienti Sunnee
interface ICliente {
  nome: string;
  cognome: string;
  email: string;
  metodoPagamentoPreferito: MetodoPagamento;
  ordinaProdotto(prodotto: IProdotto): void;
}

type ProdottoTipo = 'costume da bagno' | 'pareo' | 'cappello';
type ProdottoStato = 'disponibile' | 'esaurito';

interface IProdotto {
  id: string;
  tipo: ProdottoTipo;
  taglia: string;
  colore: string;
  stato: ProdottoStato;
  assegnaCliente(cliente: ICliente): void;
  readonly cliente?: ICliente;
}

interface IProcessoProduzione {
  nomeProcesso: string;
  descrizione: string;
  prodottiInProduzione: IProdotto[];
  aggiungiProdotto(prodotto: IProdotto): void;
}

class Prodotto implements IProdotto {
  public stato: ProdottoStato;
  private clienteAssegnato?: ICliente;

  constructor(
    public id: string,
    public tipo: ProdottoTipo,
    public taglia: string,
    public colore: string,
    stato: ProdottoStato = 'disponibile'
  ) {
    this.stato = stato;
  }

  assegnaCliente(cliente: ICliente): void {
    if (this.stato === 'esaurito') {
      throw new Error(`Il prodotto ${this.id} non è disponibile`);
    }
    this.clienteAssegnato = cliente;
    this.stato = 'esaurito';
    console.log(`Prodotto ${this.id} assegnato a ${cliente.nome} ${cliente.cognome}`);
  }

  get cliente(): ICliente | undefined {
    return this.clienteAssegnato;
  }
}

class Cliente implements ICliente {
  private ordini: IProdotto[] = [];

  constructor(
    public nome: string,
    public cognome: string,
    public email: string,
    public metodoPagamentoPreferito: MetodoPagamento
  ) {}

  ordinaProdotto(prodotto: IProdotto): void {
    if (prodotto.stato !== 'disponibile') {
      throw new Error(`Il prodotto ${prodotto.id} non è disponibile per l'ordine`);
    }
    prodotto.assegnaCliente(this);
    this.ordini.push(prodotto);
    console.log(`Cliente ${this.nome} ha ordinato il prodotto ${prodotto.id}`);
  }

  get prodottiOrdinati(): IProdotto[] {
    return [...this.ordini];
  }
}

class ProcessoProduzione implements IProcessoProduzione {
  public prodottiInProduzione: IProdotto[];

  constructor(public nomeProcesso: string, public descrizione: string, prodotti: IProdotto[] = []) {
    this.prodottiInProduzione = prodotti;
  }

  aggiungiProdotto(prodotto: IProdotto): void {
    this.prodottiInProduzione.push(prodotto);
    console.log(`Prodotto ${prodotto.id} aggiunto al processo ${this.nomeProcesso}`);
  }
}

class SunneeStore {
  private prodotti: Prodotto[] = [];
  private clienti: Cliente[] = [];
  private processi: ProcessoProduzione[] = [];

  registraProdotto(prodotto: Prodotto): Prodotto {
    this.prodotti.push(prodotto);
    return prodotto;
  }

  registraCliente(cliente: Cliente): Cliente {
    this.clienti.push(cliente);
    return cliente;
  }

  registraProcesso(processo: ProcessoProduzione): ProcessoProduzione {
    this.processi.push(processo);
    return processo;
  }

  aggiungiProdottoAProcesso(nomeProcesso: string, prodottoId: string): void {
    const processo = this.trovaProcesso(nomeProcesso);
    const prodotto = this.trovaProdotto(prodottoId);
    if (!processo) {
      throw new Error(`Processo ${nomeProcesso} non trovato`);
    }
    if (!prodotto) {
      throw new Error(`Prodotto ${prodottoId} non registrato`);
    }
    processo.aggiungiProdotto(prodotto);
  }

  ordinaProdotto(clienteEmail: string, prodottoId: string): void {
    const cliente = this.trovaCliente(clienteEmail);
    const prodotto = this.trovaProdotto(prodottoId);
    if (!cliente) {
      throw new Error(`Cliente ${clienteEmail} non trovato`);
    }
    if (!prodotto) {
      throw new Error(`Prodotto ${prodottoId} non registrato`);
    }
    cliente.ordinaProdotto(prodotto);
  }

  getListaProdotti(): Prodotto[] {
    return [...this.prodotti];
  }

  getClienti(): Cliente[] {
    return [...this.clienti];
  }

  getProcessi(): ProcessoProduzione[] {
    return [...this.processi];
  }

  getProdotto(id: string): Prodotto | undefined {
    return this.trovaProdotto(id);
  }

  isProdottoDisponibile(id: string): boolean {
    const prodotto = this.trovaProdotto(id);
    return Boolean(prodotto && prodotto.stato === 'disponibile');
  }

  private trovaProdotto(id: string): Prodotto | undefined {
    for (let i = 0; i < this.prodotti.length; i += 1) {
      if (this.prodotti[i].id === id) {
        return this.prodotti[i];
      }
    }
    return undefined;
  }

  private trovaProcesso(nome: string): ProcessoProduzione | undefined {
    for (let i = 0; i < this.processi.length; i += 1) {
      if (this.processi[i].nomeProcesso === nome) {
        return this.processi[i];
      }
    }
    return undefined;
  }

  private trovaCliente(email: string): Cliente | undefined {
    for (let i = 0; i < this.clienti.length; i += 1) {
      if (this.clienti[i].email === email) {
        return this.clienti[i];
      }
    }
    return undefined;
  }
}

function setupSunneeStore(): SunneeStore {
  const store = new SunneeStore();

  const costumeRelax = store.registraProdotto(new Prodotto('RELAX-001', 'costume da bagno', 'M', 'Ocean Blue'));
  const costumeActive = store.registraProdotto(new Prodotto('ACTIVE-010', 'costume da bagno', 'S', 'Coral Red'));
  const pareoSunrise = store.registraProdotto(new Prodotto('PAREO-002', 'pareo', 'Unica', 'Sunrise Yellow'));

  store.registraCliente(new Cliente('Sara', 'Rossi', 'sara@sunnee.com', 'carta'));
  store.registraCliente(new Cliente('Marco', 'Bianchi', 'marco@sunnee.com', 'paypal'));

  const processoRiciclo = store.registraProcesso(
    new ProcessoProduzione('Riciclo Reti Marine', 'Trasforma le reti da pesca dismesse in filati per i costumi Sunnee')
  );

  processoRiciclo.aggiungiProdotto(costumeRelax);
  processoRiciclo.aggiungiProdotto(costumeActive);
  processoRiciclo.aggiungiProdotto(pareoSunrise);

  return store;
}

function runDemoScenario(store: SunneeStore): void {
  const ordineSara = { clienteEmail: 'sara@sunnee.com', prodottoId: 'RELAX-001' };
  const ordineMarco = { clienteEmail: 'marco@sunnee.com', prodottoId: 'ACTIVE-010' };

  if (store.isProdottoDisponibile(ordineSara.prodottoId)) {
    store.ordinaProdotto(ordineSara.clienteEmail, ordineSara.prodottoId);
  }

  if (store.isProdottoDisponibile(ordineMarco.prodottoId)) {
    store.ordinaProdotto(ordineMarco.clienteEmail, ordineMarco.prodottoId);
  }

  const kidsExtreme = store.registraProdotto(new Prodotto('KIDS-EXT-01', 'costume da bagno', 'Kids M', 'Lagoon Teal'));
  const processo = store.getProcessi()[0];
  if (processo) {
    processo.aggiungiProdotto(kidsExtreme);
  }
}

function logStoreSummary(store: SunneeStore): void {
  console.log('== Snapshot produzione Sunnee ==');
  console.log('Processi attivi:', store.getProcessi().length);
  store.getProcessi().forEach((processo) => {
    console.log(`• ${processo.nomeProcesso}`);
    processo.prodottiInProduzione.forEach((prodotto) => {
      const clienteInfo = prodotto.cliente ? ` → assegnato a ${prodotto.cliente.nome}` : ' → disponibile';
      console.log(`   - ${prodotto.id} (${prodotto.tipo}, ${prodotto.colore})${clienteInfo}`);
    });
  });

  console.log('\nClienti attivi:', store.getClienti().length);
  store.getClienti().forEach((cliente) => {
    const ordini = cliente.prodottiOrdinati.map((p) => p.id).join(', ') || 'nessun ordine';
    console.log(`• ${cliente.nome} ${cliente.cognome} → ${ordini}`);
  });
}

const sunneeStore = setupSunneeStore();
runDemoScenario(sunneeStore);
logStoreSummary(sunneeStore);

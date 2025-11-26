var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var message = 'Hello, World!';
console.log(message);
// Primitive type examples
var age = 30;
var userName = 'Alice';
var isActive = true;
var Prodotto = /** @class */ (function () {
    function Prodotto(id, tipo, taglia, colore, stato) {
        if (stato === void 0) { stato = 'disponibile'; }
        this.id = id;
        this.tipo = tipo;
        this.taglia = taglia;
        this.colore = colore;
        this.stato = stato;
    }
    Prodotto.prototype.assegnaCliente = function (cliente) {
        if (this.stato === 'esaurito') {
            throw new Error("Il prodotto ".concat(this.id, " non \u00E8 disponibile"));
        }
        this.clienteAssegnato = cliente;
        this.stato = 'esaurito';
        console.log("Prodotto ".concat(this.id, " assegnato a ").concat(cliente.nome, " ").concat(cliente.cognome));
    };
    Object.defineProperty(Prodotto.prototype, "cliente", {
        get: function () {
            return this.clienteAssegnato;
        },
        enumerable: false,
        configurable: true
    });
    return Prodotto;
}());
var Cliente = /** @class */ (function () {
    function Cliente(nome, cognome, email, metodoPagamentoPreferito) {
        this.nome = nome;
        this.cognome = cognome;
        this.email = email;
        this.metodoPagamentoPreferito = metodoPagamentoPreferito;
        this.ordini = [];
    }
    Cliente.prototype.ordinaProdotto = function (prodotto) {
        if (prodotto.stato !== 'disponibile') {
            throw new Error("Il prodotto ".concat(prodotto.id, " non \u00E8 disponibile per l'ordine"));
        }
        prodotto.assegnaCliente(this);
        this.ordini.push(prodotto);
        console.log("Cliente ".concat(this.nome, " ha ordinato il prodotto ").concat(prodotto.id));
    };
    Object.defineProperty(Cliente.prototype, "prodottiOrdinati", {
        get: function () {
            return __spreadArray([], this.ordini, true);
        },
        enumerable: false,
        configurable: true
    });
    return Cliente;
}());
var ProcessoProduzione = /** @class */ (function () {
    function ProcessoProduzione(nomeProcesso, descrizione, prodotti) {
        if (prodotti === void 0) { prodotti = []; }
        this.nomeProcesso = nomeProcesso;
        this.descrizione = descrizione;
        this.prodottiInProduzione = prodotti;
    }
    ProcessoProduzione.prototype.aggiungiProdotto = function (prodotto) {
        this.prodottiInProduzione.push(prodotto);
        console.log("Prodotto ".concat(prodotto.id, " aggiunto al processo ").concat(this.nomeProcesso));
    };
    return ProcessoProduzione;
}());
var SunneeStore = /** @class */ (function () {
    function SunneeStore() {
        this.prodotti = [];
        this.clienti = [];
        this.processi = [];
    }
    SunneeStore.prototype.registraProdotto = function (prodotto) {
        this.prodotti.push(prodotto);
        return prodotto;
    };
    SunneeStore.prototype.registraCliente = function (cliente) {
        this.clienti.push(cliente);
        return cliente;
    };
    SunneeStore.prototype.registraProcesso = function (processo) {
        this.processi.push(processo);
        return processo;
    };
    SunneeStore.prototype.aggiungiProdottoAProcesso = function (nomeProcesso, prodottoId) {
        var processo = this.trovaProcesso(nomeProcesso);
        var prodotto = this.trovaProdotto(prodottoId);
        if (!processo) {
            throw new Error("Processo ".concat(nomeProcesso, " non trovato"));
        }
        if (!prodotto) {
            throw new Error("Prodotto ".concat(prodottoId, " non registrato"));
        }
        processo.aggiungiProdotto(prodotto);
    };
    SunneeStore.prototype.ordinaProdotto = function (clienteEmail, prodottoId) {
        var cliente = this.trovaCliente(clienteEmail);
        var prodotto = this.trovaProdotto(prodottoId);
        if (!cliente) {
            throw new Error("Cliente ".concat(clienteEmail, " non trovato"));
        }
        if (!prodotto) {
            throw new Error("Prodotto ".concat(prodottoId, " non registrato"));
        }
        cliente.ordinaProdotto(prodotto);
    };
    SunneeStore.prototype.getListaProdotti = function () {
        return __spreadArray([], this.prodotti, true);
    };
    SunneeStore.prototype.getClienti = function () {
        return __spreadArray([], this.clienti, true);
    };
    SunneeStore.prototype.getProcessi = function () {
        return __spreadArray([], this.processi, true);
    };
    SunneeStore.prototype.getProdotto = function (id) {
        return this.trovaProdotto(id);
    };
    SunneeStore.prototype.isProdottoDisponibile = function (id) {
        var prodotto = this.trovaProdotto(id);
        return Boolean(prodotto && prodotto.stato === 'disponibile');
    };
    SunneeStore.prototype.trovaProdotto = function (id) {
        for (var i = 0; i < this.prodotti.length; i += 1) {
            if (this.prodotti[i].id === id) {
                return this.prodotti[i];
            }
        }
        return undefined;
    };
    SunneeStore.prototype.trovaProcesso = function (nome) {
        for (var i = 0; i < this.processi.length; i += 1) {
            if (this.processi[i].nomeProcesso === nome) {
                return this.processi[i];
            }
        }
        return undefined;
    };
    SunneeStore.prototype.trovaCliente = function (email) {
        for (var i = 0; i < this.clienti.length; i += 1) {
            if (this.clienti[i].email === email) {
                return this.clienti[i];
            }
        }
        return undefined;
    };
    return SunneeStore;
}());
function setupSunneeStore() {
    var store = new SunneeStore();
    var costumeRelax = store.registraProdotto(new Prodotto('RELAX-001', 'costume da bagno', 'M', 'Ocean Blue'));
    var costumeActive = store.registraProdotto(new Prodotto('ACTIVE-010', 'costume da bagno', 'S', 'Coral Red'));
    var pareoSunrise = store.registraProdotto(new Prodotto('PAREO-002', 'pareo', 'Unica', 'Sunrise Yellow'));
    store.registraCliente(new Cliente('Sara', 'Rossi', 'sara@sunnee.com', 'carta'));
    store.registraCliente(new Cliente('Marco', 'Bianchi', 'marco@sunnee.com', 'paypal'));
    var processoRiciclo = store.registraProcesso(new ProcessoProduzione('Riciclo Reti Marine', 'Trasforma le reti da pesca dismesse in filati per i costumi Sunnee'));
    processoRiciclo.aggiungiProdotto(costumeRelax);
    processoRiciclo.aggiungiProdotto(costumeActive);
    processoRiciclo.aggiungiProdotto(pareoSunrise);
    return store;
}
function runDemoScenario(store) {
    var ordineSara = { clienteEmail: 'sara@sunnee.com', prodottoId: 'RELAX-001' };
    var ordineMarco = { clienteEmail: 'marco@sunnee.com', prodottoId: 'ACTIVE-010' };
    if (store.isProdottoDisponibile(ordineSara.prodottoId)) {
        store.ordinaProdotto(ordineSara.clienteEmail, ordineSara.prodottoId);
    }
    if (store.isProdottoDisponibile(ordineMarco.prodottoId)) {
        store.ordinaProdotto(ordineMarco.clienteEmail, ordineMarco.prodottoId);
    }
    var kidsExtreme = store.registraProdotto(new Prodotto('KIDS-EXT-01', 'costume da bagno', 'Kids M', 'Lagoon Teal'));
    var processo = store.getProcessi()[0];
    if (processo) {
        processo.aggiungiProdotto(kidsExtreme);
    }
}
function logStoreSummary(store) {
    console.log('== Snapshot produzione Sunnee ==');
    console.log('Processi attivi:', store.getProcessi().length);
    store.getProcessi().forEach(function (processo) {
        console.log("\u2022 ".concat(processo.nomeProcesso));
        processo.prodottiInProduzione.forEach(function (prodotto) {
            var clienteInfo = prodotto.cliente ? " \u2192 assegnato a ".concat(prodotto.cliente.nome) : ' → disponibile';
            console.log("   - ".concat(prodotto.id, " (").concat(prodotto.tipo, ", ").concat(prodotto.colore, ")").concat(clienteInfo));
        });
    });
    console.log('\nClienti attivi:', store.getClienti().length);
    store.getClienti().forEach(function (cliente) {
        var ordini = cliente.prodottiOrdinati.map(function (p) { return p.id; }).join(', ') || 'nessun ordine';
        console.log("\u2022 ".concat(cliente.nome, " ").concat(cliente.cognome, " \u2192 ").concat(ordini));
    });
}
var sunneeStore = setupSunneeStore();
runDemoScenario(sunneeStore);
logStoreSummary(sunneeStore);

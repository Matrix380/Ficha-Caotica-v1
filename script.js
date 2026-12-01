 
function encontrar(id) {
    return document.getElementById(id);
}

// Cria uma cópia independente de um objeto.
function copiarDados(dados) {
    return JSON.parse(JSON.stringify(dados));
}

// Dados iniciais da ficha. Altere estes valores se quiser
// começar todas as fichas com outros atributos ou recursos.
//
// RECURSOS: Vida, Esforço e Mana usam a mesma estrutura.
// Para criar um recurso novo (Sanidade, Fé, Munição...),
// copie um bloco da lista "recursos" e troque os dados.
//   id         : nome interno, sem espaços e sem acentos (único)
//   nome       : título do cartão
//   subtitulo  : texto pequeno acima do título
//   sigla      : aparece em "PV ATUAL", no histórico etc.
//   simbolo    : símbolo no canto do cartão
//   atual/maximo : valores iniciais
//   cor        : as duas cores do degradê da barra
//   alertaBaixo: true deixa a barra vermelha quando está em 25% ou menos
//   rotuloDano / rotuloCura : textos dos botões e da janela
//   acaoDano / acaoCura     : textos do histórico
const fichaInicial = {
    nome: "",
    classe: "",
    nivel: 1,
    conceito: "",
    // ATRIBUTOS: cada um tem
    //   fino : bônus fixo somado ao resultado (ex.: +5)
    //   dados: quantidade de dados do bruto (ex.: 3)
    //   lado : tamanho desses dados (ex.: 8 para 3d8)
    // Corpo bruto 3d8 e fino +5 vêm do seu exemplo; os outros valores
    // são só de teste. Troque pelos valores do seu sistema.
    atributos: [
        { id: "corpo", nome: "Corpo", fino: 5, dados: 3, lado: 8 },
        { id: "alma", nome: "Alma", fino: 1, dados: 2, lado: 6 },
        { id: "consciencia", nome: "Consciência", fino: 0, dados: 2, lado: 6 },
        { id: "fala", nome: "Fala", fino: 0, dados: 2, lado: 6 }
    ],
    recursos: [
        {
            id: "vida",
            nome: "Pontos de vida",
            subtitulo: "ESTADO VITAL",
            sigla: "PV",
            simbolo: "✦",
            atual: 91,
            maximo: 91,
            cor: ["#8c4caa", "#c17bcf"],
            alertaBaixo: true,
            rotuloDano: "Receber dano",
            rotuloCura: "Recuperar vida",
            acaoDano: "Dano recebido",
            acaoCura: "Vida recuperada"
        },
        {
            id: "esforco",
            nome: "Pontos de esforço",
            subtitulo: "FÔLEGO",
            sigla: "PE",
            simbolo: "◈",
            atual: 61,
            maximo: 61,
            cor: ["#a8782f", "#e0b45c"],
            alertaBaixo: false,
            rotuloDano: "Usar esforço",
            rotuloCura: "Recuperar esforço",
            acaoDano: "Esforço usado",
            acaoCura: "Esforço recuperado"
        },
        {
            id: "mana",
            nome: "Mana",
            subtitulo: "RESERVA MÍSTICA",
            sigla: "PM",
            simbolo: "✺",
            atual: 30,
            maximo: 30,
            cor: ["#3f6fb5", "#7fb0ec"],
            alertaBaixo: false,
            rotuloDano: "Gastar mana",
            rotuloCura: "Recuperar mana",
            acaoDano: "Mana gasta",
            acaoCura: "Mana recuperada"
        }
    ],
    // PERÍCIAS: lista de exemplo. Troque nomes e atributos pelos do seu sistema.
    //   id       : nome interno, sem espaços e sem acentos (único)
    //   nome     : como aparece na ficha
    //   atributo : id do atributo usado na rolagem (corpo, alma, consciencia, fala)
    //   dado     : tamanho do dado da perícia (4, 6, 8 ou 10)
     pericias: [
        { id: "Luta", nome: "Luta", atributo: "corpo", dado: 4 },
        { id: "Fuga", nome: "Fuga", atributo: "corpo", dado: 4 },
        { id: "Resistencia", nome: "Resistência", atributo: "corpo", dado: 4 },
        { id: "Reflexo", nome: "Reflexo", atributo: "corpo", dado: 4 },
        { id: "Constituicao", nome: "Constituição", atributo: "corpo", dado: 4 },
        { id: "Atletismo", nome: "Atletismo", atributo: "corpo", dado: 4 },
        { id: "Iniciativa", nome: "Iniciativa", atributo: "corpo", dado: 4 },
        { id: "Furtividade", nome: "Furtividade", atributo: "corpo", dado: 4 },
        { id: "Pontaria", nome: "Pontaria", atributo: "corpo", dado: 4 },

        { id: "Atualidades", nome: "Atualidades", atributo: "consciencia", dado: 4 },
        { id: "Medicina", nome: "Medicina", atributo: "consciencia", dado: 4 },
        { id: "Encontrar", nome: "Encontrar", atributo: "consciencia", dado: 4 },
        { id: "Crime", nome: "Crime", atributo: "consciencia", dado: 4 },
        { id: "Mecânica", nome: "Mecânica", atributo: "consciencia", dado: 4 },
        { id: "Percepção", nome: "Percepção", atributo: "consciencia", dado: 4 },
        { id: "Religião", nome: "Religião", atributo: "consciencia", dado: 4 },

        { id: "MCorpo", nome: "M. Corpo", atributo: "alma", dado: 4 },
        { id: "MAlma", nome: "M. Alma", atributo: "alma", dado: 4 },
        { id: "MMaldição", nome: "M. Maldição", atributo: "alma", dado: 4 },
        { id: "MElemental", nome: "M. Elemental", atributo: "alma", dado: 4 },
        { id: "MSimples", nome: "M. Simples", atributo: "alma", dado: 4 },
        { id: "MLuminosa", nome: "M. Luminosa", atributo: "alma", dado: 4 },
        { id: "Vontade", nome: "Vontade", atributo: "alma", dado: 4 },
        { id: "Sensibilidade", nome: "Sensibilidade", atributo: "alma", dado: 4 },

        { id: "Convencer", nome: "Convencer", atributo: "fala", dado: 4 },
        { id: "Enganar", nome: "Enganar", atributo: "fala", dado: 4 },
        { id: "Seduzir", nome: "Seduzir", atributo: "fala", dado: 4 },
        { id: "Intimidar", nome: "Intimidar", atributo: "fala", dado: 4 },
        { id: "Intuição", nome: "Intuição", atributo: "fala", dado: 4 },
    ],
    inventario: [],
    habilidades: [],
    condicoes: [],
    anotacoes: "",
    historico: []
};

// Junta os recursos salvos com a lista atual de recursos.
function mesclarRecursos(dadosSalvos) {
    const recursos = copiarDados(fichaInicial.recursos);
    const salvos = Array.isArray(dadosSalvos.recursos) ? dadosSalvos.recursos : [];

    recursos.forEach(function (recurso) {
        const salvo = salvos.find(function (item) {
            return item.id === recurso.id;
        });

        if (salvo) {
            recurso.atual = Number(salvo.atual) || 0;
            recurso.maximo = Math.max(1, Number(salvo.maximo) || 1);
        } else if (recurso.id === "vida" && dadosSalvos.vidaAtual !== undefined) {
            recurso.atual = Number(dadosSalvos.vidaAtual) || 0;
            recurso.maximo = Math.max(1, Number(dadosSalvos.vidaMaxima) || 1);
        }

        recurso.atual = Math.min(recurso.atual, recurso.maximo);
    });

    return recursos;
}

// Tamanhos de dado permitidos.
const LADOS_ATRIBUTO = [4, 6, 8, 10, 12];
const LADOS_PERICIA = [4, 6, 8, 10];

// Junta os atributos salvos com a lista atual.
// Só os números (fino, dados, lado) vêm da ficha salva; nomes vêm deste arquivo.
// Fichas antigas guardavam o bruto como um número só: esse valor é ignorado
// e o bruto volta ao valor inicial (quantidade de dados + tamanho do dado).
function mesclarAtributos(dadosSalvos) {
    const atributos = copiarDados(fichaInicial.atributos);
    const salvos = Array.isArray(dadosSalvos.atributos) ? dadosSalvos.atributos : [];

    atributos.forEach(function (atributo) {
        const salvo = salvos.find(function (item) {
            return item.id === atributo.id || item.nome === atributo.nome;
        });

        if (!salvo) return;

        atributo.fino = Math.trunc(Number(salvo.fino) || 0);

        if (salvo.dados !== undefined && LADOS_ATRIBUTO.includes(Number(salvo.lado))) {
            atributo.dados = Math.max(0, Math.min(20, Math.trunc(Number(salvo.dados) || 0)));
            atributo.lado = Number(salvo.lado);
        }
    });

    return atributos;
}

// Junta os dados salvos das perícias com a lista atual.
// Só o tamanho do dado vem da ficha salva.
function mesclarPericias(dadosSalvos) {
    const pericias = copiarDados(fichaInicial.pericias);
    const salvas = Array.isArray(dadosSalvos.pericias) ? dadosSalvos.pericias : [];

    pericias.forEach(function (pericia) {
        const salva = salvas.find(function (item) {
            return item.id === pericia.id;
        });

        if (salva && LADOS_PERICIA.includes(Number(salva.dado))) {
            pericia.dado = Number(salva.dado);
        }
    });

    return pericias;
}

// Recupera a ficha salva no navegador.
function carregarFicha() {
    const fichaSalva = localStorage.getItem("fichaSistemaCaotico");

    if (fichaSalva) {
        try {
            const dadosSalvos = JSON.parse(fichaSalva);
            const fichaCarregada = Object.assign(copiarDados(fichaInicial), dadosSalvos);

            fichaCarregada.recursos = mesclarRecursos(dadosSalvos);
            fichaCarregada.atributos = mesclarAtributos(dadosSalvos);
            fichaCarregada.pericias = mesclarPericias(dadosSalvos);
            delete fichaCarregada.vidaAtual;
            delete fichaCarregada.vidaMaxima;

            return fichaCarregada;
        } catch (erro) {
            return copiarDados(fichaInicial);
        }
    }

    return copiarDados(fichaInicial);
}

let ficha = carregarFicha();

// Guarda qual recurso e qual tipo de alteração a janela está fazendo.
let alteracaoAtual = { idRecurso: "vida", tipo: "dano" };

// Salva os dados no próprio navegador. Não envia nada para a internet.
function salvarFicha() {
    localStorage.setItem("fichaSistemaCaotico", JSON.stringify(ficha));
    encontrar("estadoSalvamento").textContent = "● Salvamento automático · salvo";
}

// Evita que textos digitados pelo usuário sejam interpretados como HTML.
function protegerTexto(texto) {
    return String(texto).replace(/[&<>"']/g, function (caractere) {
        const caracteresSeguros = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return caracteresSeguros[caractere];
    });
}

// Adiciona uma mensagem ao histórico da ficha.
function registrarHistorico(mensagem) {
    const agora = new Date();
    const horario = agora.toLocaleString("pt-BR");

    ficha.historico.unshift({
        mensagem: mensagem,
        horario: horario
    });

    // Mantém apenas as 30 alterações mais recentes.
    ficha.historico = ficha.historico.slice(0, 30);

    mostrarHistorico();
    salvarFicha();
}

/* ---------- ATRIBUTOS ---------- */

// Mostra um número com sinal: +5, −2, +0.
function comSinal(numero) {
    return (numero < 0 ? "−" : "+") + Math.abs(numero);
}

// Texto do bruto de um atributo. Exemplo: "3d8".
function textoBruto(atributo) {
    return atributo.dados + "d" + atributo.lado;
}

// Mostra os atributos na tela.
function mostrarAtributos() {
    const lista = encontrar("listaAtributos");
    lista.innerHTML = "";

    ficha.atributos.forEach(function (atributo, indice) {
        const linha = document.createElement("div");
        linha.className = "linha-atributo";

        const opcoesLado = LADOS_ATRIBUTO.map(function (lado) {
            const marcado = lado === atributo.lado ? " selected" : "";
            return '<option value="' + lado + '"' + marcado + ">d" + lado + "</option>";
        }).join("");

        const nomeSeguro = protegerTexto(atributo.nome);

        linha.innerHTML = `
            <span class="nome-atributo">${nomeSeguro}</span>
            <label class="celula-atributo">
                <small>FINO</small>
                <input class="valor-atributo" type="number" step="1"
                       data-indice="${indice}" data-tipo="fino"
                       value="${atributo.fino}">
            </label>
            <div class="celula-atributo">
                <small>BRUTO</small>
                <div class="bruto-duplo">
                    <input class="valor-atributo" type="number" min="0" max="20" step="1"
                           data-indice="${indice}" data-tipo="dados"
                           value="${atributo.dados}"
                           aria-label="Quantidade de dados de ${nomeSeguro}">
                    <select class="valor-atributo"
                            data-indice="${indice}" data-tipo="lado"
                            aria-label="Tamanho do dado de ${nomeSeguro}">${opcoesLado}</select>
                </div>
            </div>
        `;

        lista.appendChild(linha);
    });

    // Quando um valor muda, atualiza os dados da ficha.
    document.querySelectorAll(".valor-atributo").forEach(function (campo) {
        campo.addEventListener("change", function () {
            const atributo = ficha.atributos[Number(campo.dataset.indice)];
            const tipo = campo.dataset.tipo;
            let valor = Math.trunc(Number(campo.value) || 0);

            if (tipo === "dados") {
                valor = Math.max(0, Math.min(20, valor));
            }
            if (tipo === "lado" && !LADOS_ATRIBUTO.includes(valor)) {
                valor = atributo.lado;
            }

            atributo[tipo] = valor;
            campo.value = valor;

            const descricao = tipo === "fino"
                ? "fino alterado para " + comSinal(valor)
                : "bruto alterado para " + textoBruto(atributo);

            registrarHistorico(atributo.nome + ": " + descricao + ".");
        });
    });
}

/* ---------- PERÍCIAS ---------- */

// Encontra um atributo da ficha pelo id.
function buscarAtributo(id) {
    return ficha.atributos.find(function (atributo) {
        return atributo.id === id;
    });
}

// Sorteia um número de 1 até o número de lados do dado.
function sortearDado(lados) {
    return Math.floor(Math.random() * lados) + 1;
}

// Mostra a lista de perícias na tela.
function mostrarPericias() {
    const lista = encontrar("listaPericias");
    lista.innerHTML = "";

    ficha.pericias.forEach(function (pericia) {
        const atributo = buscarAtributo(pericia.atributo);
        const nomeAtributo = atributo ? atributo.nome : "?";

        const linha = document.createElement("div");
        linha.className = "linha-pericia";
        linha.innerHTML = `
            <span class="nome-pericia">
                ${protegerTexto(pericia.nome)}
                <small>(${protegerTexto(nomeAtributo)})</small>
            </span>
            <button class="botao-dado" type="button"
                    data-dado-pericia="${pericia.id}"
                    title="Clique para mudar o dado da perícia">1d${pericia.dado}</button>
            <button class="botao botao-principal botao-rolar" type="button"
                    data-rolar-pericia="${pericia.id}">Rolar</button>
        `;
        lista.appendChild(linha);
    });

    // Clicar no dado passa para o próximo tamanho: d4 → d6 → d8 → d10 → d4.
    document.querySelectorAll("[data-dado-pericia]").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const pericia = buscarPericia(botao.dataset.dadoPericia);
            const posicao = LADOS_PERICIA.indexOf(pericia.dado);
            pericia.dado = LADOS_PERICIA[(posicao + 1) % LADOS_PERICIA.length];

            mostrarPericias();
            registrarHistorico(pericia.nome + ": dado alterado para 1d" + pericia.dado + ".");
        });
    });

    document.querySelectorAll("[data-rolar-pericia]").forEach(function (botao) {
        botao.addEventListener("click", function () {
            rolarPericia(botao.dataset.rolarPericia);
        });
    });
}

// Encontra uma perícia da ficha pelo id.
function buscarPericia(id) {
    return ficha.pericias.find(function (pericia) {
        return pericia.id === id;
    });
}
// Rola uma perícia:
function rolarPericia(id) {
    const pericia = buscarPericia(id);
    const atributo = buscarAtributo(pericia.atributo);

    if (!atributo) {
        alert("O atributo desta perícia não existe. Confira o campo \"atributo\" no script.js.");
        return;
    }

    // Atributo em 0: rola 3 dados e fica com o pior.
    const semDados = atributo.dados === 0;
    const quantidade = semDados ? 3 : atributo.dados;

    const dadosDoAtributo = [];
    for (let i = 0; i < quantidade; i++) {
        dadosDoAtributo.push(sortearDado(atributo.lado));
    }

    let escolhido;
    if (semDados) {
        escolhido = Math.min.apply(null, dadosDoAtributo);
    } else {
        escolhido = Math.max.apply(null, dadosDoAtributo);
    }

    const dadoDaPericia = sortearDado(pericia.dado);
    const total = escolhido + atributo.fino + dadoDaPericia;

    mostrarResultadoRolagem(pericia, atributo, dadosDoAtributo, escolhido, semDados, dadoDaPericia, total);

    registrarHistorico(
        pericia.nome + ": " + dadosDoAtributo.join(", ") + " → " +
        (semDados ? "pior " : "") + escolhido + " " +
        comSinal(atributo.fino) + " +" + dadoDaPericia + " = " + total + "."
    );
}

// Mostra na tela a conta completa da última rolagem.
function mostrarResultadoRolagem(pericia, atributo, dadosDoAtributo, escolhido, semDados, dadoDaPericia, total) {
    const caixa = encontrar("resultadoRolagem");
    const nomeAtributo = protegerTexto(atributo.nome);

    // O primeiro dado com o valor escolhido aparece destacado.
    const posicaoEscolhido = dadosDoAtributo.indexOf(escolhido);
    const textoDados = dadosDoAtributo.map(function (valor, posicao) {
        return posicao === posicaoEscolhido ? "<b>" + valor + "</b>" : valor;
    }).join(", ");

    // Texto que explica quantos dados foram rolados.
    const textoBrutoRolado = semDados
        ? textoBruto(atributo) + " → 3d" + atributo.lado
        : textoBruto(atributo);
    const rotuloEscolhido = semDados ? "Pior resultado" : "Maior resultado";

    caixa.hidden = false;
    caixa.innerHTML = `
        <div class="resultado-titulo">
            ${protegerTexto(pericia.nome)} <small>(${nomeAtributo})</small>
        </div>
        <div class="resultado-linhas">
            <div><span>Dados de ${nomeAtributo} (${textoBrutoRolado})</span><strong>${textoDados}</strong></div>
            <div><span>${rotuloEscolhido}</span><strong>${escolhido}</strong></div>
            <div><span>${nomeAtributo} Fino</span><strong>${comSinal(atributo.fino)}</strong></div>
            <div><span>${protegerTexto(pericia.nome)} (1d${pericia.dado})</span><strong>${comSinal(dadoDaPericia)}</strong></div>
        </div>
        <div class="resultado-final">
            <span>RESULTADO FINAL</span>
            <strong>${total}</strong>
        </div>
    `;
}

/* ---------- RECURSOS (Vida, Esforço, Mana...) ---------- */

// Encontra um recurso da ficha pelo id.
// Sempre buscamos na ficha atual, porque ao restaurar a ficha
// os objetos são recriados.
function buscarRecurso(id) {
    return ficha.recursos.find(function (recurso) {
        return recurso.id === id;
    });
}

function construirRecursos() {
    const area = encontrar("listaRecursos");
    area.innerHTML = "";

    ficha.recursos.forEach(function (recurso) {
        const cartao = document.createElement("section");
        cartao.className = "cartao";
        cartao.dataset.recurso = recurso.id;

        cartao.innerHTML = `
            <div class="titulo-cartao">
                <div>
                    <p class="titulo-pequeno">${protegerTexto(recurso.subtitulo)}</p>
                    <h2>${protegerTexto(recurso.nome)}</h2>
                </div>
                <span class="simbolo">${protegerTexto(recurso.simbolo)}</span>
            </div>

            <div class="numeros-recurso">
                <div>
                    <span class="rotulo">${protegerTexto(recurso.sigla)} ATUAL</span>
                    <strong class="recurso-atual-texto"></strong>
                </div>
                <div>
                    <span class="rotulo">${protegerTexto(recurso.sigla)} MÁXIMO</span>
                    <strong class="recurso-maximo-texto"></strong>
                </div>
            </div>

            <div class="barra-recurso">
                <div class="recurso-preenchimento"></div>
            </div>

            <div class="campos-lado-a-lado">
                <div>
                    <label class="rotulo" for="${recurso.id}Atual">Atual</label>
                    <input class="campo recurso-campo-atual" id="${recurso.id}Atual"
                           type="number" min="0">
                </div>
                <div>
                    <label class="rotulo" for="${recurso.id}Maximo">Máximo</label>
                    <input class="campo recurso-campo-maximo" id="${recurso.id}Maximo"
                           type="number" min="1">
                </div>
            </div>

            <div class="botoes-recurso">
                <button class="botao botao-dano recurso-botao-dano" type="button">
                    − ${protegerTexto(recurso.rotuloDano)}
                </button>
                <button class="botao botao-cura recurso-botao-cura" type="button">
                    ＋ ${protegerTexto(recurso.rotuloCura)}
                </button>
            </div>
        `;

        area.appendChild(cartao);

        // Edição direta do valor atual.
        cartao.querySelector(".recurso-campo-atual").addEventListener("change", function () {
            const alvo = buscarRecurso(recurso.id);
            alvo.atual = Math.min(alvo.maximo, Math.max(0, Number(this.value) || 0));
            mostrarRecurso(alvo);
            registrarHistorico(
                alvo.nome + " ajustado para " + alvo.atual + " " + alvo.sigla + "."
            );
        });

        // Edição direta do valor máximo.
        cartao.querySelector(".recurso-campo-maximo").addEventListener("change", function () {
            const alvo = buscarRecurso(recurso.id);
            alvo.maximo = Math.max(1, Number(this.value) || 1);
            alvo.atual = Math.min(alvo.atual, alvo.maximo);
            mostrarRecurso(alvo);
            registrarHistorico(
                alvo.nome + " máximo ajustado para " + alvo.maximo + " " + alvo.sigla + "."
            );
        });

        // Botões que abrem a janela de dano/cura deste recurso.
        cartao.querySelector(".recurso-botao-dano").addEventListener("click", function () {
            abrirJanelaRecurso(recurso.id, "dano");
        });

        cartao.querySelector(".recurso-botao-cura").addEventListener("click", function () {
            abrirJanelaRecurso(recurso.id, "cura");
        });
    });
}

// Atualiza os números e a barra de um recurso.
function mostrarRecurso(recurso) {
    const cartao = document.querySelector('[data-recurso="' + recurso.id + '"]');
    if (!cartao) return;

    cartao.querySelector(".recurso-campo-atual").value = recurso.atual;
    cartao.querySelector(".recurso-campo-maximo").value = recurso.maximo;
    cartao.querySelector(".recurso-atual-texto").textContent = recurso.atual;
    cartao.querySelector(".recurso-maximo-texto").textContent = recurso.maximo;

    let porcentagem = (recurso.atual / recurso.maximo) * 100;
    porcentagem = Math.max(0, Math.min(100, porcentagem));

    const preenchimento = cartao.querySelector(".recurso-preenchimento");
    preenchimento.style.width = porcentagem + "%";

    if (recurso.alertaBaixo && porcentagem <= 25) {
        preenchimento.style.background = "linear-gradient(90deg, #9e344b, #e07886)";
    } else {
        preenchimento.style.background =
            "linear-gradient(90deg, " + recurso.cor[0] + ", " + recurso.cor[1] + ")";
    }
}

// Atualiza todos os recursos de uma vez.
function mostrarRecursos() {
    ficha.recursos.forEach(mostrarRecurso);
}

// Abre a janela para gastar ou recuperar um recurso.
function abrirJanelaRecurso(idRecurso, tipo) {
    const recurso = buscarRecurso(idRecurso);
    alteracaoAtual = { idRecurso: idRecurso, tipo: tipo };

    encontrar("subtituloJanela").textContent = recurso.nome.toUpperCase();
    encontrar("tituloJanela").textContent =
        tipo === "dano" ? recurso.rotuloDano : recurso.rotuloCura;

    encontrar("janelaRecurso").classList.add("aberta");
    encontrar("quantidadeRecurso").value = 1;
    encontrar("quantidadeRecurso").focus();
}

function fecharJanelaRecurso() {
    encontrar("janelaRecurso").classList.remove("aberta");
}

encontrar("botaoFecharJanela").addEventListener("click", fecharJanelaRecurso);

// Faz o cálculo de dano ou cura quando o formulário é enviado.
encontrar("formularioRecurso").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const recurso = buscarRecurso(alteracaoAtual.idRecurso);
    const quantidade = Math.max(1, Number(encontrar("quantidadeRecurso").value) || 1);
    const antes = recurso.atual;

    if (alteracaoAtual.tipo === "dano") {
        recurso.atual = Math.max(0, recurso.atual - quantidade);
    } else {
        recurso.atual = Math.min(recurso.maximo, recurso.atual + quantidade);
    }

    mostrarRecurso(recurso);

    const diferenca = Math.abs(recurso.atual - antes);
    const acao = alteracaoAtual.tipo === "dano" ? recurso.acaoDano : recurso.acaoCura;

    registrarHistorico(
        acao + ": " + diferenca + " " + recurso.sigla +
        " (" + antes + " → " + recurso.atual + ")."
    );

    fecharJanelaRecurso();
});

// Fecha a janela se o usuário clicar fora dela.
encontrar("janelaRecurso").addEventListener("click", function (evento) {
    if (evento.target === encontrar("janelaRecurso")) {
        fecharJanelaRecurso();
    }
});

/* ---------- INVENTÁRIO, HABILIDADES, CONDIÇÕES, HISTÓRICO ---------- */

// Mostra os itens do inventário.
function mostrarInventario() {
    const lista = encontrar("listaInventario");
    encontrar("contadorItens").textContent = ficha.inventario.length + " ITENS";

    if (ficha.inventario.length === 0) {
        lista.className = "lista-registros vazio";
        lista.textContent = "Nenhum item registrado.";
        return;
    }

    lista.className = "lista-registros";
    lista.innerHTML = "";

    ficha.inventario.forEach(function (item, indice) {
        const registro = document.createElement("div");
        registro.className = "registro";
        registro.innerHTML = `
            <div class="registro-conteudo">
                <span class="registro-nome">${protegerTexto(item.nome)}</span>
                <span class="registro-quantidade">× ${item.quantidade}</span>
            </div>
            <button class="botao-remover" type="button"
                    data-remover-item="${indice}" aria-label="Remover item">×</button>
        `;
        lista.appendChild(registro);
    });

    document.querySelectorAll("[data-remover-item]").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const indice = Number(botao.dataset.removerItem);
            const itemRemovido = ficha.inventario.splice(indice, 1)[0];
            registrarHistorico("Item removido: " + itemRemovido.nome + ".");
            mostrarInventario();
        });
    });
}

// Mostra as habilidades cadastradas.
function mostrarHabilidades() {
    const lista = encontrar("listaHabilidades");
    encontrar("contadorHabilidades").textContent =
        ficha.habilidades.length + " REGISTROS";

    if (ficha.habilidades.length === 0) {
        lista.className = "lista-registros vazio";
        lista.textContent = "Nenhuma habilidade registrada.";
        return;
    }

    lista.className = "lista-registros";
    lista.innerHTML = "";

    ficha.habilidades.forEach(function (habilidade, indice) {
        const registro = document.createElement("div");
        registro.className = "registro";

        registro.innerHTML = `
            <div class="registro-conteudo">
                <div class="registro-nome">${protegerTexto(habilidade.nome)}</div>
                <div class="registro-descricao">${protegerTexto(habilidade.descricao)}</div>
            </div>
            <button class="botao-remover" type="button"
                    data-remover-habilidade="${indice}" aria-label="Remover habilidade">×</button>
        `;

        lista.appendChild(registro);
    });

    document.querySelectorAll("[data-remover-habilidade]").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const indice = Number(botao.dataset.removerHabilidade);
            const removida = ficha.habilidades.splice(indice, 1)[0];
            registrarHistorico("Habilidade removida: " + removida.nome + ".");
            mostrarHabilidades();
        });
    });
}

// Mostra as condições ativas.
function mostrarCondicoes() {
    const lista = encontrar("listaCondicoes");
    encontrar("contadorCondicoes").textContent =
        ficha.condicoes.length + " ATIVAS";

    if (ficha.condicoes.length === 0) {
        lista.className = "lista-condicoes vazio";
        lista.textContent = "Nenhuma condição ativa.";
        return;
    }

    lista.className = "lista-condicoes";
    lista.innerHTML = "";

    ficha.condicoes.forEach(function (condicao, indice) {
        const etiqueta = document.createElement("span");
        etiqueta.className = "condicao";
        etiqueta.innerHTML = `
            ${protegerTexto(condicao)}
            <button type="button" data-remover-condicao="${indice}"
                    aria-label="Remover condição">×</button>
        `;
        lista.appendChild(etiqueta);
    });

    document.querySelectorAll("[data-remover-condicao]").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const indice = Number(botao.dataset.removerCondicao);
            const removida = ficha.condicoes.splice(indice, 1)[0];
            registrarHistorico("Condição removida: " + removida + ".");
            mostrarCondicoes();
        });
    });
}

// Mostra o histórico de alterações.
function mostrarHistorico() {
    const lista = encontrar("listaHistorico");

    if (ficha.historico.length === 0) {
        lista.className = "lista-historico vazio";
        lista.textContent = "Nenhuma alteração registrada ainda.";
        return;
    }

    lista.className = "lista-historico";
    lista.innerHTML = "";

    ficha.historico.forEach(function (registro) {
        const linha = document.createElement("div");
        linha.className = "linha-historico";
        linha.innerHTML = `
            <span>${protegerTexto(registro.mensagem)}</span>
            <time>${protegerTexto(registro.horario)}</time>
        `;
        lista.appendChild(linha);
    });
}

// Coloca os dados salvos nos campos da página.
function mostrarFicha() {
    encontrar("nomePersonagem").value = ficha.nome;
    encontrar("classePersonagem").value = ficha.classe;
    encontrar("nivelPersonagem").value = ficha.nivel;
     encontrar("defesa").value = ficha.defesa;
    encontrar("conceitoPersonagem").value = ficha.conceito;
    encontrar("anotacoes").value = ficha.anotacoes;

    encontrar("tituloPersonagem").textContent =
        ficha.nome || "O desconhecido";

    mostrarAtributos();
    mostrarPericias();
    encontrar("resultadoRolagem").hidden = true;
    mostrarRecursos();
    mostrarInventario();
    mostrarHabilidades();
    mostrarCondicoes();
    mostrarHistorico();
}

// Atualiza o título enquanto o nome é digitado.
encontrar("nomePersonagem").addEventListener("input", function () {
    ficha.nome = encontrar("nomePersonagem").value;
    encontrar("tituloPersonagem").textContent = ficha.nome || "O desconhecido";
    salvarFicha();
});

// Salva os outros campos de texto.
encontrar("classePersonagem").addEventListener("input", function () {
    ficha.classe = this.value;
    salvarFicha();
});

encontrar("nivelPersonagem").addEventListener("change", function () {
    ficha.nivel = Math.max(1, Number(this.value) || 1);
    this.value = ficha.nivel;
    salvarFicha();
});

encontrar("conceitoPersonagem").addEventListener("input", function () {
    ficha.conceito = this.value;
    salvarFicha();
});

encontrar("anotacoes").addEventListener("input", function () {
    ficha.anotacoes = this.value;
    salvarFicha();
});

// Adiciona um item ao inventário.
encontrar("formularioItem").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = encontrar("nomeItem").value.trim();
    const quantidade = Math.max(1, Number(encontrar("quantidadeItem").value) || 1);

    if (nome === "") return;

    ficha.inventario.push({ nome: nome, quantidade: quantidade });

    encontrar("nomeItem").value = "";
    encontrar("quantidadeItem").value = 1;

    mostrarInventario();
    registrarHistorico("Item adicionado: " + nome + " (quantidade: " + quantidade + ").");
});

// Adiciona uma habilidade.
encontrar("formularioHabilidade").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = encontrar("nomeHabilidade").value.trim();
    const descricao = encontrar("descricaoHabilidade").value.trim();

    if (nome === "") return;

    ficha.habilidades.push({ nome: nome, descricao: descricao });

    encontrar("nomeHabilidade").value = "";
    encontrar("descricaoHabilidade").value = "";

    mostrarHabilidades();
    registrarHistorico("Habilidade registrada: " + nome + ".");
});

// Adiciona uma condição.
encontrar("formularioCondicao").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = encontrar("nomeCondicao").value.trim();

    if (nome === "") return;

    ficha.condicoes.push(nome);
    encontrar("nomeCondicao").value = "";

    mostrarCondicoes();
    registrarHistorico("Condição aplicada: " + nome + ".");
});

// Apaga somente o histórico.
encontrar("botaoLimparHistorico").addEventListener("click", function () {
    if (confirm("Deseja apagar todo o histórico?")) {
        ficha.historico = [];
        mostrarHistorico();
        salvarFicha();
    }
});

// Restaura todos os campos para os valores iniciais.
encontrar("botaoRestaurar").addEventListener("click", function () {
    const confirmou = confirm(
        "Restaurar a ficha? Todos os dados atuais serão apagados."
    );

    if (confirmou) {
        ficha = copiarDados(fichaInicial);
        mostrarFicha();
        salvarFicha();
    }
});

// Inicia o site: monta os cartões de recursos e mostra os dados carregados.
construirRecursos();
mostrarFicha();
salvarFicha();


function encontrar(id) {
    return document.getElementById(id);
}

// Cria uma cópia independente de um objeto.
function copiarDados(dados) {
    return JSON.parse(JSON.stringify(dados));
}

// Dados iniciais da ficha. Altere estes valores se quiser

const fichaInicial = {
    nome: "",
    classe: "",
    nivel: 1,
    defesa: 0,
    conceito: "",
    // ATRIBUTOS: cada um tem
    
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
        { id: "Mecanica", nome: "Mecânica", atributo: "consciencia", dado: 4 },
        { id: "Percepcao", nome: "Percepção", atributo: "consciencia", dado: 4 },
        { id: "Religiao", nome: "Religião", atributo: "consciencia", dado: 4 },

        { id: "MCorpo", nome: "M. Corpo", atributo: "alma", dado: 4 },
        { id: "MAlma", nome: "M. Alma", atributo: "alma", dado: 4 },
        { id: "MMaldicao", nome: "M. Maldição", atributo: "alma", dado: 4 },
        { id: "MElemental", nome: "M. Elemental", atributo: "alma", dado: 4 },
        { id: "MSimples", nome: "M. Simples", atributo: "alma", dado: 4 },
        { id: "MLuminosa", nome: "M. Luminosa", atributo: "alma", dado: 4 },
        { id: "Vontade", nome: "Vontade", atributo: "alma", dado: 4 },
        { id: "Sensibilidade", nome: "Sensibilidade", atributo: "alma", dado: 4 },

        { id: "Convencer", nome: "Convencer", atributo: "fala", dado: 4 },
        { id: "Enganar", nome: "Enganar", atributo: "fala", dado: 4 },
        { id: "Seduzir", nome: "Seduzir", atributo: "fala", dado: 4 },
        { id: "Intimidar", nome: "Intimidar", atributo: "fala", dado: 4 },
        { id: "Intuicao", nome: "Intuição", atributo: "fala", dado: 4 }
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
            return item && item.id === recurso.id;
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
            return item && (item.id === atributo.id || item.nome === atributo.nome);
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
            return item && item.id === pericia.id;
        });

        if (salva && LADOS_PERICIA.includes(Number(salva.dado))) {
            pericia.dado = Number(salva.dado);
        }
    });

    return pericias;
}

// Nomes das chaves usadas no armazenamento do navegador.
const CHAVE_PERSONAGENS = "sistemaCaoticoPersonagens";
const CHAVE_ANTIGA = "fichaSistemaCaotico";

// Cria um identificador único para cada personagem.
function novoId() {
    return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// Transforma dados salvos (ou importados) em uma ficha completa e segura.
// Campos que faltam voltam ao valor inicial; campos com tipo errado são corrigidos.
function prepararFicha(dadosSalvos) {
    if (!dadosSalvos || typeof dadosSalvos !== "object") {
        return copiarDados(fichaInicial);
    }

    const fichaPronta = Object.assign(copiarDados(fichaInicial), dadosSalvos);

    fichaPronta.recursos = mesclarRecursos(dadosSalvos);
    fichaPronta.atributos = mesclarAtributos(dadosSalvos);
    fichaPronta.pericias = mesclarPericias(dadosSalvos);
    delete fichaPronta.vidaAtual;
    delete fichaPronta.vidaMaxima;

    ["inventario", "habilidades", "condicoes", "historico"].forEach(function (chave) {
        if (!Array.isArray(fichaPronta[chave])) {
            fichaPronta[chave] = [];
        }
    });

    ["nome", "classe", "conceito", "anotacoes"].forEach(function (chave) {
        fichaPronta[chave] = String(fichaPronta[chave] == null ? "" : fichaPronta[chave]);
    });

    fichaPronta.nivel = Math.max(1, Math.trunc(Number(fichaPronta.nivel)) || 1);
    fichaPronta.defesa = Math.max(0, Math.trunc(Number(fichaPronta.defesa)) || 0);

    return fichaPronta;
}

// Recupera todos os personagens salvos no navegador.
// Se só existir a ficha antiga (de uma versão sem vários personagens),
// ela é convertida no primeiro personagem.
function carregarPersonagens() {
    let dados = null;

    try {
        dados = JSON.parse(localStorage.getItem(CHAVE_PERSONAGENS));
    } catch (erro) {
        dados = null;
    }

    if (!dados || typeof dados.fichas !== "object" || dados.fichas === null) {
        let antiga = null;
        try {
            antiga = JSON.parse(localStorage.getItem(CHAVE_ANTIGA));
        } catch (erro) {
            antiga = null;
        }

        const id = novoId();
        dados = { ativo: id, fichas: {} };
        dados.fichas[id] = antiga || copiarDados(fichaInicial);
    }

    Object.keys(dados.fichas).forEach(function (id) {
        try {
            dados.fichas[id] = prepararFicha(dados.fichas[id]);
        } catch (erro) {
            dados.fichas[id] = copiarDados(fichaInicial);
        }
    });

    if (Object.keys(dados.fichas).length === 0) {
        const id = novoId();
        dados.fichas[id] = copiarDados(fichaInicial);
    }

    if (!dados.fichas[dados.ativo]) {
        dados.ativo = Object.keys(dados.fichas)[0];
    }

    return dados;
}

let personagens = carregarPersonagens();
let ficha = personagens.fichas[personagens.ativo];

// Troca a ficha do personagem ativo por outra (usado ao restaurar).
function definirFichaAtiva(novaFicha) {
    personagens.fichas[personagens.ativo] = novaFicha;
    ficha = novaFicha;
}

// Guarda qual recurso e qual tipo de alteração a janela está fazendo.
let alteracaoAtual = { idRecurso: "vida", tipo: "dano" };

// Salva os dados no próprio navegador. Não envia nada para a internet.
function salvarFicha() {
    personagens.fichas[personagens.ativo] = ficha;

    try {
        localStorage.setItem(CHAVE_PERSONAGENS, JSON.stringify(personagens));
        encontrar("estadoSalvamento").textContent = "● Salvamento automático · salvo";
    } catch (erro) {
        encontrar("estadoSalvamento").textContent = "⚠ Não foi possível salvar neste navegador";
    }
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
            mostrarBotoesAtributos();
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

// Rola os dados do bruto de um atributo e escolhe um deles:

function rolarBruto(atributo) {
    const semDados = atributo.dados === 0;
    const quantidade = semDados ? 3 : atributo.dados;

    const dados = [];
    for (let i = 0; i < quantidade; i++) {
        dados.push(sortearDado(atributo.lado));
    }

    let escolhido;
    if (semDados) {
        escolhido = Math.min.apply(null, dados);
    } else {
        escolhido = Math.max.apply(null, dados);
    }

    // O primeiro dado com o valor escolhido aparece destacado.
    const posicao = dados.indexOf(escolhido);
    const textoDados = dados.map(function (valor, indice) {
        return indice === posicao ? "<b>" + valor + "</b>" : valor;
    }).join(", ");

    return {
        dados: dados,
        escolhido: escolhido,
        semDados: semDados,
        textoDados: textoDados,
        textoBrutoRolado: semDados
            ? textoBruto(atributo) + " → 3d" + atributo.lado
            : textoBruto(atributo),
        rotulo: semDados ? "Pior resultado" : "Maior resultado"
    };
}

// Mostra o painel de resultado (fica fixo no canto da tela).

function mostrarPainelRolagem(titulo, subtitulo, linhas, total) {
    const linhasHtml = linhas.map(function (linha) {
        return "<div><span>" + linha[0] + "</span><strong>" + linha[1] + "</strong></div>";
    }).join("");

    encontrar("resultadoRolagem").innerHTML = `
        <div class="resultado-titulo">${titulo} <small>${subtitulo}</small></div>
        <div class="resultado-linhas">${linhasHtml}</div>
        <div class="resultado-final">
            <span>RESULTADO FINAL</span>
            <strong>${String(total).replace("-", "−")}</strong>
        </div>
    `;
    encontrar("painelRolagem").hidden = false;
}

// Rola uma perícia: bruto do atributo + fino + dado da perícia.
function rolarPericia(id) {
    const pericia = buscarPericia(id);
    const atributo = buscarAtributo(pericia.atributo);

    if (!atributo) {
        alert("O atributo desta perícia não existe. Confira o campo \"atributo\" no script.js.");
        return;
    }

    const rolagem = rolarBruto(atributo);
    const dadoDaPericia = sortearDado(pericia.dado);
    const total = rolagem.escolhido + atributo.fino + dadoDaPericia;

    const nomePericia = protegerTexto(pericia.nome);
    const nomeAtributo = protegerTexto(atributo.nome);

    mostrarPainelRolagem(nomePericia, "(" + nomeAtributo + ")", [
        ["Dados de " + nomeAtributo + " (" + rolagem.textoBrutoRolado + ")", rolagem.textoDados],
        [rolagem.rotulo, rolagem.escolhido],
        [nomeAtributo + " Fino", comSinal(atributo.fino)],
        [nomePericia + " (1d" + pericia.dado + ")", comSinal(dadoDaPericia)]
    ], total);

    registrarHistorico(
        pericia.nome + ": " + rolagem.dados.join(", ") + " → " +
        (rolagem.semDados ? "pior " : "") + rolagem.escolhido + " " +
        comSinal(atributo.fino) + " +" + dadoDaPericia + " = " + total + "."
    );
}

// Rola só o atributo: bruto + fino (sem perícia).
function rolarAtributo(id) {
    const atributo = buscarAtributo(id);
    if (!atributo) return;

    const rolagem = rolarBruto(atributo);
    const total = rolagem.escolhido + atributo.fino;
    const nomeAtributo = protegerTexto(atributo.nome);

    mostrarPainelRolagem(nomeAtributo, "(atributo)", [
        ["Dados de " + nomeAtributo + " (" + rolagem.textoBrutoRolado + ")", rolagem.textoDados],
        [rolagem.rotulo, rolagem.escolhido],
        [nomeAtributo + " Fino", comSinal(atributo.fino)]
    ], total);

    registrarHistorico(
        atributo.nome + ": " + rolagem.dados.join(", ") + " → " +
        (rolagem.semDados ? "pior " : "") + rolagem.escolhido + " " +
        comSinal(atributo.fino) + " = " + total + "."
    );
}

// Cria os botões de rolar atributo (um por atributo).
function mostrarBotoesAtributos() {
    const area = encontrar("botoesAtributos");
    area.innerHTML = "";

    ficha.atributos.forEach(function (atributo) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "botao botao-rolagem";
        botao.textContent =
            atributo.nome + " (" + textoBruto(atributo) + " " + comSinal(atributo.fino) + ")";
        botao.addEventListener("click", function () {
            rolarAtributo(atributo.id);
        });
        area.appendChild(botao);
    });
}

// Entende expressões como "2d6+3", "d20", "1d8+1d4-2".
function interpretarExpressao(texto) {
    const limpo = String(texto).toLowerCase().replace(/\s+/g, "").replace(/−/g, "-");

    if (!/^[+-]?(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/.test(limpo)) {
        return null;
    }

    const termos = [];
    const pedacos = limpo.match(/[+-]?(\d*d\d+|\d+)/g);

    for (let i = 0; i < pedacos.length; i++) {
        const pedaco = pedacos[i];
        const sinal = pedaco[0] === "-" ? -1 : 1;
        const corpo = pedaco.replace(/^[+-]/, "");

        if (corpo.indexOf("d") >= 0) {
            const partes = corpo.split("d");
            const quantidade = partes[0] === "" ? 1 : Number(partes[0]);
            const lados = Number(partes[1]);

            if (quantidade < 1 || quantidade > 100 || lados < 2 || lados > 1000) {
                return null;
            }
            termos.push({ sinal: sinal, quantidade: quantidade, lados: lados });
        } else {
            const valor = Number(corpo);
            if (valor > 100000) return null;
            termos.push({ sinal: sinal, valor: valor });
        }
    }

    return termos;
}

// Rola dados livres, por exemplo "2d6+3".
function rolarDadosLivres(texto) {
    const termos = interpretarExpressao(texto);

    if (!termos) {
        alert(
            "Não entendi \"" + texto + "\". Use o formato 2d6+3 " +
            "(até 100 dados, de 2 a 1000 lados)."
        );
        return;
    }

    let total = 0;
    const linhas = [];
    const partesHistorico = [];

    termos.forEach(function (termo) {
        const sinalTexto = termo.sinal < 0 ? "−" : "";

        if (termo.valor !== undefined) {
            total += termo.sinal * termo.valor;
            linhas.push(["Valor fixo", comSinal(termo.sinal * termo.valor)]);
            partesHistorico.push(comSinal(termo.sinal * termo.valor));
            return;
        }

        const resultados = [];
        let soma = 0;
        for (let i = 0; i < termo.quantidade; i++) {
            const valor = sortearDado(termo.lados);
            resultados.push(valor);
            soma += valor;
        }

        total += termo.sinal * soma;
        linhas.push([
            sinalTexto + termo.quantidade + "d" + termo.lados,
            resultados.join(", ") + (resultados.length > 1 ? " = " + soma : "")
        ]);
        partesHistorico.push(sinalTexto + "[" + resultados.join(", ") + "]");
    });

    const expressao = texto.trim();
    mostrarPainelRolagem("Dados livres", "(" + protegerTexto(expressao) + ")", linhas, total);
    registrarHistorico(
        "Dados livres (" + expressao + "): " + partesHistorico.join(" ") + " = " + total + "."
    );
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

// Cria na tela um cartão para cada recurso da lista.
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
    encontrar("painelRolagem").hidden = true;
    mostrarBotoesAtributos();
    mostrarSeletorPersonagens();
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
    mostrarSeletorPersonagens();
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

encontrar("defesa").addEventListener("change", function () {
    ficha.defesa = Math.max(0, Number(this.value) || 0);
    this.value = ficha.defesa;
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
        "Restaurar a ficha deste personagem? Todos os dados dele serão apagados."
    );

    if (confirmou) {
        definirFichaAtiva(copiarDados(fichaInicial));
        mostrarFicha();
        salvarFicha();
    }
});

/* ---------- PERSONAGENS, EXPORTAR E IMPORTAR ---------- */

// Atualiza a lista de personagens no seletor do topo.
function mostrarSeletorPersonagens() {
    const seletor = encontrar("seletorPersonagem");
    seletor.innerHTML = "";

    Object.keys(personagens.fichas).forEach(function (id) {
        const opcao = document.createElement("option");
        opcao.value = id;
        opcao.textContent = personagens.fichas[id].nome || "Personagem sem nome";
        seletor.appendChild(opcao);
    });

    seletor.value = personagens.ativo;
}

// Passa a mostrar outro personagem.
function trocarPersonagem(id) {
    if (!personagens.fichas[id]) return;

    personagens.ativo = id;
    ficha = personagens.fichas[id];
    mostrarFicha();
    salvarFicha();
}

// Cria um personagem novo com a ficha recebida e passa a mostrá-lo.
function adicionarPersonagem(novaFicha) {
    const id = novoId();
    personagens.fichas[id] = novaFicha;
    trocarPersonagem(id);
}

encontrar("seletorPersonagem").addEventListener("change", function () {
    trocarPersonagem(this.value);
});

encontrar("botaoNovoPersonagem").addEventListener("click", function () {
    adicionarPersonagem(copiarDados(fichaInicial));
    encontrar("nomePersonagem").focus();
});

encontrar("botaoExcluirPersonagem").addEventListener("click", function () {
    const nome = ficha.nome || "Personagem sem nome";
    const unico = Object.keys(personagens.fichas).length === 1;

    const aviso = unico
        ? "Este é o único personagem. Ele será apagado e uma ficha em branco será criada. Baixe a ficha antes se quiser guardar uma cópia."
        : "Excluir \"" + nome + "\"? Isso não pode ser desfeito. Baixe a ficha antes se quiser guardar uma cópia.";

    if (!confirm(aviso)) return;

    delete personagens.fichas[personagens.ativo];
    const restantes = Object.keys(personagens.fichas);

    if (restantes.length === 0) {
        adicionarPersonagem(copiarDados(fichaInicial));
    } else {
        trocarPersonagem(restantes[0]);
    }
});

// Transforma um nome em um nome de arquivo simples: "Ana Lúcia" → "ana-lucia".
function nomeParaArquivo(nome) {
    const simples = String(nome)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    return simples || "personagem";
}

// Faz o navegador baixar um arquivo JSON.
function baixarArquivo(nomeArquivo, conteudo) {
    const blob = new Blob([JSON.stringify(conteudo, null, 2)], { type: "application/json" });
    const endereco = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = endereco;
    link.download = nomeArquivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(function () {
        URL.revokeObjectURL(endereco);
    }, 1000);
}

// Baixa a ficha do personagem que está na tela.
encontrar("botaoExportar").addEventListener("click", function () {
    baixarArquivo(
        "ficha-" + nomeParaArquivo(ficha.nome) + ".json",
        { sistema: "Sistema Caótico", versao: 1, ficha: ficha }
    );
});

// Baixa todos os personagens de uma vez (cópia de segurança).
encontrar("botaoBackup").addEventListener("click", function () {
    const data = new Date().toISOString().slice(0, 10);
    const todos = Object.keys(personagens.fichas).map(function (id) {
        return personagens.fichas[id];
    });

    baixarArquivo(
        "backup-sistema-caotico-" + data + ".json",
        { sistema: "Sistema Caótico", versao: 1, personagens: todos }
    );
});

// Descobre quais fichas existem dentro de um arquivo importado.
// Aceita: uma ficha baixada, um backup com vários personagens ou uma ficha "solta".
function extrairFichas(dados) {
    if (!dados || typeof dados !== "object") return [];
    if (Array.isArray(dados.personagens)) return dados.personagens;
    if (dados.ficha && typeof dados.ficha === "object") return [dados.ficha];
    if (dados.atributos || dados.recursos || dados.nome !== undefined) return [dados];
    return [];
}

encontrar("botaoImportar").addEventListener("click", function () {
    encontrar("arquivoImportar").click();
});

// Lê o arquivo escolhido. Cada ficha vira um personagem novo;
// nenhum personagem existente é sobrescrito.
encontrar("arquivoImportar").addEventListener("change", function () {
    const arquivo = this.files[0];
    this.value = "";
    if (!arquivo) return;

    const leitor = new FileReader();

    leitor.onload = function () {
        let fichas = [];

        try {
            fichas = extrairFichas(JSON.parse(leitor.result))
                .filter(function (item) {
                    return item && typeof item === "object";
                })
                .slice(0, 50)
                .map(function (item) {
                    try {
                        return prepararFicha(item);
                    } catch (erro) {
                        return null;
                    }
                })
                .filter(Boolean);
        } catch (erro) {
            fichas = [];
        }

        if (fichas.length === 0) {
            alert("Este arquivo não parece ser uma ficha do Sistema Caótico.");
            return;
        }

        fichas.forEach(adicionarPersonagem);
        alert(
            fichas.length === 1
                ? "Ficha carregada como um novo personagem."
                : fichas.length + " personagens carregados."
        );
    };

    leitor.onerror = function () {
        alert("Não foi possível ler o arquivo.");
    };

    leitor.readAsText(arquivo);
});

/* ---------- DADOS LIVRES E PAINEL DE RESULTADO ---------- */

encontrar("formularioDadosLivres").addEventListener("submit", function (evento) {
    evento.preventDefault();
    rolarDadosLivres(encontrar("expressaoDados").value);
});

document.querySelectorAll("[data-dado-livre]").forEach(function (botao) {
    botao.addEventListener("click", function () {
        rolarDadosLivres("1d" + botao.dataset.dadoLivre);
    });
});

encontrar("botaoFecharRolagem").addEventListener("click", function () {
    encontrar("painelRolagem").hidden = true;
});

// Inicia o site: monta os cartões de recursos e mostra os dados carregados.
construirRecursos();
mostrarFicha();
salvarFicha();

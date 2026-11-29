/* ==========================================================
   SISTEMA CAÓTICO
   Lógica do site em JavaScript.
   Os nomes das variáveis e funções estão em português.
   Não usa IA, servidor ou bibliotecas externas.
   ========================================================== */

// Encontra um elemento da página pelo ID.
// Exemplo: encontrar("nomePersonagem") encontra aquele campo no HTML.
function encontrar(id) {
    return document.getElementById(id);
}

// Cria uma cópia independente de um objeto.
function copiarDados(dados) {
    return JSON.parse(JSON.stringify(dados));
}

// Dados iniciais da ficha. 
// RECURSOS: Vida, Esforço e Mana 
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
    nivel: 5,
    conceito: "",
    atributos: [
        { nome: "Corpo", bruto: 4, fino: 13 },
        { nome: "Alma", bruto: 1, fino: 3 },
        { nome: "Consciência", bruto: 0, fino: 4 },
        { nome: "Fala", bruto: 0, fino: 6 },
        { nome: "Defesa", bruto: 0, fino: 6 }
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
            cor: ["#3d0303", "#da5d5d"],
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
            alertaBaixo: true,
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
            atual: 16,
            maximo: 16,
            cor: ["#3f6fb5", "#7fb0ec"],
            alertaBaixo: false,
            rotuloDano: "Gastar mana",
            rotuloCura: "Recuperar mana",
            acaoDano: "Mana gasta",
            acaoCura: "Mana recuperada"
        }
    ],
    inventario: [],
    habilidades: [],
    condicoes: [],
    anotacoes: "",
    historico: []
};

// Junta os recursos salvos com a lista atual de recursos.
// - Só os valores atual/máximo vêm da ficha salva; nomes e textos vêm
//   sempre deste arquivo, então editar o código funciona na hora.
// - Recursos novos no código aparecem em fichas já salvas.
// - Fichas antigas (que guardavam vidaAtual/vidaMaxima) são convertidas.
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

// Recupera a ficha salva no navegador.
// Se ainda não existir uma ficha salva, usa os dados iniciais.
function carregarFicha() {
    const fichaSalva = localStorage.getItem("fichaSistemaCaotico");

    if (fichaSalva) {
        try {
            const dadosSalvos = JSON.parse(fichaSalva);
            const fichaCarregada = Object.assign(copiarDados(fichaInicial), dadosSalvos);

            fichaCarregada.recursos = mesclarRecursos(dadosSalvos);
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

// Mostra os atributos na tela.
function mostrarAtributos() {
    const lista = encontrar("listaAtributos");
    lista.innerHTML = "";

    ficha.atributos.forEach(function (atributo, indice) {
        const linha = document.createElement("div");
        linha.className = "linha-atributo";

        linha.innerHTML = `
            <span class="nome-atributo">${protegerTexto(atributo.nome)}</span>
            <label class="celula-atributo">
                <small>FINO</small>
                <input class="valor-atributo" type="number"
                       data-indice="${indice}" data-tipo="fino"
                       value="${atributo.fino}">
            </label>
            <label class="celula-atributo">
                <small>BRUTO</small>
                <input class="valor-atributo" type="number"
                       data-indice="${indice}" data-tipo="bruto"
                       value="${atributo.bruto}">
            </label>
        `;

        lista.appendChild(linha);
    });

    // Quando um valor muda, atualiza os dados da ficha.
    document.querySelectorAll(".valor-atributo").forEach(function (campo) {
        campo.addEventListener("change", function () {
            const indice = Number(campo.dataset.indice);
            const tipo = campo.dataset.tipo;
            const atributo = ficha.atributos[indice];

            atributo[tipo] = Number(campo.value) || 0;
            registrarHistorico(
                atributo.nome + ": " + tipo + " alterado para " + campo.value + "."
            );
        });
    });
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
// Isso acontece uma vez só, quando a página abre.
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
    encontrar("conceitoPersonagem").value = ficha.conceito;
    encontrar("anotacoes").value = ficha.anotacoes;

    encontrar("tituloPersonagem").textContent =
        ficha.nome || "O desconhecido";

    mostrarAtributos();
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

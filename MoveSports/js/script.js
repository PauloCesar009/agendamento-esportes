
const eventos = [
    {
        id: 1,
        nome: "Corrida de Rua Brasília",
        modalidade: "Corrida",
        data: "18 de Abril de 2027",
        horario: "07:00",
        local: "Brasília - DF",
        preco: 50.00,
        imagem: "https://images.openai.com/static-rsc-4/qELUWk7PMs4cRhAkO1N90D3ZLMnRajvmOr2w8oXVZFDUHooyhYN1aoN3tKh7p0-yDDx-Yd7TcCp1dAskbiDSjD01plZFx8Q2Dqu4zoPByIGmKddCiHSbMp79byg47ia3Agi42pbA3Q8AzvOGuyqa3ZdF5lZ4E7dkBXWHGRfZNgt3EFyBYXHybs9mfraK10Zr?purpose=fullsize",
        descricao: "Participe de uma corrida incrível pelas ruas de Brasília.",
        categorias: ["5 km", "10 km"]
    },
    {
        id: 2,
        nome: "Desafio de Ciclismo",
        modalidade: "Ciclismo",
        data: "25 de Abril de 2027",
        horario: "08:00",
        local: "Brasília - DF",
        preco: 75.00,
        imagem: "https://ogimg.infoglobo.com.br/in/16758628-fda-a03/FT1086A/ciclista.jpg",
        descricao: "Um desafio para os amantes de velocidade e resistência.",
        categorias: ["30 km", "50 km"]
    },
    {
        id: 3,
        nome: "Travessia Aquática",
        modalidade: "Natação",
        data: "02 de Maio de 2027",
        horario: "09:00",
        local: "Lago Paranoá - DF",
        preco: 60.00,
        imagem: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800",
        descricao: "Uma experiência esportiva para superar seus limites na água.",
        categorias: ["1 km", "2 km"]
    }
];

const chavePix = "(77)999261817";

let eventoSelecionado = null;


// FORMATAR VALORES
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// PROTEGER TEXTO EXIBIDO NO HTML
function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}


// CARREGAR EVENTOS
function carregarEventos() {
    const listaEventos = document.getElementById("lista-eventos");

    listaEventos.innerHTML = "";

    eventos.forEach(evento => {
        const card = document.createElement("div");

        card.classList.add("evento-card");

        card.innerHTML = `
            <div class="evento-imagem">
                <img src="${evento.imagem}" alt="${escaparHTML(evento.nome)}">

                <span class="evento-modalidade">
                    ${escaparHTML(evento.modalidade)}
                </span>
            </div>

            <div class="evento-info">
                <span class="evento-data">
                    ${escaparHTML(evento.data)} · ${escaparHTML(evento.horario)}
                </span>

                <h3>${escaparHTML(evento.nome)}</h3>

                <p>${escaparHTML(evento.descricao)}</p>

                <div class="evento-local">
                    📍 ${escaparHTML(evento.local)}
                </div>

                <div class="evento-categorias">
                    ${evento.categorias.map(categoria =>
                        `<span>${escaparHTML(categoria)}</span>`
                    ).join("")}
                </div>

                <div class="evento-footer">
                    <div class="evento-preco">
                        <small>Valor da inscrição</small>
                        <strong>${formatarPreco(evento.preco)}</strong>
                    </div>

                    <button onclick="verEvento(${evento.id})">
                        Ver evento
                    </button>
                </div>

                <button class="btn-candidatar"
                    onclick="abrirFormulario(${evento.id})">
                    Quero me candidatar
                </button>
            </div>
        `;

        listaEventos.appendChild(card);
    });
}


// DETALHES DO EVENTO
function verEvento(id) {
    const evento = eventos.find(item => item.id === id);

    if (!evento) return;

    alert(
        `Evento: ${evento.nome}\n` +
        `Modalidade: ${evento.modalidade}\n` +
        `Data: ${evento.data}\n` +
        `Local: ${evento.local}\n` +
        `Valor: ${formatarPreco(evento.preco)}`
    );
}


// ABRIR FORMULÁRIO
function abrirFormulario(id) {
    eventoSelecionado = eventos.find(item => item.id === id);

    if (!eventoSelecionado) return;

    const listaEventos = document.getElementById("lista-eventos");

    listaEventos.innerHTML = `
        <div class="formulario-container">

            <button class="btn-voltar" onclick="carregarEventos()">
                ← Voltar aos eventos
            </button>

            <div class="formulario-card">

                <span class="form-tag">INSCRIÇÃO ESPORTIVA</span>

                <h2>Quero me candidatar</h2>

                <p class="form-descricao">
                    Preencha seus dados para participar do evento.
                </p>

                <div class="evento-resumo">
                    <h3>${escaparHTML(eventoSelecionado.nome)}</h3>
                    <p>
                        ${escaparHTML(eventoSelecionado.data)} ·
                        ${escaparHTML(eventoSelecionado.local)}
                    </p>
                    <strong>${formatarPreco(eventoSelecionado.preco)}</strong>
                </div>

                <form id="form-inscricao">

                    <div class="campo">
                        <label for="nome">Nome completo *</label>
                        <input
                            type="text"
                            id="nome"
                            placeholder="Digite seu nome completo"
                            required
                            minlength="3"
                        >
                    </div>

                    <div class="campo">
                        <label for="sexualidade">
                            Sexualidade *
                        </label>

                        <select id="sexualidade" required>
                            <option value="">Selecione uma opção</option>
                            <option value="Heterossexual">Heterossexual</option>
                            <option value="Homossexual">Homossexual</option>
                            <option value="Bissexual">Bissexual</option>
                            <option value="Pansexual">Pansexual</option>
                            <option value="Assexual">Assexual</option>
                            <option value="Prefiro não informar">Prefiro não informar</option>
                        </select>

                        <small>
                            Informação sensível. Recomendamos não coletá-la
                            quando não houver necessidade.
                        </small>
                    </div>

                    <div class="campo">
                        <label for="altura">Altura (em centímetros) *</label>
                        <input
                            type="number"
                            id="altura"
                            placeholder="Exemplo: 175"
                            min="50"
                            max="250"
                            required
                        >
                    </div>

                    <div class="campo">
                        <label for="peso">Peso (em kg) *</label>
                        <input
                            type="number"
                            id="peso"
                            placeholder="Exemplo: 75"
                            min="10"
                            max="350"
                            step="0.1"
                            required
                        >
                    </div>

                    <button type="submit" class="btn-pagamento">
                        Ir para pagamento →
                    </button>

                </form>
            </div>
        </div>
    `;

    document.getElementById("form-inscricao")
        .addEventListener("submit", finalizarInscricao);

    document.querySelector(".formulario-container")
        .scrollIntoView({ behavior: "smooth" });
}


// FINALIZAR FORMULÁRIO
function finalizarInscricao(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const sexualidade = document.getElementById("sexualidade").value;
    const altura = document.getElementById("altura").value;
    const peso = document.getElementById("peso").value;

    if (!nome || !sexualidade || !altura || !peso) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    if (nome.split(/\s+/).length < 2) {
        alert("Digite seu nome e sobrenome.");
        return;
    }

    if (
        Number(altura) < 50 ||
        Number(altura) > 250 ||
        Number(peso) < 10 ||
        Number(peso) > 350
    ) {
        alert("Confira os valores informados de altura e peso.");
        return;
    }

    const inscricao = {
        nome,
        sexualidade,
        altura,
        peso,
        evento: eventoSelecionado.nome,
        valor: eventoSelecionado.preco
    };

    mostrarPagamento(inscricao);
}


// TELA DE PAGAMENTO
function mostrarPagamento(inscricao) {
    const listaEventos = document.getElementById("lista-eventos");

    listaEventos.innerHTML = `
        <div class="pagamento-container">

            <div class="pagamento-card">

                <div class="pagamento-icone">✓</div>

                <span class="form-tag">QUASE LÁ!</span>

                <h2>Resumo da inscrição</h2>

                <p class="form-descricao">
                    Confira os dados antes de realizar o pagamento.
                </p>

                <div class="dados-pagamento">

                    <div>
                        <span>Participante</span>
                        <strong>${escaparHTML(inscricao.nome)}</strong>
                    </div>

                    <div>
                        <span>Evento</span>
                        <strong>${escaparHTML(inscricao.evento)}</strong>
                    </div>

                    <div>
                        <span>Altura</span>
                        <strong>${escaparHTML(inscricao.altura)} cm</strong>
                    </div>

                    <div>
                        <span>Peso</span>
                        <strong>${escaparHTML(inscricao.peso)} kg</strong>
                    </div>

                    <div class="total-pagamento">
                        <span>Valor total</span>
                        <strong>${formatarPreco(inscricao.valor)}</strong>
                    </div>

                </div>

                <div class="pix-area">

                    <h3>Pagamento via PIX</h3>

                    <p>
                        Utilize a chave PIX abaixo para realizar
                        o pagamento da inscrição.
                    </p>

                    <div class="chave-pix">
                        <span id="chave-pix">${escaparHTML(chavePix)}</span>

                        <button type="button" onclick="copiarPix()">
                            Copiar chave
                        </button>
                    </div>

                    <p class="pix-aviso">
                        Após realizar o PIX, guarde o comprovante
                        para apresentar à organização do evento.
                    </p>

                </div>

                <button class="btn-pagamento" onclick="carregarEventos()">
                    Voltar aos eventos
                </button>

            </div>
        </div>
    `;

    document.querySelector(".pagamento-container")
        .scrollIntoView({ behavior: "smooth" });
}


// COPIAR CHAVE PIX
function copiarPix() {
    navigator.clipboard.writeText(chavePix)
        .then(() => {
            alert("Chave PIX copiada com sucesso!");
        })
        .catch(() => {
            alert(
                "Não foi possível copiar. Copie manualmente: " +
                chavePix
            );
        });
}


// INICIALIZAR SITE
carregarEventos();

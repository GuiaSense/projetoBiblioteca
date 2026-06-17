document.addEventListener("DOMContentLoaded", () => {

    console.log("BiblioTech iniciado!");

    configurarPesquisa();
    configurarExclusoes();
    configurarMensagens();

});

// PESQUISA DE TABELAS
function configurarPesquisa() {

    const campoBusca = document.getElementById("campoBusca");

    if (!campoBusca) return;

    campoBusca.addEventListener("keyup", () => {

        const filtro = campoBusca.value.toLowerCase();

        const linhas = document.querySelectorAll("tbody tr");

        linhas.forEach(linha => {

            const texto = linha.textContent.toLowerCase();

            if (texto.includes(filtro)) {
                linha.style.display = "";
            } else {
                linha.style.display = "none";
            }

        });

    });

}

// CONFIRMAÇÃO DE EXCLUSÃO
function configurarExclusoes() {

    const botoes = document.querySelectorAll(".btn-excluir");

    botoes.forEach(botao => {

        botao.addEventListener("click", (e) => {

            const confirmar = confirm(
                "Deseja realmente excluir este registro?"
            );

            if (!confirmar) {
                e.preventDefault();
            }

        });

    });

}

// MENSAGENS TEMPORÁRIAS
function configurarMensagens() {

    const alerta = document.getElementById("alerta");

    if (!alerta) return;

    setTimeout(() => {

        alerta.style.opacity = "0";

        setTimeout(() => {
            alerta.remove();
        }, 500);

    }, 3000);

}

// CONTADOR DE CARDS
function atualizarCard(id, valor) {

    const card = document.getElementById(id);

    if (card) {
        card.innerText = valor;
    }

}

// DATA ATUAL
function mostrarDataAtual() {

    const dataElemento = document.getElementById("dataAtual");

    if (!dataElemento) return;

    const hoje = new Date();

    const dataFormatada =
        hoje.toLocaleDateString("pt-BR");

    dataElemento.innerText = dataFormatada;

}

mostrarDataAtual();

// MODAL DE LIVRO
function abrirModalLivro(
    titulo,
    autor,
    categoria,
    isbn
) {

    document.getElementById("modalTitulo").innerText = titulo;
    document.getElementById("modalAutor").innerText = autor;
    document.getElementById("modalCategoria").innerText = categoria;
    document.getElementById("modalISBN").innerText = isbn;

    const modal =
        new bootstrap.Modal(
            document.getElementById("livroModal")
        );

    modal.show();

}

// ESTATÍSTICAS ALEATÓRIAS
// TESTE DE FRONTEND
function carregarEstatisticas() {

    atualizarCard(
        "totalLivros",
        Math.floor(Math.random() * 3000)
    );

    atualizarCard(
        "emprestimosAtivos",
        Math.floor(Math.random() * 300)
    );

    atualizarCard(
        "livrosAtrasados",
        Math.floor(Math.random() * 50)
    );

    atualizarCard(
        "totalUsuarios",
        Math.floor(Math.random() * 1000)
    );

}

// carregarEstatisticas();
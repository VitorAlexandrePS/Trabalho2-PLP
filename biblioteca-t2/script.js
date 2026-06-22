// =========================
// Programação Orientada a Objetos
// =========================

class Livro {
    constructor(titulo, autor, isbn) {
        this.titulo = titulo;
        this.autor = autor;
        this.isbn = isbn;
        this.emprestado = false;
    }

    emprestar() {
        this.emprestado = true;
    }

    devolver() {
        this.emprestado = false;
    }
}

class Biblioteca {
    constructor() {
        this.livros = [];
    }

    cadastrarLivro(titulo, autor, isbn) {
        const livro = new Livro(titulo, autor, isbn);
        this.livros.push(livro);
    }

    buscarLivro(isbn) {
        return this.livros.find((livro) => livro.isbn === isbn);
    }

    emprestarLivro(isbn) {
        const livro = this.buscarLivro(isbn);

        if (livro && !livro.emprestado) {
            livro.emprestar();
        }
    }

    devolverLivro(isbn) {
        const livro = this.buscarLivro(isbn);

        if (livro && livro.emprestado) {
            livro.devolver();
        }
    }

    // Programação Funcional: filter()
    listarDisponiveis() {
        return this.livros.filter((livro) => !livro.emprestado);
    }

    // Programação Funcional: filter()
    listarEmprestados() {
        return this.livros.filter((livro) => livro.emprestado);
    }

    // Programação Funcional: reduce()
    gerarResumo() {
        return this.livros.reduce(
            (resumo, livro) => {
                resumo.total++;

                if (livro.emprestado) {
                    resumo.emprestados++;
                } else {
                    resumo.disponiveis++;
                }

                return resumo;
            },
            {
                total: 0,
                disponiveis: 0,
                emprestados: 0,
            }
        );
    }
}

// =========================
// Controle da página
// =========================

const biblioteca = new Biblioteca();

const formLivro = document.getElementById("formLivro");
const inputTitulo = document.getElementById("titulo");
const inputAutor = document.getElementById("autor");
const inputIsbn = document.getElementById("isbn");

const listaLivros = document.getElementById("listaLivros");
const divResumo = document.getElementById("resumo");

const btnTodos = document.getElementById("btnTodos");
const btnDisponiveis = document.getElementById("btnDisponiveis");
const btnEmprestados = document.getElementById("btnEmprestados");

let filtroAtual = "todos";

function obterLivrosFiltrados() {
    if (filtroAtual === "disponiveis") {
        return biblioteca.listarDisponiveis();
    }

    if (filtroAtual === "emprestados") {
        return biblioteca.listarEmprestados();
    }

    return biblioteca.livros;
}

function renderizarLivros() {
    const livros = obterLivrosFiltrados();

    listaLivros.innerHTML = "";

    if (livros.length === 0) {
        listaLivros.innerHTML = "<p>Nenhum livro encontrado.</p>";
        return;
    }

    livros.forEach((livro) => {
        const card = document.createElement("div");
        card.classList.add("livro-card");

        const status = livro.emprestado ? "Emprestado" : "Disponível";
        const textoBotao = livro.emprestado ? "Devolver" : "Emprestar";

        card.innerHTML = `
      <h3>${livro.titulo}</h3>
      <p><strong>Autor:</strong> ${livro.autor}</p>
      <p><strong>ISBN:</strong> ${livro.isbn}</p>
      <p><strong>Status:</strong> ${status}</p>
      <button onclick="alterarStatusLivro('${livro.isbn}')">
        ${textoBotao}
      </button>
    `;

        listaLivros.appendChild(card);
    });
}

function renderizarResumo() {
    const resumo = biblioteca.gerarResumo();

    divResumo.innerHTML = `
    <p><strong>Total de livros:</strong> ${resumo.total}</p>
    <p><strong>Disponíveis:</strong> ${resumo.disponiveis}</p>
    <p><strong>Emprestados:</strong> ${resumo.emprestados}</p>
  `;
}

function atualizarTela() {
    renderizarLivros();
    renderizarResumo();
}

function alterarStatusLivro(isbn) {
    const livro = biblioteca.buscarLivro(isbn);

    if (!livro) {
        return;
    }

    if (livro.emprestado) {
        biblioteca.devolverLivro(isbn);
    } else {
        biblioteca.emprestarLivro(isbn);
    }

    atualizarTela();
}

formLivro.addEventListener("submit", function (event) {
    event.preventDefault();

    const titulo = inputTitulo.value.trim();
    const autor = inputAutor.value.trim();
    const isbn = inputIsbn.value.trim();

    if (titulo === "" || autor === "" || isbn === "") {
        alert("Preencha todos os campos.");
        return;
    }

    const livroExistente = biblioteca.buscarLivro(isbn);

    if (livroExistente) {
        alert("Já existe um livro cadastrado com esse ISBN.");
        return;
    }

    biblioteca.cadastrarLivro(titulo, autor, isbn);

    formLivro.reset();

    atualizarTela();
});

btnTodos.addEventListener("click", function () {
    filtroAtual = "todos";
    atualizarTela();
});

btnDisponiveis.addEventListener("click", function () {
    filtroAtual = "disponiveis";
    atualizarTela();
});

btnEmprestados.addEventListener("click", function () {
    filtroAtual = "emprestados";
    atualizarTela();
});

atualizarTela();
// =========================
// Programação Orientada a Objetos
// =========================

class Livro {
    constructor(titulo, autor, isbn, emprestado = false) {
        this.titulo = titulo;
        this.autor = autor;
        this.isbn = isbn;
        this.emprestado = emprestado;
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
        this.carregarLivros();
    }

    cadastrarLivro(titulo, autor, isbn) {
        const livro = new Livro(titulo, autor, isbn);

        this.livros.push(livro);

        this.salvarLivros();
    }

    buscarLivro(isbn) {
        return this.livros.find(
            (livro) => livro.isbn === isbn
        );
    }

    removerLivro(isbn) {
        this.livros = this.livros.filter(
            (livro) => livro.isbn !== isbn
        );

        this.salvarLivros();
    }

    emprestarLivro(isbn) {
        const livro = this.buscarLivro(isbn);

        if (livro && !livro.emprestado) {
            livro.emprestar();

            this.salvarLivros();
        }
    }

    devolverLivro(isbn) {
        const livro = this.buscarLivro(isbn);

        if (livro && livro.emprestado) {
            livro.devolver();

            this.salvarLivros();
        }
    }

    salvarLivros() {
        const livrosEmTexto = JSON.stringify(this.livros);

        localStorage.setItem(
            "livrosBiblioteca",
            livrosEmTexto
        );
    }

    carregarLivros() {
        const livrosSalvos = localStorage.getItem(
            "livrosBiblioteca"
        );

        if (!livrosSalvos) {
            return;
        }

        const livrosConvertidos = JSON.parse(livrosSalvos);

        this.livros = livrosConvertidos.map((livro) => {
            return new Livro(
                livro.titulo,
                livro.autor,
                livro.isbn,
                livro.emprestado
            );
        });
    }

    // Programação Funcional: filter()
    listarDisponiveis() {
        return this.livros.filter(
            (livro) => !livro.emprestado
        );
    }

    // Programação Funcional: filter()
    listarEmprestados() {
        return this.livros.filter(
            (livro) => livro.emprestado
        );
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
                emprestados: 0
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

const campoBusca = document.getElementById("campoBusca");

const listaLivros = document.getElementById("listaLivros");
const divResumo = document.getElementById("resumo");

const btnTodos = document.getElementById("btnTodos");
const btnDisponiveis = document.getElementById("btnDisponiveis");
const btnEmprestados = document.getElementById("btnEmprestados");

let filtroAtual = "todos";
let termoBusca = "";

// =========================
// Filtragem e busca
// =========================

function obterLivrosFiltrados() {
    let livrosFiltrados = biblioteca.livros;

    if (filtroAtual === "disponiveis") {
        livrosFiltrados = biblioteca.listarDisponiveis();
    }

    if (filtroAtual === "emprestados") {
        livrosFiltrados = biblioteca.listarEmprestados();
    }

    if (termoBusca !== "") {
        livrosFiltrados = livrosFiltrados.filter((livro) => {
            const titulo = livro.titulo.toLowerCase();
            const autor = livro.autor.toLowerCase();
            const isbn = livro.isbn.toLowerCase();

            return (
                titulo.includes(termoBusca) ||
                autor.includes(termoBusca) ||
                isbn.includes(termoBusca)
            );
        });
    }

    return livrosFiltrados;
}

// =========================
// Renderização dos livros
// =========================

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

        if (livro.emprestado) {
            card.classList.add("livro-emprestado");
        } else {
            card.classList.add("livro-disponivel");
        }

        const status = livro.emprestado
            ? "Emprestado"
            : "Disponível";

        const textoBotao = livro.emprestado
            ? "Devolver"
            : "Emprestar";

        card.innerHTML = `
            <h3>${livro.titulo}</h3>

            <p>
                <strong>Autor:</strong>
                ${livro.autor}
            </p>

            <p>
                <strong>ISBN:</strong>
                ${livro.isbn}
            </p>

            <p>
                <strong>Status:</strong>
                <span class="status-livro">
                    ${status}
                </span>
            </p>

            <div class="acoes-livro">

                <button
                    type="button"
                    onclick="alterarStatusLivro('${livro.isbn}')"
                >
                    ${textoBotao}
                </button>

                <button
                    type="button"
                    class="btn-excluir"
                    onclick="excluirLivro('${livro.isbn}')"
                >
                    Excluir
                </button>

            </div>
        `;

        listaLivros.appendChild(card);
    });
}

// =========================
// Renderização do resumo
// =========================

function renderizarResumo() {
    const resumo = biblioteca.gerarResumo();

    divResumo.innerHTML = `
        <p>
            <strong>Total de livros:</strong>
            ${resumo.total}
        </p>

        <p>
            <strong>Disponíveis:</strong>
            ${resumo.disponiveis}
        </p>

        <p>
            <strong>Emprestados:</strong>
            ${resumo.emprestados}
        </p>
    `;
}

function atualizarTela() {
    renderizarLivros();
    renderizarResumo();
}

// =========================
// Empréstimo e devolução
// =========================

function alterarStatusLivro(isbn) {
    const livro = biblioteca.buscarLivro(isbn);

    if (!livro) {
        alert("Livro não encontrado.");
        return;
    }

    if (livro.emprestado) {
        biblioteca.devolverLivro(isbn);
    } else {
        biblioteca.emprestarLivro(isbn);
    }

    atualizarTela();
}

// =========================
// Exclusão de livro
// =========================

function excluirLivro(isbn) {
    const livro = biblioteca.buscarLivro(isbn);

    if (!livro) {
        alert("Livro não encontrado.");
        return;
    }

    const confirmarExclusao = confirm(
        `Deseja realmente excluir o livro "${livro.titulo}"?`
    );

    if (!confirmarExclusao) {
        return;
    }

    biblioteca.removerLivro(isbn);

    atualizarTela();
}

// =========================
// Cadastro de livro
// =========================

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

    biblioteca.cadastrarLivro(
        titulo,
        autor,
        isbn
    );

    formLivro.reset();

    atualizarTela();
});

// =========================
// Botões de filtro
// =========================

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

// =========================
// Campo de busca
// =========================

campoBusca.addEventListener("input", function () {
    termoBusca = campoBusca.value
        .trim()
        .toLowerCase();

    atualizarTela();
});

// Carrega a tela quando o sistema é aberto
atualizarTela();
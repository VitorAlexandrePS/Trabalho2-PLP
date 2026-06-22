# Sistema de Biblioteca

Projeto desenvolvido para a disciplina de Paradigmas de Linguagens de Programação.

O sistema permite cadastrar, buscar, filtrar, emprestar, devolver e excluir livros. Também mantém os dados salvos no navegador utilizando `localStorage`.

## Funcionalidades

* Cadastro de livros;
* Validação de ISBN duplicado;
* Empréstimo de livros;
* Devolução de livros;
* Busca por título, autor ou ISBN;
* Filtro de livros disponíveis;
* Filtro de livros emprestados;
* Exclusão de livros;
* Resumo com total de livros, disponíveis e emprestados;
* Armazenamento dos dados no navegador;
* Interface responsiva para computador e celular.

## Tecnologias utilizadas

* HTML;
* CSS;
* JavaScript;
* Git;
* GitHub.

## Como executar o projeto

1. Faça o download ou clone este repositório;
2. Abra a pasta do projeto no VS Code;
3. Abra o arquivo `index.html` no navegador;
4. Também é possível utilizar a extensão Live Server do VS Code.

Não é necessário instalar dependências.

## Programação Orientada a Objetos

A Programação Orientada a Objetos foi utilizada por meio das classes `Livro` e `Biblioteca`.

### Classe Livro

A classe `Livro` representa cada livro cadastrado no sistema.

Cada objeto possui:

* título;
* autor;
* ISBN;
* status de empréstimo.

A classe também possui os métodos:

* `emprestar()`;
* `devolver()`.

### Classe Biblioteca

A classe `Biblioteca` é responsável por gerenciar os livros.

Entre seus métodos estão:

* `cadastrarLivro()`;
* `buscarLivro()`;
* `removerLivro()`;
* `emprestarLivro()`;
* `devolverLivro()`;
* `salvarLivros()`;
* `carregarLivros()`;
* `listarDisponiveis()`;
* `listarEmprestados()`;
* `gerarResumo()`.

## Programação Funcional

A Programação Funcional foi aplicada por meio de métodos do JavaScript que trabalham com listas.

### filter()

O método `filter()` foi utilizado para:

* listar livros disponíveis;
* listar livros emprestados;
* buscar livros por título, autor ou ISBN;
* remover um livro da lista.

### find()

O método `find()` foi utilizado para localizar um livro pelo ISBN.

### reduce()

O método `reduce()` foi utilizado para gerar o resumo da biblioteca, calculando:

* total de livros;
* quantidade de livros disponíveis;
* quantidade de livros emprestados.

### map()

O método `map()` foi utilizado ao carregar os livros salvos no navegador e transformá-los novamente em objetos da classe `Livro`.

### forEach()

O método `forEach()` foi utilizado para percorrer a lista de livros e criar os cards exibidos na página.

## Armazenamento dos dados

Os dados são armazenados no `localStorage` do navegador.

Dessa forma, os livros cadastrados e seus status continuam salvos mesmo depois que a página é atualizada ou fechada.

## Estrutura do projeto

```text
biblioteca-t2/
├── index.html
├── script.js
├── style.css
└── README.md
```

## Integrantes

Danielly de Sousa Luz (2412130158)
Vitor Alexandre Pereira da Silva (2312130217)
Heitor dos Santos Ribeiro (2412130143)
Guilherme Ferreira de Souza (2412130057)
Emanuel Nunes Almeida (2412130094)


## Disciplina

Paradigmas de Linguagens de Programação.

# Relatório — Sistema de Biblioteca

## 1. Introdução

O presente projeto foi desenvolvido para a disciplina de Paradigmas de Linguagens de Programação. O objetivo foi criar um Sistema de Biblioteca utilizando conceitos de Programação Orientada a Objetos e Programação Funcional, permitindo comparar diferentes formas de organizar e solucionar problemas computacionais.

O sistema foi desenvolvido com HTML, CSS e JavaScript e permite realizar o cadastro, a busca, o empréstimo, a devolução e a exclusão de livros. Também foram implementados filtros para visualizar livros disponíveis e emprestados, além de um resumo com a quantidade total de livros cadastrados.

Para melhorar a experiência de uso, os dados são armazenados no `localStorage` do navegador, permitindo que os livros e seus status permaneçam salvos mesmo após a atualização ou o fechamento da página.

## 2. Funcionalidades do sistema

As principais funcionalidades implementadas foram:

* cadastro de livros com título, autor e ISBN;
* validação para impedir o cadastro de ISBN repetido;
* empréstimo e devolução de livros;
* busca por título, autor ou ISBN;
* filtros de livros disponíveis e emprestados;
* exclusão de livros;
* resumo da quantidade total, disponível e emprestada;
* armazenamento dos dados no navegador;
* interface responsiva para diferentes tamanhos de tela.

Cada livro possui um status que indica se está disponível ou emprestado. Ao realizar um empréstimo, o status do livro é alterado e o botão passa a permitir a devolução. A lista e o resumo são atualizados automaticamente após cada operação.

## 3. Programação Orientada a Objetos

A Programação Orientada a Objetos foi utilizada por meio das classes `Livro` e `Biblioteca`.

A classe `Livro` representa cada livro cadastrado no sistema. Ela possui os atributos `titulo`, `autor`, `isbn` e `emprestado`. Também possui os métodos `emprestar()` e `devolver()`, responsáveis por alterar o status do livro.

A classe `Biblioteca` é responsável por controlar a coleção de livros e executar as principais operações do sistema. Nela foram implementados métodos como:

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

O uso de classes permitiu reunir dados e comportamentos relacionados em uma mesma estrutura. Dessa forma, a responsabilidade de representar o livro ficou separada da responsabilidade de gerenciar a biblioteca.

## 4. Programação Funcional

A Programação Funcional foi aplicada por meio de métodos nativos do JavaScript utilizados para manipular listas.

O método `filter()` foi utilizado para criar novas listas contendo apenas os livros disponíveis, apenas os livros emprestados ou os livros correspondentes a uma busca. Também foi utilizado para remover um livro da coleção.

O método `find()` foi utilizado para localizar um livro específico por meio de seu ISBN.

O método `reduce()` foi utilizado para percorrer a lista de livros e gerar o resumo da biblioteca, calculando o total de livros, a quantidade de disponíveis e a quantidade de emprestados.

O método `map()` foi utilizado no carregamento dos dados armazenados no navegador, transformando os objetos recuperados em novas instâncias da classe `Livro`.

O método `forEach()` foi utilizado para percorrer a lista e criar os cards apresentados na interface.

Esses recursos permitiram trabalhar com as listas de forma mais direta, reduzindo a necessidade de estruturas de repetição tradicionais.

## 5. Comparação entre os paradigmas

A Programação Orientada a Objetos foi mais adequada para organizar a estrutura geral do sistema. As classes facilitaram a representação das entidades e a divisão das responsabilidades. A classe `Livro` concentra as informações e comportamentos de cada livro, enquanto a classe `Biblioteca` controla a coleção e as operações realizadas.

A Programação Funcional foi mais adequada para operações específicas realizadas sobre a lista de livros. Métodos como `filter()`, `find()`, `map()` e `reduce()` tornaram o código de busca, filtragem e resumo mais direto.

No desenvolvimento do projeto, a Programação Orientada a Objetos apresentou maior facilidade para representar o funcionamento da biblioteca, pois as classes se aproximam dos elementos existentes no problema real. Entretanto, para manipular listas, a Programação Funcional gerou trechos menores e mais objetivos.

Em relação à legibilidade, os dois paradigmas contribuíram de formas diferentes. A Orientação a Objetos deixou mais clara a organização geral do sistema, enquanto os métodos funcionais deixaram mais legíveis as operações sobre os dados.

## 6. Vantagens e limitações

Entre as vantagens da Programação Orientada a Objetos, destacam-se:

* melhor organização do código;
* separação de responsabilidades;
* facilidade de manutenção;
* possibilidade de reutilização das classes;
* representação próxima dos elementos do mundo real.

Como limitação, a criação de classes e métodos pode aumentar a quantidade de código em sistemas muito pequenos.

Entre as vantagens da Programação Funcional, destacam-se:

* código mais direto para manipulação de listas;
* facilidade para realizar filtros, buscas e cálculos;
* redução do uso de estruturas de repetição;
* maior facilidade de leitura em operações simples.

Como limitação, o uso de vários métodos funcionais encadeados pode dificultar o entendimento para pessoas que ainda não conhecem bem o paradigma.

## 7. Situações mais indicadas

A Programação Orientada a Objetos é indicada para sistemas que possuem entidades, estados e comportamentos bem definidos, como bibliotecas, lojas, clínicas e sistemas acadêmicos.

A Programação Funcional é indicada para operações de transformação, filtragem, busca e cálculo sobre conjuntos de dados.

Neste projeto, a combinação dos dois paradigmas foi a solução mais adequada. A Orientação a Objetos foi utilizada para estruturar o sistema, enquanto a Programação Funcional foi utilizada para manipular a coleção de livros.

## 8. Conclusão

O desenvolvimento do Sistema de Biblioteca permitiu aplicar e comparar diferentes paradigmas de programação em um mesmo projeto.

A Programação Orientada a Objetos contribuiu para a organização das entidades e responsabilidades, enquanto a Programação Funcional facilitou as operações realizadas sobre a lista de livros.

Os paradigmas não foram utilizados como abordagens concorrentes, mas como recursos complementares. Cada um foi aplicado nas situações em que apresentou maior clareza e eficiência.

O sistema final atende às funcionalidades propostas e demonstra como diferentes paradigmas podem ser combinados na construção de uma aplicação simples, organizada e funcional.

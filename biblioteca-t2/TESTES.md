# Registro de Testes — Sistema de Biblioteca

Os testes foram realizados manualmente no navegador, utilizando o sistema aberto com o Live Server.

## Teste 1 — Cadastro de livro válido

**Procedimento:**
Preencher os campos título, autor e ISBN e clicar em “Cadastrar”.

**Resultado esperado:**
O livro deve aparecer na lista e o resumo deve ser atualizado.

**Resultado obtido:**
O livro foi cadastrado corretamente e apareceu na lista.

**Status:** Aprovado.

---

## Teste 2 — Cadastro com campos vazios

**Procedimento:**
Tentar cadastrar um livro sem preencher todos os campos.

**Resultado esperado:**
O sistema não deve permitir o cadastro.

**Resultado obtido:**
O navegador solicitou o preenchimento dos campos obrigatórios.

**Status:** Aprovado.

---

## Teste 3 — Cadastro com ISBN repetido

**Procedimento:**
Cadastrar dois livros utilizando o mesmo ISBN.

**Resultado esperado:**
O segundo livro não deve ser cadastrado.

**Resultado obtido:**
O sistema exibiu a mensagem “Já existe um livro cadastrado com esse ISBN”.

**Status:** Aprovado.

---

## Teste 4 — Empréstimo de livro

**Procedimento:**
Clicar no botão “Emprestar” de um livro disponível.

**Resultado esperado:**
O status deve mudar para “Emprestado” e o botão deve mudar para “Devolver”.

**Resultado obtido:**
O status e o botão foram alterados corretamente.

**Status:** Aprovado.

---

## Teste 5 — Devolução de livro

**Procedimento:**
Clicar no botão “Devolver” de um livro emprestado.

**Resultado esperado:**
O status deve voltar para “Disponível” e o botão deve mudar para “Emprestar”.

**Resultado obtido:**
O status e o botão foram alterados corretamente.

**Status:** Aprovado.

---

## Teste 6 — Filtro de livros disponíveis

**Procedimento:**
Clicar no botão “Disponíveis”.

**Resultado esperado:**
Devem aparecer apenas os livros que não estão emprestados.

**Resultado obtido:**
Somente os livros disponíveis foram exibidos.

**Status:** Aprovado.

---

## Teste 7 — Filtro de livros emprestados

**Procedimento:**
Clicar no botão “Emprestados”.

**Resultado esperado:**
Devem aparecer apenas os livros emprestados.

**Resultado obtido:**
Somente os livros emprestados foram exibidos.

**Status:** Aprovado.

---

## Teste 8 — Busca por título

**Procedimento:**
Digitar o título de um livro no campo de busca.

**Resultado esperado:**
O sistema deve exibir apenas o livro correspondente.

**Resultado obtido:**
A busca encontrou corretamente o livro pelo título.

**Status:** Aprovado.

---

## Teste 9 — Busca por autor

**Procedimento:**
Digitar o nome do autor no campo de busca.

**Resultado esperado:**
O sistema deve exibir os livros do autor pesquisado.

**Resultado obtido:**
A busca encontrou corretamente os livros pelo autor.

**Status:** Aprovado.

---

## Teste 10 — Busca por ISBN

**Procedimento:**
Digitar o ISBN de um livro no campo de busca.

**Resultado esperado:**
O sistema deve exibir o livro correspondente.

**Resultado obtido:**
A busca encontrou corretamente o livro pelo ISBN.

**Status:** Aprovado.

---

## Teste 11 — Exclusão cancelada

**Procedimento:**
Clicar em “Excluir” e depois cancelar a confirmação.

**Resultado esperado:**
O livro deve permanecer cadastrado.

**Resultado obtido:**
O livro permaneceu na lista.

**Status:** Aprovado.

---

## Teste 12 — Exclusão confirmada

**Procedimento:**
Clicar em “Excluir” e confirmar a exclusão.

**Resultado esperado:**
O livro deve ser removido e o resumo deve ser atualizado.

**Resultado obtido:**
O livro foi removido e o resumo foi atualizado corretamente.

**Status:** Aprovado.

---

## Teste 13 — Persistência dos livros

**Procedimento:**
Cadastrar livros e atualizar a página com a tecla F5.

**Resultado esperado:**
Os livros devem continuar aparecendo.

**Resultado obtido:**
Os livros permaneceram armazenados após a atualização.

**Status:** Aprovado.

---

## Teste 14 — Persistência do status

**Procedimento:**
Emprestar um livro e atualizar a página.

**Resultado esperado:**
O livro deve continuar com o status “Emprestado”.

**Resultado obtido:**
O status permaneceu salvo corretamente.

**Status:** Aprovado.

---

## Teste 15 — Persistência da exclusão

**Procedimento:**
Excluir um livro e atualizar a página.

**Resultado esperado:**
O livro excluído não deve voltar a aparecer.

**Resultado obtido:**
O livro permaneceu excluído após a atualização.

**Status:** Aprovado.

---

## Teste 16 — Responsividade

**Procedimento:**
Abrir o sistema em diferentes tamanhos de tela utilizando as ferramentas de desenvolvedor do navegador.

**Resultado esperado:**
O formulário, os filtros, o resumo e os cards devem se adaptar à largura da tela.

**Resultado obtido:**
A interface se adaptou corretamente para computador e celular.

**Status:** Aprovado.

---

## Conclusão

Todos os testes planejados foram realizados com sucesso. O sistema apresentou o comportamento esperado nas funcionalidades de cadastro, busca, filtros, empréstimo, devolução, exclusão, armazenamento e responsividade.

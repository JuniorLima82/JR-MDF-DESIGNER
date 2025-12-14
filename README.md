## Sistema de Favoritos – Projeto em Next.js

 ## Descrição do Projeto

Este projeto consiste em um sistema web desenvolvido com Next.js, cujo objetivo é permitir que usuários visualizem itens em formato de cards e adicionem esses itens a uma lista de favoritos, que é armazenada em um banco de dados PostgreSQL.

O sistema foi desenvolvido como trabalho acadêmico, com foco em boas práticas de desenvolvimento web, separação de responsabilidades entre cliente e servidor, segurança no acesso ao banco de dados e organização do código.

---

##  Objetivo

O principal objetivo do projeto é demonstrar, na prática, a integração entre:

* Interface interativa no front-end
* Server Actions no Next.js
* Persistência de dados em banco de dados PostgreSQL

Além disso, o projeto busca aplicar conceitos vistos em aula, como arquitetura cliente-servidor, modularização e segurança da informação.

---

##  Tecnologias Utilizadas

* **Next.js (App Router)** – Framework React para desenvolvimento web
* **React** – Construção da interface do usuário
* **PostgreSQL** – Banco de dados relacional
* **pg** – Biblioteca para conexão com PostgreSQL
* **CSS Modules** – Estilização dos componentes
* **JavaScript (ES6+)** – Linguagem de programação

---

## Estrutura do Projeto

```
📁 app
 ├─ 
 │   └─ favoritos.service.js # Server Actions (ex: adicionar aos favoritos)
 ├─ 📁 components
 │   └─ 📁 card
 │       ├─ Card.jsx      # Componente de interface
 │       └─ Card.module.css
 └─ 📁 database
     └─ database.js       # Conexão com o banco de dados
```

---

## Funcionamento do Sistema

1. O usuário visualiza os itens na tela, organizados em cards.
2. Cada card possui um botão **"Adicionar aos Favoritos"**.
3. Ao clicar no botão:

   * Uma função do lado do cliente é acionada.
   * Essa função chama uma **Server Action**.
4. A Server Action:

   * Valida os dados recebidos.
   * Executa uma instrução SQL para inserir o item no banco.
5. O sistema retorna uma resposta de sucesso ou erro.

Todo o acesso ao banco ocorre exclusivamente no **servidor**, garantindo maior segurança.

---

## Banco de Dados

O sistema utiliza um banco de dados **PostgreSQL**, hospedado em nuvem.

### Tabela `favoritos`

A tabela utilizada para armazenar os itens favoritos contém os seguintes campos:

* `url_da_imagem` – URL da imagem do item
* `nome` – Nome do item
* `descricao` – Descrição do item

As operações no banco são realizadas por meio de **SQL parametrizado**, prevenindo ataques de SQL Injection.

---

## Segurança

* O banco de dados é acessado apenas no servidor.
* As credenciais de acesso não ficam disponíveis no front-end.
* A conexão com o banco utiliza **SSL**, garantindo comunicação criptografada.

---

## Como Executar o Projeto

1. Instale as dependências:

```bash
npm install
```

2. Execute o projeto em ambiente de desenvolvimento:

```bash
npm run dev
```

3. Acesse no navegador:

```
http://localhost:3000
```

---

## Considerações Finais

Este projeto demonstra a aplicação prática de conceitos fundamentais de desenvolvimento web moderno, utilizando tecnologias atuais e boas práticas recomendadas pelo mercado.

O uso de Server Actions, a separação entre cliente e servidor e a persistência de dados em banco relacional evidenciam uma arquitetura bem estruturada e segura, adequada para fins acadêmicos e profissionais.

---

## Autor

Projeto desenvolvido por **Júnior**, como parte da avaliação final da disciplina.

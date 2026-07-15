# 📦 Sistema de Cadastro de Produtos (Práticas 5 e 6)

Este projeto foi desenvolvido com o objetivo de consolidar conceitos de desenvolvimento web fullstack, evoluindo de uma arquitetura simples com armazenamento em memória para uma solução profissional persistente utilizando banco de dados relacional conteinerizado.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express, PG (PostgreSQL client), Dotenv, Cors
- **Banco de Dados & Infra:** PostgreSQL, Docker, Docker Volumes

---

## 📈 Evolução do Projeto

### 🔹 Prática 5: Armazenamento em Memória (RAM)
A primeira versão da API simulava um banco de dados utilizando um array em memória local (`let produtos = [...]`). 
- **Limitação:** Sempre que o servidor backend era reiniciado ou caía, todos os produtos cadastrados pelos usuários eram perdidos permanentemente.

### 🔹 Prática 6: Banco de Dados, Docker e Persistência de Dados
Evolução do sistema para persistir as informações de forma robusta e profissional.
- **Docker & PostgreSQL:** Criação e execução de um container PostgreSQL oficial, rodando isoladamente na porta `55432`.
- **Persistência Física:** Configuração de um **Docker Volume** para salvar os dados no disco rígido do computador, garantindo que nenhum produto seja perdido mesmo se o container ou a máquina forem desligados.
- **Validações de Segurança:** Implementação de regras visuais no frontend (impedindo preços negativos, menores que zero ou campos vazios) e tratamento de erros integrado ao backend.
- **Atualização em Tempo Real:** Sincronização automática da tabela do React com o banco de dados logo após cada requisição de cadastro (`POST`).

---

## 🚀 Como Executar o Projeto na sua Máquina

### 📋 Pré-requisitos
Antes de começar, certifique-se de ter instalado em sua máquina:
- [Node.js](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (deve estar aberto e rodando)

---

### 1️⃣ Configurando o Banco de Dados (Docker)
Abra o seu terminal global e execute os seguintes comandos para criar o volume e subir o container do PostgreSQL:

```bash
# 1. Criar o volume para persistência de dados
docker volume create produtos_postgres_data

# 2. Baixar a imagem e iniciar o container do PostgreSQL na porta 55432
docker run -d --name produtos-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=produtos_db -p 55432:5432 -v produtos_postgres_data:/var/lib/postgresql/data postgres:17

(Opcional) Caso queira acessar o terminal do banco para verificar as tabelas:

Bash
docker exec -it produtos-postgres psql -U postgres -d produtos_db
2️⃣ Configurando o Backend (Node.js)
Abra um terminal na pasta do projeto e navegue até a pasta backend:

Bash
# Entrar na pasta do backend
cd backend

# Instalar as dependências do Node
npm install
Crie um arquivo chamado .env dentro da pasta backend/ e adicione as seguintes variáveis de ambiente:

Snippet de código
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=55432
DB_DATABASE=produtos_db
PORT=8181
Agora, inicie o servidor de desenvolvimento do backend:

Bash
npm run dev
O servidor backend estará ativo em: http://localhost:8181

3️⃣ Configurando o Frontend (React + Vite)
Abra um segundo terminal no VS Code e navegue até a pasta frontend:

Bash
# Entrar na pasta do frontend
cd frontend

# Instalar as dependências do React
npm install

# Iniciar o servidor do Vite
npm run dev
Abra o seu navegador no link gerado pelo Vite (normalmente http://localhost:5173).

🏁 Recursos Implementados nas Práticas
[x] Criação de API RESTful com rotas de GET e POST.

[x] Validação visual rica para o usuário (borda vermelha nos inputs e banners de erro amigáveis).

[x] Integração completa de banco de dados PostgreSQL com Node.js usando o pacote pg.

[x] Isolamento e conteinerização do banco utilizando Docker.

[x] Atualizações em tempo real da lista de produtos na interface utilizando dados vindos do banco de dados.
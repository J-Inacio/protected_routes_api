# 🔐 Protected Routes API (JWT Study)

Uma API RESTful simples construída em **Node.js** e **Express** projetada especificamente com fins **didáticos e de estudo**. O objetivo principal deste repositório é demonstrar o funcionamento de **Autenticação baseada em Tokens JWT (JSON Web Tokens)** e a **Proteção de Rotas** através de middlewares customizados.

> 💡 **Nota sobre a Simplicidade**: Este projeto foi propositalmente mantido simples e enxuto. Ele utiliza um banco de dados em memória (*in-memory array*) para armazenamento de usuários, focando a atenção inteiramente no fluxo de login, geração de token JWT e validação de rotas protegidas.

---

## 🛠️ Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/)** - Ambiente de execução JavaScript
- **[Express](https://expressjs.com/)** - Framework web para Node.js
- **[jsonwebtoken](https://github.com/auth0/node-jsonwebtoken)** - Biblioteca para criação e verificação de tokens JWT
- **[dotenv](https://github.com/motdotla/dotenv)** - Gerenciamento de variáveis de ambiente
- **[nanoid](https://github.com/ai/nanoid)** - Geração de IDs únicos para os usuários

---

## 📂 Estrutura do Projeto

O código-fonte segue a arquitetura organizando responsabilidades em módulos limpos:

```text
src/
├── config/
│   └── environment.js      # Carregamento e exportação de variáveis de ambiente
├── controllers/
│   ├── auth-controller.js  # Lógica de login e cadastro de usuários
│   └── users-controller.js # Lógica de listagem de usuários protegida
├── errors/
│   └── AppError.js        # Classe customizada para tratamento operacional de erros
├── middlewares/
│   ├── auth-middleware.js # Middleware que intercepta e valida o Token JWT Bearer
│   └── error-handler.js   # Middleware global para captura de exceções
├── models/
│   └── users-model.js     # Simulação de modelo de dados e repositório em memória
├── routes/
│   ├── auth-routes.js     # Definidor de rotas públicas (/auth/login e /auth/register)
│   └── protected-routes.js# Definidor de rotas privadas/protegidas (/users)
├── utils/
│   └── validate-fields.js # Funções auxiliares de validação (ex: e-mail)
└── server.js              # Ponto de entrada (Bootstrapping do Express)
```

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- Node.js (versão 18 ou superior recomendada)
- npm ou yarn

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/J-Inacio/protected_routes_api.git
   cd protected_routes_api
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as Variáveis de Ambiente:**
   Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:
   ```bash
   cp .env.example .env
   ```
   No arquivo `.env`, você pode definir a porta e a chave secreta do JWT:
   ```env
   PORT=8080
   JWT_SECRET=sua_chave_secreta_aqui
   ```

4. **Inicie o Servidor:**
   ```bash
   npm run dev
   ```
   O servidor estará rodando em: `http://localhost:8080`

---

## 📌 Endpoints da API

### Rotas Públicas (Autenticação)

#### 1. Cadastrar Usuário
- **POST** `/auth/register`
- **Body (JSON):**
  ```json
  {
    "username": "Maria Silva",
    "email": "maria@email.com",
    "password": "senhaSegura123"
  }
  ```
- **Resposta Sucesso (201 Created):**
  ```json
  {
    "userId": "X9kL_2mPqRtY",
    "username": "Maria Silva",
    "email": "maria@email.com",
    "role": "Standard"
  }
  ```

#### 2. Realizar Login
- **POST** `/auth/login`
- **Body (JSON):**
  ```json
  {
    "email": "joao@email.com",
    "password": "123456"
  }
  ```
- **Resposta Sucesso (200 OK):**
  ```json
  {
    "message": "Login efetuado com sucesso",
    "user": {
      "userId": "V1StGbbDXdeFiHkYQFxhJ",
      "username": "João Victor",
      "email": "joao@email.com",
      "role": "Admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

---

### Rotas Protegidas (Requer Autenticação JWT)

#### 1. Listar Usuários
- **GET** `/users`
- **Headers Requeridos:**
  ```http
  Authorization: Bearer <SEU_TOKEN_JWT_AQUI>
  ```
- **Resposta Sucesso (200 OK):**
  ```json
  [
    {
      "userId": "V1StGbbDXdeFiHkYQFxhJ",
      "username": "João Victor",
      "email": "joao@email.com",
      "role": "Admin"
    }
  ]
  ```
- **Resposta Sem Token / Token Inválido (401 Unauthorized):**
  ```json
  {
    "message": "Authorization header required"
  }
  ```

---

## 🔑 Fluxo de Autenticação JWT Explicado

1. **Login**: O cliente envia e-mail e senha para `/auth/login`.
2. **Emissão do Token**: Se as credenciais estiverem corretas, a API assina um token JWT contendo os dados do usuário e expiração (1 hora) usando o `JWT_SECRET`.
3. **Requisição Protegida**: Nas requisições subsequentes para rotas protegidas (como `/users`), o cliente deve enviar o token no cabeçalho `Authorization: Bearer <TOKEN>`.
4. **Validação**: O `authMiddleware` extrai o token, verifica a assinatura usando a `JWT_SECRET` via `jwt.verify` e valida se o usuário existe antes de permitir a execução do controller final.

---

## 📄 Licença

Este projeto é voltado para estudos e está sob a licença [ISC](LICENSE).

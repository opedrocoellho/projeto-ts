# Projeto API REST de Usuários (TypeScript + Express + Prisma + SQLite)

Este projeto é uma **API RESTful** para gerenciamento de usuários, desenvolvida com **Node.js**, **TypeScript**, **Express** e **Prisma ORM**, utilizando **SQLite** como banco de dados.  
Inclui validações de dados, persistência real e rotas para criação, listagem, busca, atualização e exclusão de usuários.

---

## 📌 Funcionalidades

- Criar usuário com validações:
  - Nome não vazio
  - E-mail válido e único
  - Idade positiva
- Listar todos os usuários
- Buscar usuário por e-mail
- Atualizar parcialmente os dados de um usuário
- Remover usuário pelo e-mail
- Persistência com SQLite via Prisma ORM

---

## 🛠 Tecnologias utilizadas

- **Node.js**
- **TypeScript**
- **Express**
- **Prisma ORM**
- **SQLite**
- **ts-node-dev** (para ambiente de desenvolvimento)
- **curl** ou **Prisma Studio** para testes

---

## 📂 Estrutura de pastas

```
src/
 ├─ app.ts                 # Configuração do Express
 ├─ index.ts               # Inicialização do servidor
 ├─ models/
 │   └─ Usuario.ts         # Interface e classe de domínio
 ├─ repository/
 │   └─ UsuarioRepo.ts     # Repositório com operações no banco via Prisma
 ├─ routes/
 │   └─ usuario.routes.ts  # Rotas da API
 ├─ utils/
 │   └─ validations.ts     # Funções de validação
 └─ infra/
     └─ prisma.ts          # Instância do Prisma Client
```

---

## 🚀 Como rodar o projeto

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/seu-usuario/seu-repo.git
cd seu-repo
```

### 2️⃣ Instalar dependências
```bash
npm install
```

### 3️⃣ Configurar o banco de dados (SQLite)
O arquivo `.env` já vem configurado para SQLite:
```
DATABASE_URL="file:./dev.db"
```

### 4️⃣ Criar o schema e gerar o Prisma Client
```bash
npx prisma migrate dev --name init
```

### 5️⃣ Rodar o servidor em modo desenvolvimento
```bash
npm run dev
```
Servidor disponível em:
```
http://localhost:3000
```

---

## 📌 Rotas da API

### ➕ Criar usuário
```bash
curl -X POST http://localhost:3000/usuarios  -H "Content-Type: application/json"  -d '{"nome":"Maria","email":"maria@email.com","idade":28,"ativo":true}'
```

### 📄 Listar todos
```bash
curl http://localhost:3000/usuarios
```

### 🔍 Buscar por e-mail
```bash
curl http://localhost:3000/usuarios/maria@email.com
```

### ✏️ Atualizar usuário
```bash
curl -X PATCH http://localhost:3000/usuarios/maria@email.com  -H "Content-Type: application/json"  -d '{"idade":29}'
```

### 🗑 Remover usuário
```bash
curl -X DELETE http://localhost:3000/usuarios/maria@email.com
```

---

## 📊 Visualizar e editar dados com Prisma Studio
```bash
npx prisma studio
```
Interface gráfica para visualizar e editar o banco no navegador.

---

## 📌 Scripts disponíveis

- `npm run dev` → Inicia o servidor em desenvolvimento (ts-node-dev)
- `npm run build` → Compila para JavaScript (pasta `dist/`)
- `npm start` → Roda a versão compilada

---

## 📖 Próximos passos / melhorias

- Melhorar mensagens de erro e status HTTP
- Adicionar autenticação e autorização
- Criar testes automatizados
- Deploy em plataformas como Render, Railway ou Vercel

---

## 📜 Licença
Este projeto é livre para uso e modificação.

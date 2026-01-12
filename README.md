# Community Aid Hub API 🤝🗺️ (Node.js + PostgreSQL)

API REST para um catálogo de recursos comunitários (ONGs, postos de saúde, CRAS/CREAS, doações, abrigos, ajuda jurídica etc.).  
A ideia é **ajudar pessoas a encontrarem ajuda real** de forma organizada.

## ✅ O que demonstra
- Node.js + Express com estrutura em camadas (router → controller → service → repo)
- PostgreSQL com `pg` (sem ORM para mostrar SQL + boas práticas)
- Migrações automáticas simples (migrations + tabela `schema_migrations`)
- Validação com `zod`
- Segurança básica: `helmet`, `cors`, rate-limit
- Auth simples (admin) com JWT (só para aprovar sugestões)
- Documentação Swagger (OpenAPI)

## 🚀 Como rodar (dev)
### 1) Subir Postgres via Docker
```bash
docker compose up -d
```

### 2) Configurar env
```bash
cp .env.example .env
```

### 3) Instalar deps + migrar + seed
```bash
npm install
npm run migrate
npm run seed
```

### 4) Rodar
```bash
npm run dev
```

API: `http://localhost:3000`  
Swagger: `http://localhost:3000/docs`

## 🔐 Admin (aprovação)
- Login: `POST /admin/login`
- Usuário/senha ficam no `.env` (admin bem simples, para fins de portfólio)

## 🧪 Testes
```bash
npm test
```

## 📦 Rotas principais
- `GET /health`
- `GET /resources?category=&city=&q=`
- `POST /resources/suggestions` (público; cria sugestão pendente)
- `POST /admin/login`
- `GET /admin/suggestions` (admin)
- `POST /admin/suggestions/:id/approve` (admin)

> Dica: no front (React), você consome `GET /resources` e envia sugestões com `POST /resources/suggestions`.

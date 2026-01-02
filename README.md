# 🏋️ Gym & Diet API

API REST para o sistema de controle de treino e dieta.

## 🚀 Stack

- **Node.js** + **Express**
- **TypeScript**
- **Prisma ORM**
- **PostgreSQL**
- **Zod** (validação)

## 📋 Endpoints

### Dias
- `GET /api/dias` - Listar todos os dias com treinos e refeições
- `GET /api/dias/:id` - Buscar dia específico

### Treinos
- `POST /api/treinos` - Criar treino
- `PUT /api/treinos/:id` - Atualizar treino
- `DELETE /api/treinos/:id` - Deletar treino

### Exercícios
- `POST /api/exercicios` - Criar exercício
- `PUT /api/exercicios/:id` - Atualizar exercício
- `PATCH /api/exercicios/:id/toggle` - Toggle concluído
- `DELETE /api/exercicios/:id` - Deletar exercício

### Refeições
- `POST /api/refeicoes` - Criar refeição
- `PUT /api/refeicoes/:id` - Atualizar refeição
- `PATCH /api/refeicoes/:id/toggle` - Toggle concluída
- `DELETE /api/refeicoes/:id` - Deletar refeição

### Alimentos
- `POST /api/alimentos` - Criar alimento
- `PUT /api/alimentos/:id` - Atualizar alimento
- `DELETE /api/alimentos/:id` - Deletar alimento

### Reset Semanal
- `GET /api/reset/check` - Verificar se precisa resetar
- `POST /api/reset/execute` - Executar reset
- `GET /api/reset/week-info` - Informações da semana

---

## 🛠️ Desenvolvimento Local

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
Crie um arquivo `.env`:
```
DATABASE_URL="postgresql://user:password@localhost:5432/gym_diet"
PORT=3001
FRONTEND_URL="http://localhost:3000"
```

### 3. Configurar banco de dados
```bash
npx prisma db push
npm run db:seed
```

### 4. Rodar em desenvolvimento
```bash
npm run dev
```

---

## 🌐 Deploy no Heroku

### 1. Criar app no Heroku
```bash
heroku create gym-diet-api
```

### 2. Adicionar PostgreSQL
```bash
heroku addons:create heroku-postgresql:essential-0
```

### 3. Configurar variáveis de ambiente
```bash
heroku config:set FRONTEND_URL="https://seu-frontend.vercel.app"
```

### 4. Deploy
```bash
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

### 5. Executar seed (opcional)
```bash
heroku run npm run db:seed
```

---

## 📦 Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Compilar TypeScript |
| `npm start` | Iniciar servidor de produção |
| `npm run db:push` | Sincronizar schema |
| `npm run db:seed` | Popular banco com dados |

---

## 🔗 Integrando com o Frontend

No frontend Next.js, configure a variável de ambiente:

```
NEXT_PUBLIC_API_URL="https://seu-app.herokuapp.com"
```

E use fetch para chamar a API:

```typescript
const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dias`)
const dias = await response.json()
```


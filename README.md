# projeto_final_back-II


# API de Times e Categorias

API RESTful feita com **Node.js, Express 5, TypeScript e Prisma 7**, usando **MySQL**.

## Requisitos

| Ferramenta | Versão |
| Node.js | 22 ou superior (mínimo 20.19) |
| npm | 10 ou superior |
| MySQL | MySQL 8+ |

Confira com `node -v` e `npm -v`.

## Passo a passo para rodar do zero

### 1. Clonar e instalar as dependências

```bash
git clone <url-do-repositorio>
cd api_campeonato
npm install
```

O `npm install` roda automaticamente o `prisma generate` (script `postinstall`), que cria a pasta `src/generated/prisma`. Essa pasta não vai para o Git, então ela é recriada em cada máquina.

Se a pasta não aparecer, gere manualmente:

```bash
npx prisma generate --config prisma7.config.ts
```

### 2. Subir um banco de dados

Use um MySQL que você já tenha instalado.

Se for usar um MySQL local, crie o banco antes.

Crie o banco e de acesso ao usuário que você está usando a esse banco, e certifique que o usuário e senha sejam o mesmo que usa lá no DATABASE_URL dentro do arquivo .env.

### 3. Criar o arquivo `.env`

Copie o exemplo e edite:

# Windows (PowerShell)
Copy-Item .env.example .env
```

Conteúdo do `.env`:

```env
# Porta do servidor HTTP
PORTA=3000

# development | production | test
NODE_ENV=development

# Tamanho máximo do corpo das requisições
LIMITE_CORPO=10kb

# Conexão com o banco (usuario:senha@host:porta/nome_do_banco)
DATABASE_URL="mysql://root:root@localhost:3306/campeonato"
```

> Ajuste usuário, senha, porta e nome do banco conforme o seu ambiente.
> Se a senha tiver caracteres especiais (`@`, `#`, `/`), codifique-os na URL (ex.: `@` vira `%40`).

### 4. Criar as tabelas (migrations)

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

### 5. Popular o banco com dados de exemplo (opcional)

```bash
npx prisma db seed --config prisma7.config.ts
```

Isso apaga os times existentes e cadastra 7 times de exemplo.

### 6. Iniciar o servidor

Modo desenvolvimento (reinicia ao salvar):

```bash
npm run dev
```

Se tudo deu certo, aparece no terminal:

Servidor rodando em http://localhost:3000 (development)

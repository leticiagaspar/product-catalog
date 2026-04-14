# Sistema de Compras Online

Aplicação web desenvolvida para gerenciamento e exposição de um catálogo de produtos, com separação clara entre a camada pública de visualização e a área administrativa responsável pelas operações de CRUD.

O sistema foi projetado com foco em **organização de código e integração com API REST**.

---

## Funcionalidades

### Catálogo

- Listagem de produtos
- Consulta individual de produto por ID
- Busca por nome
- Paginação

### Detalhes do Produto

- Exibição de informações técnicas:
  - Categoria
  - Peso
  - Dimensões

- Dados agregados:
  - Total de vendas
  - Média de avaliações

### Painel Administrativo

- Criação de produtos
- Atualização de dados
- Exclusão de registros
- Integração completa com API

---

## Tecnologias Utilizadas

### Frontend

- **React (Vite)**
- **TypeScript**
- **React Router DOM**
- **Axios**
- **Tailwind CSS**
- **Custom Hooks**

### Backend

- **FastAPI**
- **SQLAlchemy (ORM)**
- **Pydantic (validação e serialização)**
- **Alembic (migrações de banco)**
- **Pytest**

---

## Estrutura do Projeto (Frontend)

```text
src/
 ├── components/       # Componentes reutilizáveis
 ├── hooks/            # Lógica de negócio (integração com API)
 ├── pages/            # Páginas da aplicação
 ├── services/         # Configuração de requisições HTTP
 └── types/            # Tipagens globais
```

A estrutura segue princípios de separação de responsabilidades, facilitando manutenção e evolução do sistema.

---

## Estrutura do Projeto (Backend)

A API segue uma organização modular baseada em separação de responsabilidades.

```text
backend/
 ├── app/
 │   ├── models/        # Entidades do banco (SQLAlchemy)
 │   ├── routes/        # Endpoints da API
 │   ├── schemas.py     # Schemas Pydantic
 │   ├── database.py    # Conexão e sessão com o banco
 │   └── main.py        # Inicialização da aplicação
 ├── alembic/           # Migrações de banco
 ├── data/              # Arquivos CSV de suporte
 ├── scripts/           # Scripts utilitários (importação de dados)
 └── tests/             # Testes automatizados
```

### Organização

- **models/**
  Define as tabelas do banco de dados.

- **routes/**
  Contém os endpoints da API separados por domínio.

- **schemas.py**
  Define validação e serialização dos dados.

- **alembic/**
  Controle de versão do banco de dados.

- **scripts/**
  Scripts auxiliares para carga de dados.

---

## Execução do Projeto

### Pré-requisitos

- Node.js (>= 18)
- API backend disponível

---

```bash
git clone https://github.com/leticiagaspar/product-catalog.git
cd nome-do-repositorio
npm install
```

---

### Backend

```bash
cd backend
pip install -r requirements.txt
```

Variável de ambiente (exemplo):

```env
DATABASE_URL=sqlite:///./database.db
```

Execução:

```bash
uvicorn app.main:app --reload
```

API disponível em:

```
http://localhost:8000
```

---

### Rodando os Testes

Os testes utilizam **Pytest** com banco em memória (SQLite), garantindo isolamento e rapidez na execução.

Execução:

```bash
cd backend
pytest
```

Caso necessário (problema de import):

```bash
PYTHONPATH=. pytest
```

---

### Frontend

### Variáveis de ambiente

Crie um arquivo `.env`:

```env
VITE_API_URL=http://localhost:8000
```

### Execução

```bash
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:5173
```

---

## Próximos Passos

- Implementar autenticação (JWT)
- Proteger rotas administrativas
- Implementar filtros de busca
- Melhorar tratamento de erros

### RocketLab 2026

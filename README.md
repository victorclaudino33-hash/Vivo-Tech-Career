# Vivo Tech Career — v3.0 (arquitetura evolutiva)

Projeto educacional para organizar uma jornada de aprendizado em Dados, automação, desenvolvimento back-end e DevOps/SRE. Não é produto oficial da Telefônica/Vivo. Use somente dados fictícios e ambientes autorizados.

## Decisão técnica
- Front-end: React + TypeScript + Vite (substitui a página monolítica por componentes e tipagem).
- API Python: FastAPI para analytics, ETL e automações.
- API Java: Spring Boot 3 / Java 21 para serviços e regras de negócio corporativas.
- Dados: PostgreSQL (próxima etapa de integração das APIs).
- Identidade: Firebase Authentication opcional; não há segredo privado no navegador.
- Operação: Docker Compose, GitHub Actions (a adicionar) e Vercel para o front-end.

## Rodar localmente
Pré-requisitos: Node 20+, Python 3.12+, Java 21, Maven e Docker.

Front-end:
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

API Python:
```bash
cd backend-python
python -m venv .venv
# Windows: .venv\\Scripts\\activate | macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Documentação: http://localhost:8000/docs

API Java:
```bash
cd backend-java
mvn spring-boot:run
```
Health: http://localhost:8080/api/v1/health

Ambiente de containers:
```bash
docker compose up --build
```

## Deploy na Vercel
Importe o repositório GitHub e mantenha o `vercel.json` na raiz. Configure as variáveis `VITE_*` em Project Settings → Environment Variables e faça novo deploy. Vercel publica apenas o front-end; APIs Python/Java precisam ser hospedadas em serviços de contêiner/compute próprios. Não exponha credenciais privadas em variáveis `VITE_*`.

## Firebase
O front-end v3 ainda não está conectado ao Firebase. A próxima implementação deve inicializar Firebase a partir de `import.meta.env.VITE_FIREBASE_*`, habilitar Email/Password e usar as regras em `infra/firestore.rules`. O progresso atual do protótipo fica no localStorage do navegador. Não declarar sincronização cloud até implementar e testar a persistência autenticada.

## Rotas iniciais
- Python: `GET /health`, `POST /api/v1/analytics/summary`
- Java: `GET /api/v1/health`
- Actuator: `/actuator/health`, `/actuator/metrics`

## Próximos marcos
1. Extrair a jornada completa v2 para componentes React/TypeScript, mantendo todo o conteúdo de 180 dias.
2. Implementar autenticação Firebase e sincronização do progresso por UID.
3. Adicionar persistência PostgreSQL, migrations e testes nos serviços.
4. Integrar front-end às APIs Python e Java com estados de loading/erro.
5. Criar CI com lint, testes, build e análise de dependências.
6. Instrumentar logs, métricas, alertas, SLI/SLO, runbook e postmortem simulado.

## Estrutura
- `frontend/`: aplicação React/TypeScript.
- `backend-python/`: API para dados e automações.
- `backend-java/`: API Spring Boot.
- `infra/`: regras Firebase.
- `legacy/`: HTML v2 preservado como referência de migração.

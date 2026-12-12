# Vivo Tech Career — Academia de Evolução (v2.0)

Jornada de 180 dias:
- Dias 1–90: Dados, BI, Python, SQL, automação e fundamentos de engenharia.
- Dias 91–180: Back-end, Linux, redes, Docker, CI/CD, Cloud, observabilidade, SRE, Kubernetes e Terraform.
- Dashboard, checklists, cursos Alura, projetos, matriz de carreira e caderno técnico.
- Firebase Authentication + Cloud Firestore para sincronização entre dispositivos.

## Projeto integrador da segunda fase
**OpsPulse API**: API fictícia de indicadores operacionais com FastAPI, PostgreSQL, testes, Docker, GitHub Actions, logs, métricas, dashboard, alertas, SLI/SLO, runbook e laboratório Kubernetes/Terraform.

## Configuração Firebase
1. Crie um projeto em https://console.firebase.google.com/.
2. Adicione um app Web e copie `apiKey`, `authDomain`, `projectId` e `appId`.
3. Em Authentication, habilite E-mail/Senha.
4. Crie o Firestore Database e publique `firestore.rules`.
5. Sirva `index.html` por HTTP e preencha as configurações em Configurações.
6. Entre ou crie uma conta para sincronizar `users/{uid}/workspace/progress`.

Nunca inclua service account ou chave privada no front-end. A plataforma não é publicada automaticamente nem consulta vagas/cursos em tempo real. Confirme cursos, nomes e duração na Alura.

## Publicar na Vercel
Importe o diretório em um repositório GitHub; na Vercel use preset Other, build vazio e output `.`.

Use dados sintéticos ou autorizados. Não teste sistemas, redes ou ambientes corporativos sem autorização explícita.

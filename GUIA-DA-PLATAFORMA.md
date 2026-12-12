# Guia de configuração e uso — Vivo Tech Career

## 1. Visão geral
A Vivo Tech Career é uma academia pessoal de desenvolvimento profissional com uma jornada de 180 dias, planejada para uma rotina de aproximadamente 2 horas por dia. A primeira metade prioriza dados, BI, Python, SQL e automação. A segunda aprofunda back-end, Linux, redes, Docker, CI/CD, cloud, observabilidade, SRE, Kubernetes e Terraform.

## 2. Publicação na Vercel
1. Baixe e extraia o pacote do projeto.
2. Crie um repositório no GitHub (por exemplo, `vivo-tech-career`).
3. Envie para o repositório os arquivos `index.html`, `firestore.rules`, `README.md` e este guia. Não envie credenciais privadas.
4. Entre na Vercel e escolha **Add New → Project**.
5. Importe o repositório GitHub.
6. Configure Framework Preset como **Other**. Não informe Build Command. Use `.` como Output Directory, se a Vercel solicitar.
7. Clique em Deploy. Ao concluir, abra o domínio `*.vercel.app` gerado.
8. Cada atualização enviada ao GitHub poderá disparar um novo deploy automático.

## 3. Configurar Firebase
1. Acesse https://console.firebase.google.com/ e crie um projeto.
2. No projeto, adicione um aplicativo Web (ícone `</>`). Dê um nome, por exemplo `Vivo Tech Career`.
3. Copie os valores `apiKey`, `authDomain`, `projectId` e `appId` da configuração do aplicativo Web.
4. Em **Authentication → Sign-in method**, habilite **Email/Password**.
5. Em **Firestore Database**, crie um banco de dados. Escolha uma região adequada e conclua a criação.
6. Na área de regras do Firestore, publique o conteúdo do arquivo `firestore.rules` que acompanha o projeto.
7. Abra seu site publicado na Vercel, entre em **Configurações**, preencha os quatro campos Firebase e clique em **Salvar configuração**.
8. Clique em **Entrar / Criar conta**, crie sua conta com e-mail e senha e faça login.
9. Confira se o indicador superior mostra Firebase conectado. Marque uma atividade de teste e entre na mesma conta em outro navegador/dispositivo para verificar a sincronização.

### Regras de segurança
As regras fornecidas permitem que cada usuário autenticado leia e grave somente o próprio caminho `users/{uid}/workspace/...`. Não publique regras abertas para leitura e escrita. A configuração Web do Firebase é pública por natureza; não coloque chave privada, service account ou credenciais administrativas no HTML.

### Observação sobre a configuração
Nesta versão, os quatro valores de configuração Firebase são gravados no armazenamento local do navegador. Portanto, ao abrir a plataforma em outro navegador ou dispositivo, preencha a configuração novamente antes de entrar na conta. O progresso, depois de autenticado, é sincronizado pelo Firestore.

## 4. Roteiro de uso da plataforma

### Visão geral
É o painel inicial para acompanhar o andamento da jornada, percentual de conclusão e visão resumida do plano. Use-o para conferir sua evolução, não como substituto das atividades práticas.

### Base — 90 dias
É a primeira etapa. Siga as 12 semanas em ordem. A prioridade é construir fundamentos de lógica e Python, trabalhar com planilhas e dados, aprender SQL, modelagem e visualização, e automatizar tarefas repetitivas. Marque cada tarefa somente depois de executá-la e registre dúvidas no caderno técnico.

### Especialização — 90 dias
É a segunda etapa, também organizada em 12 semanas. Avance para APIs e back-end com Python/FastAPI, PostgreSQL, testes, Linux, redes, Git, Docker, CI/CD, cloud, logs, métricas, alertas, SLI/SLO, Kubernetes e Terraform. Não pule fundamentos para começar diretamente por Kubernetes.

### Cursos Alura
Use os cards e links como trilha de estudo. Faça o curso relacionado à semana em que está trabalhando. Confira na Alura a disponibilidade, o conteúdo e a duração atuais, pois o catálogo pode mudar. O site não importa automaticamente seu histórico da Alura.

### Projetos práticos
Transforme conteúdo em entregas demonstráveis. Comece com relatórios e automações de dados fictícios ou autorizados. Evolua para o projeto integrador OpsPulse API. Guarde código, documentação, prints sem dados sensíveis e decisões técnicas no seu GitHub pessoal.

### Carreira & vagas
Use a área para entender famílias de carreira e competências associadas a dados, desenvolvimento, QA e infraestrutura. Requisitos de vagas são referências para orientar estudos; confirme sempre se a vaga está aberta e os requisitos atualizados no portal oficial.

### Caderno técnico
Registre conceitos com suas palavras, comandos, erros encontrados, como resolveu e links úteis. Um bom registro deve permitir repetir a solução sem depender de memória ou de copiar uma resposta pronta.

### Configurações
Conecte o Firebase, entre ou saia da conta, exporte uma cópia do progresso e registre as horas de estudo. Faça exportações periódicas como backup pessoal.

## 5. Rotina sugerida
- 20 min: revisar o conteúdo anterior e as anotações.
- 50 min: assistir aula ou ler material da semana.
- 40 min: executar exercício ou projeto prático.
- 10 min: registrar o que aprendeu, dúvidas e próximo passo.

Ao final de cada semana, revise o que concluiu e tente explicar o tema sem consultar o material. Se uma semana ficar difícil, repita os exercícios antes de avançar.

## 6. Projeto integrador OpsPulse API
O OpsPulse é um laboratório didático com indicadores operacionais fictícios. A ideia é construir uma API com FastAPI e PostgreSQL, validar entradas, criar testes com pytest, empacotar com Docker e automatizar verificações com GitHub Actions. Depois, adicionar logs estruturados, métricas, health checks, dashboard, alertas, SLI/SLO, runbook e post-mortem simulado. Por último, praticar Kubernetes local e noções de Terraform.

Entregáveis sugeridos: repositório GitHub, README com arquitetura e instruções, testes executáveis, pipeline verde, documentação da API, dashboard demonstrativo, runbook e relato de uma falha simulada.

## 7. Boas práticas
- Use dados sintéticos ou explicitamente autorizados; não coloque dados de clientes, colaboradores ou informações internas da Vivo em projetos pessoais.
- Não teste redes, APIs, servidores ou sistemas corporativos sem autorização explícita.
- Não publique senhas, tokens, chaves privadas ou arquivos `.env` no GitHub.
- Faça backup/exportação do progresso periodicamente.
- A plataforma é um organizador de estudos; não valida automaticamente a conclusão de cursos nem consulta vagas em tempo real.

# Vivo Tech Career — Academia de Evolução

Aplicação web responsiva para acompanhar um plano de estudos de 90 dias, cursos Alura, projetos práticos, competências-alvo e anotações técnicas.

## O que já está implementado
- Dashboard de progresso e horas estudadas.
- Roadmap de 12 semanas com checklist.
- Catálogo inicial de cursos Alura com links oficiais.
- Projetos práticos e controle de entregas.
- Matriz de competências para Dados/BI, Automação, Back-end, QA, DevOps e SRE.
- Caderno técnico.
- Exportação de progresso em JSON.
- Firebase Authentication (e-mail/senha) e Cloud Firestore.
- Persistência local como apoio e sincronização com Firestore após login.

## Configuração Firebase
1. Crie um projeto em https://console.firebase.google.com/.
2. Adicione um app Web e copie `apiKey`, `authDomain`, `projectId` e `appId`.
3. Em Authentication > Sign-in method, habilite E-mail/Senha.
4. Crie o Firestore Database.
5. Publique as regras de `firestore.rules`.
6. Sirva `index.html` por um servidor HTTP (não abra com `file://`). Pode usar Vercel ou Firebase Hosting.
7. Na aplicação, abra Configurações, preencha os quatro campos do Firebase e salve. Depois entre ou crie sua conta.

As configurações do Firebase Web são identificadores públicos do projeto. Nunca inclua service account, chave privada ou credenciais administrativas no front-end. Proteja os dados com Authentication e regras do Firestore.

## Publicar na Vercel
- Faça upload deste diretório para um repositório GitHub.
- Importe o repositório na Vercel.
- Framework preset: Other; Build command: vazio; Output directory: `.`.
- Deploy.

## Persistência e limites da versão inicial
O progresso fica no `localStorage` até a configuração e login Firebase. Depois do login, a aplicação lê e grava o documento `users/{uid}/workspace/progress`. A configuração inicial é um MVP funcional de front-end com persistência Firebase, não inclui painel multiusuário/admin, domínio próprio, analytics, notificações ou integração automática com catálogo Alura/Gupy.

## Plano de 90 dias
A carga sugerida é 2h/dia (aprox. 14h/semana). As semanas combinam estudo e prática. A conclusão dos cursos deve ser confirmada na plataforma Alura; o checklist desta aplicação é um controle pessoal independente.

import type { Course } from '../../types/course';

export const courses: Course[] = [
  {
    id: 'python-dados-automacao',
    title: 'Python para Dados e Automação',
    subtitle: 'Da programação aos processos inteligentes',
    description:
      'Formação completa para desenvolver soluções de automação, tratamento de dados, integração de sistemas e geração de indicadores utilizando Python.',
    category: 'Python, Dados e Automação',
    level: 'Iniciante',
    workloadHours: 120,
    priority: 1,
    technologies: [
      'Python', 'Pandas', 'NumPy', 'SQL', 'Excel',
      'APIs', 'ETL', 'Power BI'
    ],
    objectives: [
      'Dominar a lógica de programação e a linguagem Python.',
      'Automatizar tarefas repetitivas e manipular arquivos.',
      'Tratar, transformar e analisar conjuntos de dados.',
      'Construir processos ETL e integrar APIs.',
      'Criar indicadores e relatórios automatizados.',
      'Desenvolver projetos de portfólio com dados fictícios.'
    ],
    prerequisites: [
      'Conhecimentos básicos de informática.',
      'Não é necessário conhecimento prévio de programação.'
    ],
    aluraUrl:
      'https://www.alura.com.br/formacao-python-data-science',
    modules: [
      {
        id: 'python-fundamentos',
        title: '01. Fundamentos da programação Python',
        description: 'Lógica, sintaxe, variáveis e estruturas fundamentais.',
        lessons: [
          {
            id: 'python-introducao',
            title: 'Introdução ao Python e ao ambiente de desenvolvimento',
            description: 'Conheça a linguagem, suas aplicações e prepare o ambiente.',
            type: 'theory',
            durationMinutes: 35,
            objectives: [
              'Entender o papel do Python na automação e nos dados.',
              'Conhecer interpretador, terminal e editor de código.',
              'Executar o primeiro programa.'
            ]
          },
          {
            id: 'python-variaveis',
            title: 'Variáveis, tipos de dados e operadores',
            description: 'Armazenamento de informações e operações básicas.',
            type: 'theory',
            durationMinutes: 45,
            objectives: [
              'Declarar variáveis.',
              'Trabalhar com int, float, str e bool.',
              'Realizar operações aritméticas e comparações.'
            ]
          },
          {
            id: 'python-condicionais',
            title: 'Estruturas condicionais e tomada de decisão',
            description: 'Aplicação de if, elif e else em regras de negócio.',
            type: 'practice',
            durationMinutes: 40,
            objectives: [
              'Construir condições compostas.',
              'Validar dados de entrada.',
              'Implementar regras de classificação.'
            ]
          },
          {
            id: 'python-repeticao',
            title: 'Laços de repetição e coleções',
            description: 'Utilização de for, while, listas, tuplas e dicionários.',
            type: 'practice',
            durationMinutes: 50,
            objectives: [
              'Percorrer coleções.',
              'Filtrar registros.',
              'Aplicar repetição em tarefas operacionais.'
            ]
          },
          {
            id: 'python-funcoes',
            title: 'Funções, parâmetros e organização do código',
            description: 'Criação de funções reutilizáveis e código organizado.',
            type: 'theory',
            durationMinutes: 50,
            objectives: [
              'Criar funções.',
              'Utilizar parâmetros e retornos.',
              'Separar responsabilidades no código.'
            ]
          }
        ]
      },
      {
        id: 'python-automacao',
        title: '02. Automação de tarefas e arquivos',
        description: 'Automatize rotinas com arquivos, planilhas e diretórios.',
        lessons: [
          {
            id: 'python-arquivos',
            title: 'Leitura e escrita de arquivos',
            description: 'Manipulação de arquivos TXT, CSV e JSON.',
            type: 'theory',
            durationMinutes: 50,
            objectives: [
              'Ler e gravar arquivos.',
              'Entender caminhos e diretórios.',
              'Tratar erros de leitura.'
            ]
          },
          {
            id: 'python-excel',
            title: 'Automação de planilhas Excel',
            description: 'Leitura, edição e geração de planilhas automatizadas.',
            type: 'practice',
            durationMinutes: 60,
            objectives: [
              'Ler planilhas.',
              'Atualizar células e abas.',
              'Gerar relatórios automaticamente.'
            ]
          },
          {
            id: 'python-os-pathlib',
            title: 'Automação de pastas e arquivos',
            description: 'Organização de documentos e processamento em lote.',
            type: 'practice',
            durationMinutes: 45,
            objectives: [
              'Manipular diretórios.',
              'Localizar arquivos por extensão.',
              'Automatizar tarefas repetitivas.'
            ]
          },
          {
            id: 'python-projeto-automacao',
            title: 'Projeto: organizador automático de relatórios',
            description: 'Construção de uma rotina completa de organização.',
            type: 'project',
            durationMinutes: 120,
            objectives: [
              'Processar arquivos em lote.',
              'Aplicar regras de organização.',
              'Registrar resultados e erros.'
            ]
          }
        ]
      },
      {
        id: 'python-dados',
        title: '03. Análise e tratamento de dados',
        description: 'Transformação de dados brutos em informação confiável.',
        lessons: [
          {
            id: 'python-pandas',
            title: 'Pandas: Series, DataFrames e operações',
            description: 'Estruturas fundamentais para análise de dados.',
            type: 'theory',
            durationMinutes: 60,
            objectives: [
              'Criar DataFrames.',
              'Selecionar e filtrar registros.',
              'Agrupar e resumir informações.'
            ]
          },
          {
            id: 'python-limpeza',
            title: 'Limpeza e qualidade de dados',
            description: 'Tratamento de ausências, duplicidades e inconsistências.',
            type: 'practice',
            durationMinutes: 60,
            objectives: [
              'Identificar dados ausentes.',
              'Tratar duplicidades.',
              'Documentar regras de qualidade.'
            ]
          },
          {
            id: 'python-analise',
            title: 'Análise exploratória e indicadores',
            description: 'Estatísticas descritivas e interpretação de resultados.',
            type: 'practice',
            durationMinutes: 60,
            objectives: [
              'Calcular métricas.',
              'Identificar padrões.',
              'Interpretar indicadores operacionais.'
            ]
          },
          {
            id: 'python-projeto-dados',
            title: 'Projeto: análise de produtividade operacional',
            description: 'Análise de uma base fictícia de ordens de serviço.',
            type: 'project',
            durationMinutes: 150,
            objectives: [
              'Preparar uma base de dados.',
              'Calcular volume, prazo e produtividade.',
              'Produzir conclusões documentadas.'
            ]
          }
        ]
      },
      {
        id: 'python-sql-etl',
        title: '04. SQL, APIs e processos ETL',
        description: 'Integração, extração e persistência de dados.',
        lessons: [
          {
            id: 'python-sql',
            title: 'SQL para análise de dados',
            description: 'SELECT, WHERE, JOIN, GROUP BY e agregações.',
            type: 'theory',
            durationMinutes: 70,
            objectives: [
              'Consultar bancos relacionais.',
              'Relacionar tabelas.',
              'Construir consultas analíticas.'
            ]
          },
          {
            id: 'python-api',
            title: 'Consumo de APIs com Python',
            description: 'Requisições HTTP, JSON, parâmetros e tratamento de erros.',
            type: 'practice',
            durationMinutes: 60,
            objectives: [
              'Entender REST e HTTP.',
              'Consumir endpoints.',
              'Tratar respostas e falhas.'
            ]
          },
          {
            id: 'python-etl',
            title: 'ETL: extração, transformação e carga',
            description: 'Construção de pipelines de dados reproduzíveis.',
            type: 'theory',
            durationMinutes: 75,
            objectives: [
              'Definir etapas de um pipeline.',
              'Transformar dados.',
              'Carregar resultados em destino estruturado.'
            ]
          }
        ]
      },
      {
        id: 'python-projeto-final',
        title: '05. Projeto integrador e avaliação',
        description: 'Consolidação dos conhecimentos em uma solução completa.',
        lessons: [
          {
            id: 'python-desafio-final',
            title: 'Desafio: pipeline de indicadores operacionais',
            description: 'Projeto final com dados fictícios, automação e análise.',
            type: 'project',
            durationMinutes: 240,
            objectives: [
              'Construir um fluxo de dados completo.',
              'Automatizar o processamento.',
              'Gerar indicadores e relatório final.'
            ]
          },
          {
            id: 'python-avaliacao',
            title: 'Avaliação final da formação',
            description: 'Verificação dos conhecimentos e conceitos da formação.',
            type: 'assessment',
            durationMinutes: 45,
            objectives: [
              'Demonstrar domínio dos fundamentos.',
              'Interpretar problemas de dados.',
              'Escolher soluções técnicas adequadas.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'java-backend',
    title: 'Desenvolvimento Back-end com Java',
    subtitle: 'Da orientação a objetos às APIs corporativas',
    description:
      'Formação para construir aplicações back-end robustas com Java, Spring Boot, persistência de dados, segurança e testes.',
    category: 'Back-end Java',
    level: 'Iniciante',
    workloadHours: 150,
    priority: 2,
    technologies: [
      'Java', 'POO', 'Collections', 'Maven',
      'Spring Boot', 'JPA', 'PostgreSQL', 'JUnit'
    ],
    objectives: [
      'Dominar sintaxe e fundamentos da linguagem Java.',
      'Aplicar orientação a objetos e boas práticas.',
      'Desenvolver APIs REST com Spring Boot.',
      'Persistir dados com JPA e PostgreSQL.',
      'Implementar validação, segurança e testes.'
    ],
    prerequisites: [
      'Lógica de programação recomendada.',
      'Conhecimentos básicos de terminal e Git.'
    ],
    aluraUrl: 'https://www.alura.com.br/cursos-online-programacao/java',
    modules: [
      {
        id: 'java-fundamentos',
        title: '01. Fundamentos de Java',
        description: 'Sintaxe, tipos, controle de fluxo e métodos.',
        lessons: [
          {
            id: 'java-introducao',
            title: 'JDK, JVM e primeiro programa',
            description: 'Entenda o ecossistema Java e execute sua primeira aplicação.',
            type: 'theory',
            durationMinutes: 45,
            objectives: ['Diferenciar JDK e JVM.', 'Compilar e executar código.', 'Conhecer a estrutura de uma aplicação.']
          },
          {
            id: 'java-tipos',
            title: 'Tipos, variáveis e operadores',
            description: 'Sistema de tipos e operações da linguagem.',
            type: 'theory',
            durationMinutes: 50,
            objectives: ['Declarar variáveis.', 'Compreender tipos primitivos.', 'Aplicar conversões e operadores.']
          },
          {
            id: 'java-controle',
            title: 'Condicionais, laços e métodos',
            description: 'Construção de algoritmos com Java.',
            type: 'practice',
            durationMinutes: 60,
            objectives: ['Utilizar condicionais.', 'Construir laços.', 'Criar métodos reutilizáveis.']
          }
        ]
      },
      {
        id: 'java-poo',
        title: '02. Orientação a objetos',
        description: 'Modelagem de domínio e princípios de orientação a objetos.',
        lessons: [
          {
            id: 'java-classes',
            title: 'Classes, objetos, atributos e métodos',
            description: 'Representação de entidades usando classes.',
            type: 'theory',
            durationMinutes: 60,
            objectives: ['Criar classes.', 'Instanciar objetos.', 'Definir atributos e comportamentos.']
          },
          {
            id: 'java-encapsulamento',
            title: 'Encapsulamento, herança e polimorfismo',
            description: 'Princípios fundamentais de modelagem orientada a objetos.',
            type: 'theory',
            durationMinutes: 75,
            objectives: ['Aplicar encapsulamento.', 'Compreender herança.', 'Utilizar polimorfismo.']
          },
          {
            id: 'java-collections',
            title: 'Collections, Generics e Streams',
            description: 'Manipulação eficiente de coleções.',
            type: 'practice',
            durationMinutes: 75,
            objectives: ['Utilizar List e Map.', 'Aplicar Generics.', 'Transformar coleções com Streams.']
          }
        ]
      },
      {
        id: 'java-spring',
        title: '03. Spring Boot e APIs REST',
        description: 'Construção de serviços web com arquitetura em camadas.',
        lessons: [
          {
            id: 'spring-introducao',
            title: 'Ecossistema Spring e injeção de dependências',
            description: 'Contexto, beans e inversão de controle.',
            type: 'theory',
            durationMinutes: 60,
            objectives: ['Conhecer o Spring.', 'Entender IoC.', 'Aplicar injeção de dependências.']
          },
          {
            id: 'spring-rest',
            title: 'Controllers, endpoints e HTTP',
            description: 'Construção de endpoints REST.',
            type: 'practice',
            durationMinutes: 75,
            objectives: ['Criar controllers.', 'Mapear verbos HTTP.', 'Definir códigos de resposta.']
          },
          {
            id: 'spring-validacao',
            title: 'Validação e tratamento de exceções',
            description: 'Proteção da entrada e respostas consistentes.',
            type: 'practice',
            durationMinutes: 60,
            objectives: ['Validar DTOs.', 'Tratar exceções.', 'Padronizar respostas.']
          }
        ]
      },
      {
        id: 'java-persistencia',
        title: '04. Banco de dados e testes',
        description: 'Persistência relacional e qualidade de software.',
        lessons: [
          {
            id: 'java-jpa',
            title: 'JPA, Hibernate e mapeamento de entidades',
            description: 'Persistência de objetos em bancos relacionais.',
            type: 'theory',
            durationMinutes: 75,
            objectives: ['Mapear entidades.', 'Definir relacionamentos.', 'Compreender o ciclo de persistência.']
          },
          {
            id: 'java-postgres',
            title: 'Integração com PostgreSQL',
            description: 'Configuração de banco e operações CRUD.',
            type: 'practice',
            durationMinutes: 60,
            objectives: ['Configurar conexão.', 'Executar operações CRUD.', 'Compreender transações.']
          },
          {
            id: 'java-testes',
            title: 'Testes unitários e de integração',
            description: 'JUnit, Mockito e validação de comportamento.',
            type: 'practice',
            durationMinutes: 75,
            objectives: ['Escrever testes.', 'Utilizar mocks.', 'Validar endpoints.']
          },
          {
            id: 'java-projeto-final',
            title: 'Projeto: API de gestão de serviços',
            description: 'Construção de uma API com camadas, banco e testes.',
            type: 'project',
            durationMinutes: 240,
            objectives: ['Modelar o domínio.', 'Construir endpoints.', 'Persistir dados e testar regras.']
          }
        ]
      }
    ]
  },
  {
    id: 'cloud-devops-sre',
    title: 'Cloud, DevOps e SRE',
    subtitle: 'Infraestrutura, entrega contínua e confiabilidade',
    description:
      'Formação para compreender infraestrutura, automação de deploy, containers, monitoramento e confiabilidade de sistemas.',
    category: 'Cloud, DevOps e SRE',
    level: 'Intermediário',
    workloadHours: 100,
    priority: 3,
    technologies: [
      'Linux', 'Redes', 'Git', 'Docker',
      'CI/CD', 'Cloud', 'Grafana', 'Prometheus'
    ],
    objectives: [
      'Administrar ambientes Linux.',
      'Compreender redes e comunicação entre serviços.',
      'Empacotar aplicações com Docker.',
      'Automatizar integração e entrega contínua.',
      'Monitorar aplicações e definir indicadores de confiabilidade.'
    ],
    prerequisites: [
      'Conhecimentos básicos de programação.',
      'Familiaridade com terminal e Git.'
    ],
    modules: [
      {
        id: 'devops-fundamentos',
        title: '01. Linux, redes e Git',
        description: 'Fundamentos de infraestrutura e colaboração.',
        lessons: [
          {
            id: 'linux-terminal',
            title: 'Linux e linha de comando',
            description: 'Arquivos, permissões, processos e serviços.',
            type: 'theory',
            durationMinutes: 60,
            objectives: ['Navegar no terminal.', 'Gerenciar permissões.', 'Inspecionar processos.']
          },
          {
            id: 'redes-fundamentos',
            title: 'Redes, DNS, TCP e HTTP',
            description: 'Fundamentos da comunicação entre aplicações.',
            type: 'theory',
            durationMinutes: 75,
            objectives: ['Compreender DNS.', 'Diferenciar TCP e HTTP.', 'Investigar conectividade.']
          },
          {
            id: 'git-colaboracao',
            title: 'Git e fluxo de colaboração',
            description: 'Branches, commits, pull requests e revisão.',
            type: 'practice',
            durationMinutes: 60,
            objectives: ['Gerenciar branches.', 'Criar commits.', 'Trabalhar com pull requests.']
          }
        ]
      },
      {
        id: 'devops-containers',
        title: '02. Containers e CI/CD',
        description: 'Empacotamento e automação de entrega.',
        lessons: [
          {
            id: 'docker-fundamentos',
            title: 'Docker: imagens e containers',
            description: 'Conceitos e execução de aplicações isoladas.',
            type: 'theory',
            durationMinutes: 60,
            objectives: ['Diferenciar imagem e container.', 'Criar Dockerfiles.', 'Executar containers.']
          },
          {
            id: 'docker-compose',
            title: 'Docker Compose e serviços integrados',
            description: 'Orquestração local de múltiplos serviços.',
            type: 'practice',
            durationMinutes: 60,
            objectives: ['Definir serviços.', 'Configurar redes.', 'Persistir dados em volumes.']
          },
          {
            id: 'cicd-pipeline',
            title: 'CI/CD com GitHub Actions',
            description: 'Automação de build, testes e deploy.',
            type: 'practice',
            durationMinutes: 75,
            objectives: ['Criar workflows.', 'Executar testes automatizados.', 'Publicar artefatos.']
          }
        ]
      },
      {
        id: 'devops-observabilidade',
        title: '03. Observabilidade e SRE',
        description: 'Métricas, logs, alertas e confiabilidade.',
        lessons: [
          {
            id: 'observabilidade',
            title: 'Logs, métricas e traces',
            description: 'Os três pilares da observabilidade.',
            type: 'theory',
            durationMinutes: 75,
            objectives: ['Diferenciar sinais.', 'Interpretar métricas.', 'Investigar falhas.']
          },
          {
            id: 'slo-sli',
            title: 'SLI, SLO e SLA',
            description: 'Indicadores e objetivos de nível de serviço.',
            type: 'theory',
            durationMinutes: 60,
            objectives: ['Definir SLIs.', 'Estabelecer SLOs.', 'Entender error budgets.']
          },
          {
            id: 'projeto-sre',
            title: 'Projeto: monitoramento de uma aplicação',
            description: 'Painel, alertas e runbook para um serviço fictício.',
            type: 'project',
            durationMinutes: 150,
            objectives: ['Definir métricas.', 'Criar alertas.', 'Documentar resposta a incidentes.']
          }
        ]
      }
    ]
  }
];

export const getCourseById = (id: string) =>
  courses.find((course) => course.id === id);

export const getTotalLessons = (course: Course) =>
  course.modules.reduce(
    (total, module) => total + module.lessons.length,
    0
  );

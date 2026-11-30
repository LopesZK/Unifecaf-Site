export const HERO_CAMPUS_IMAGE = '/src/assets/images/hero_fecaf_campus_1796035789444.jpg';
export const TECH_LAB_IMAGE = '/src/assets/images/fecaf_tech_lab_1796035789910.jpg';
export const LIBRARY_STUDY_IMAGE = '/src/assets/images/fecaf_library_study_1796035791251.jpg';
export const AUDITORIUM_IMAGE = '/src/assets/images/news_academic_auditorium_1796035790355.jpg';
export const CAREER_WORKSHOP_IMAGE = '/src/assets/images/news_career_workshop_1796035791846.jpg';

export const COURSES = [
  {
    id: 'ads',
    title: 'Análise e Desenvolvimento de Sistemas',
    area: 'Tecnologia',
    degree: 'Tecnólogo',
    modalities: ['Presencial', 'Semipresencial', 'EAD'],
    durationSemesters: 5,
    monthlyEstimate: 349,
    coordinator: 'Prof. Me. Ricardo Alencar',
    summary:
      'Formação focada em engenharia de software, arquitetura web, bancos de dados e desenvolvimento ágil com projetos aplicados em nuvem.',
    curriculumHighlights: [
      'Algoritmos, Estruturas de Dados e Lógica de Programação',
      'Desenvolvimento Web Front-End e APIs RESTful',
      'Modelagem de Banco de Dados Relacionais e NoSQL',
      'Computação em Nuvem, DevOps e Segurança de Aplicações',
    ],
    careerPaths: [
      'Desenvolvedor Full-Stack',
      'Analista de Sistemas',
      'Engenheiro de Software Júnior',
    ],
    featured: true,
  },
  {
    id: 'cc',
    title: 'Ciência da Computação',
    area: 'Tecnologia',
    degree: 'Bacharelado',
    modalities: ['Presencial', 'Semipresencial'],
    durationSemesters: 8,
    monthlyEstimate: 589,
    coordinator: 'Profa. Dra. Helena Vasconcelos',
    summary:
      'Base sólida em matemática computacional, inteligência artificial, sistemas distribuídos e pesquisa aplicada em inovação tecnológica.',
    curriculumHighlights: [
      'Arquitetura de Computadores e Sistemas Operacionais',
      'Inteligência Artificial e Aprendizado de Máquina',
      'Engenharia de Software e Qualidade de Código',
      'Redes de Computadores e Cibersegurança',
    ],
    careerPaths: [
      'Engenheiro de Dados',
      'Pesquisador em IA Aplicada',
      'Arquiteto de Software',
    ],
  },
  {
    id: 'cd',
    title: 'Ciência de Dados e Inteligência Artificial',
    area: 'Tecnologia',
    degree: 'Tecnólogo',
    modalities: ['EAD', 'Semipresencial'],
    durationSemesters: 5,
    monthlyEstimate: 329,
    coordinator: 'Prof. Me. Ricardo Alencar',
    summary:
      'Capacitação para coletar, tratar e modelar grandes volumes de dados, apoiando decisões estratégicas com estatística e machine learning.',
    curriculumHighlights: [
      'Programação em Python para Análise de Dados',
      'Estatística Aplicada e Visualização Executiva',
      'Modelos Preditivos e Processamento de Linguagem Natural',
      'Governança e Ética no Uso de Dados',
    ],
    careerPaths: [
      'Cientista de Dados',
      'Analista de Business Intelligence',
      'Especialista em Automação Analítica',
    ],
  },
  {
    id: 'adm',
    title: 'Administração',
    area: 'Gestão e Negócios',
    degree: 'Bacharelado',
    modalities: ['Presencial', 'Semipresencial', 'EAD'],
    durationSemesters: 8,
    monthlyEstimate: 389,
    coordinator: 'Prof. Me. Eduardo Ferreira',
    summary:
      'Visão estratégica de finanças, operações, gestão de pessoas e empreendedorismo para liderar organizações públicas e privadas.',
    curriculumHighlights: [
      'Planejamento Estratégico e Gestão Organizacional',
      'Finanças Corporativas e Controladoria',
      'Gestão de Operações, Logística e Cadeia de Suprimentos',
      'Liderança, Cultura e Gestão de Pessoas',
    ],
    careerPaths: [
      'Analista Financeiro e Estratégico',
      'Coordenador de Operações',
      'Consultor Empresarial',
    ],
    featured: true,
  },
  {
    id: 'mkt',
    title: 'Marketing Digital e Estratégia',
    area: 'Gestão e Negócios',
    degree: 'Tecnólogo',
    modalities: ['EAD', 'Semipresencial'],
    durationSemesters: 4,
    monthlyEstimate: 289,
    coordinator: 'Profa. Esp. Camila Nogueira',
    summary:
      'Planejamento de campanhas multicanal, análise de métricas de conversão, posicionamento de marca e produção de conteúdo orientado a resultados.',
    curriculumHighlights: [
      'Comportamento do Consumidor e Pesquisa de Mercado',
      'SEO, Mídia Paga e Métricas de Performance',
      'Gestão de Marca e Comunicação Integrada',
      'CRM, Funis de Aquisição e E-commerce',
    ],
    careerPaths: [
      'Analista de Marketing de Performance',
      'Gestor de Tráfego e Aquisição',
      'Estrategista de Conteúdo Digital',
    ],
  },
  {
    id: 'ccont',
    title: 'Ciências Contábeis',
    area: 'Gestão e Negócios',
    degree: 'Bacharelado',
    modalities: ['Presencial', 'EAD'],
    durationSemesters: 8,
    monthlyEstimate: 369,
    coordinator: 'Prof. Me. Eduardo Ferreira',
    summary:
      'Formação técnica e gerencial em contabilidade tributária, auditoria, perícia e análise de demonstrações financeiras.',
    curriculumHighlights: [
      'Contabilidade Geral, Societária e Gerencial',
      'Planejamento Tributário e Legislação Fiscal',
      'Auditoria Independente e Perícia Contábil',
      'Sistemas Contábeis Digitais e SPED',
    ],
    careerPaths: [
      'Auditor Contábil',
      'Analista Fiscal e Tributário',
      'Controller Financeiro',
    ],
  },
  {
    id: 'enf',
    title: 'Enfermagem',
    area: 'Saúde e Bem-Estar',
    degree: 'Bacharelado',
    modalities: ['Presencial', 'Semipresencial'],
    durationSemesters: 10,
    monthlyEstimate: 649,
    coordinator: 'Profa. Dra. Mariana Duarte',
    summary:
      'Formação humanizada com estágios supervisionados desde os ciclos intermediários, laboratórios de anatomia e simulação clínica realística.',
    curriculumHighlights: [
      'Anatomia, Fisiologia Humana e Farmacologia Aplicada',
      'Saúde Coletiva e Atenção Primária',
      'Urgência, Emergência e Cuidados Intensivos',
      'Estágio Supervisionado em Unidades Hospitalares Parceiras',
    ],
    careerPaths: [
      'Enfermeiro Hospitalar e Clínico',
      'Gestor em Saúde Pública',
      'Enfermeiro do Trabalho',
    ],
    featured: true,
  },
  {
    id: 'psico',
    title: 'Psicologia',
    area: 'Saúde e Bem-Estar',
    degree: 'Bacharelado',
    modalities: ['Presencial'],
    durationSemesters: 10,
    monthlyEstimate: 679,
    coordinator: 'Profa. Me. Beatriz Mendes',
    summary:
      'Estudo aprofundado das abordagens clínicas, organizacionais e escolares, com atendimentos orientados na clínica-escola da FECAF.',
    curriculumHighlights: [
      'Bases Biológicas e Neuropsicologia',
      'Teorias Psicoterápicas e Avaliação Psicológica',
      'Psicologia Organizacional e do Trabalho',
      'Prática Clínica Supervisionada na Clínica-Escola',
    ],
    careerPaths: [
      'Psicólogo Clínico',
      'Especialista em Desenvolvimento Humano e RH',
      'Psicólogo Escolar e Institucional',
    ],
  },
  {
    id: 'dir',
    title: 'Direito',
    area: 'Direito e Humanas',
    degree: 'Bacharelado',
    modalities: ['Presencial'],
    durationSemesters: 10,
    monthlyEstimate: 659,
    coordinator: 'Prof. Dr. Marcos Vinícius Rocha',
    summary:
      'Preparação jurídica sólida para advocacia, magistratura e setor público, com Núcleo de Prática Jurídica e júris simulados.',
    curriculumHighlights: [
      'Direito Constitucional, Civil e Penal',
      'Direito Digital, Proteção de Dados e Inovação',
      'Prática Processual Civil e Trabalhista',
      'Mediação, Arbitragem e Atendimento Comunitário no NPJ',
    ],
    careerPaths: [
      'Advogado Corporativo ou Contencioso',
      'Consultor Jurídico e Compliance',
      'Carreiras Públicas e Magistratura',
    ],
  },
  {
    id: 'ped',
    title: 'Pedagogia',
    area: 'Direito e Humanas',
    degree: 'Licenciatura',
    modalities: ['Presencial', 'Semipresencial', 'EAD'],
    durationSemesters: 8,
    monthlyEstimate: 269,
    coordinator: 'Profa. Me. Renata Silveira',
    summary:
      'Formação de educadores preparados para alfabetização, gestão escolar, educação inclusiva e metodologias de ensino contemporâneas.',
    curriculumHighlights: [
      'Didática, Currículo e Alfabetização',
      'Educação Inclusiva e Libras',
      'Gestão Escolar e Coordenação Pedagógica',
      'Tecnologias Educacionais e Estágio Supervisionado',
    ],
    careerPaths: [
      'Professor da Educação Infantil e Fundamental',
      'Coordenador Pedagógico',
      'Pedagogo Empresarial',
    ],
  },
];

export const NEWS_ARTICLES = [
  {
    id: 'simposio-tecnologia-2026',
    title:
      'FECAF realiza 7ª edição do Simpósio de Tecnologia e Inovação Aplicada no campus Taboão da Serra',
    category: 'Eventos',
    publishedAt: '24 Nov 2026',
    readTimeMinutes: 4,
    author: 'Assessoria Acadêmica FECAF',
    excerpt:
      'Durante três dias, estudantes de tecnologia e gestão apresentaram soluções desenvolvidas em parceria com empresas da região metropolitana de São Paulo.',
    image: AUDITORIUM_IMAGE,
    imageAlt:
      'Auditório acadêmico da FECAF durante palestra no Simpósio de Tecnologia',
    featured: true,
    body: [
      'O auditório principal da FECAF recebeu mais de 600 estudantes, docentes e lideranças de tecnologia durante a 7ª edição do Simpósio de Tecnologia e Inovação Aplicada, realizado nesta última semana de novembro.',
      'A programação reuniu painéis sobre engenharia de software sustentável, governança de inteligência artificial e infraestrutura em nuvem, além de uma mostra com 28 projetos integradores desenvolvidos por alunos do 2º ao 5º semestre.',
      'Segundo a coordenação da área de Tecnologia, o formato do simpósio reforça o compromisso institucional de aproximar a sala de aula das demandas reais de engenharia e produto vividas pelo mercado brasileiro.',
      'As apresentações finalistas seguem agora para avaliação da banca de empresas parceiras, que oferecerá mentorias técnicas e vagas de estágio remunerado para o primeiro semestre letivo de 2027.',
    ],
  },
  {
    id: 'feira-carreiras-estagios',
    title:
      'Feira de Carreiras conecta mais de 450 alunos a programas de estágio e trainee',
    category: 'Carreira',
    publishedAt: '18 Nov 2026',
    readTimeMinutes: 3,
    author: 'Núcleo de Empregabilidade',
    excerpt:
      'Recrutadores de tecnologia, saúde e finanças realizaram entrevistas rápidas, revisão de currículos e oficinas práticas ao longo de todo o dia.',
    image: CAREER_WORKSHOP_IMAGE,
    imageAlt:
      'Estudantes e mentores em oficina de carreira no átrio do campus FECAF',
    body: [
      'O átrio central do campus recebeu nesta terça-feira 34 empresas parceiras para a Feira de Carreiras FECAF 2026, gerando mais de 450 conexões diretas entre estudantes e equipes de recrutamento.',
      'Além dos estandes de apresentação de vagas, os participantes contaram com mesas de mentoria individual para análise de portfólio, simulação de entrevistas comportamentais e orientação sobre transição de carreira.',
      'Para os cursos de Administração, Análise e Desenvolvimento de Sistemas e Enfermagem, foram abertas turmas específicas de preparação para processos seletivos de verão.',
    ],
  },
  {
    id: 'laboratorios-computacao-expansao',
    title:
      'Novos laboratórios de computação ampliam capacidade prática para turmas de 2027',
    category: 'Institucional',
    publishedAt: '11 Nov 2026',
    readTimeMinutes: 3,
    author: 'Diretoria de Infraestrutura',
    excerpt:
      'Espaço conta com 90 estações de alto desempenho, rede dedicada para projetos em nuvem e áreas de colaboração ágil para squads estudantis.',
    image: TECH_LAB_IMAGE,
    imageAlt:
      'Estudantes colaborando em novo laboratório de computação da FECAF',
    body: [
      'A FECAF concluiu a ampliação do bloco de inovação tecnológica com dois novos laboratórios equipados com 90 estações de trabalho de alto desempenho e monitores duplos.',
      'Os ambientes foram projetados no modelo de mesas colaborativas, permitindo que equipes multidisciplinares trabalhem em sprints semanais com suporte direto dos professores orientadores.',
      'Os laboratórios estarão disponíveis tanto para aulas regulares quanto para horários estendidos de estudo autônomo durante os turnos da manhã, tarde e noite.',
    ],
  },
  {
    id: 'biblioteca-horario-estendido',
    title:
      'Biblioteca Central adota horário estendido para semana de avaliações finais',
    category: 'Acadêmico',
    publishedAt: '05 Nov 2026',
    readTimeMinutes: 2,
    author: 'Coordenação Pedagógica',
    excerpt:
      'Estudantes terão acesso às salas de estudo em grupo e ao acervo físico até as 22h30 de segunda a sexta-feira, além de plantão aos sábados.',
    image: LIBRARY_STUDY_IMAGE,
    imageAlt:
      'Estudantes estudando em mesas de madeira na Biblioteca Central da FECAF',
    body: [
      'Para apoiar a reta final do semestre letivo, a Biblioteca Central da FECAF funcionará em regime ampliado entre os dias 2 e 18 de dezembro.',
      'De segunda a sexta-feira, o espaço permanecerá aberto das 07h30 às 22h30, com reserva simplificada das salas de estudo em grupo na recepção.',
      'O acervo digital permanece acessível 24 horas por dia pelo Portal do Aluno, reunindo mais de 14 mil títulos técnicos, periódicos científicos e normas ABNT atualizadas.',
    ],
  },
  {
    id: 'vestibular-bolsas-2027',
    title:
      'Abertas as inscrições para o Processo Seletivo 2027 com bolsas por desempenho',
    category: 'Institucional',
    publishedAt: '28 Out 2026',
    readTimeMinutes: 3,
    author: 'Secretaria Acadêmica',
    excerpt:
      'Candidatos podem ingressar via prova online, nota do ENEM ou segunda graduação com condições especiais nas mensalidades.',
    body: [
      'Estão abertas as inscrições para o Processo Seletivo 2027 da FECAF em todas as modalidades: Presencial, Semipresencial e Ensino Digital (EAD).',
      'Os candidatos podem optar pela redação online agendada ou utilizar a pontuação obtida nas últimas edições do ENEM para concorrer a bolsas parciais de estudo válidas durante todo o curso.',
      'Dúvidas sobre documentação, transferência externa e aproveitamento de disciplinas podem ser enviadas diretamente pelo formulário de atendimento na página de Contato.',
    ],
  },
  {
    id: 'clinica-escola-atendimento',
    title:
      'Clínica-Escola de Saúde ultrapassa 3 mil atendimentos gratuitos à comunidade',
    category: 'Acadêmico',
    publishedAt: '19 Out 2026',
    readTimeMinutes: 3,
    author: 'Coordenação de Saúde',
    excerpt:
      'Projeto de extensão reúne docentes e acadêmicos de Psicologia e Enfermagem em ações preventivas e acompanhamento contínuo em Taboão da Serra.',
    body: [
      'A Clínica-Escola da FECAF alcançou a marca de 3.200 atendimentos gratuitos prestados a moradores de Taboão da Serra e municípios vizinhos ao longo do ano de 2026.',
      'As atividades integram a formação prática supervisionada dos cursos da área de Saúde e Bem-Estar, fortalecendo a responsabilidade social da instituição.',
      'Novos agendamentos comunitários seguem abertos mediante triagem presencial na unidade de atendimento do campus.',
    ],
  },
];

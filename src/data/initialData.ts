import { 
  Student, 
  PhysicalAssessment, 
  WorkoutPlan, 
  ExerciseItem, 
  FinanceRecord, 
  StudentPayment, 
  TrainingPlan, 
  StudentGoal, 
  QuickNote, 
  StudentCheckIn, 
  MessageTemplate, 
  MessageHistoryItem, 
  Appointment,
  AnamnesisQuestionItem
} from '../types';

export const STANDARD_ANAMNESIS_QUESTIONS: AnamnesisQuestionItem[] = [
  { id: 1, question: "Pratica atividade física regularmente no momento?", answer: false },
  { id: 2, question: "Possui histórico de cirurgias ou fraturas ósseas?", answer: false },
  { id: 3, question: "Tem problemas cardíacos, arritmia ou pressão alta?", answer: false },
  { id: 4, question: "Sente dores frequentes nas articulações (joelho, ombro, coluna)?", answer: false },
  { id: 5, question: "Tem diabetes ou histórico direto na família?", answer: false },
  { id: 6, question: "Faz uso contínuo de algum medicamento?", answer: false },
  { id: 7, question: "É fumante ou ex-fumante recente?", answer: false },
  { id: 8, question: "Já teve tonturas, náuseas ou desmaios durante exercícios?", answer: false },
  { id: 9, question: "Possui diagnóstico de hérnia de disco ou desvio grave na coluna?", answer: false },
  { id: 10, question: "Tem alguma restrição médica para exercícios de alta intensidade?", answer: false },
  { id: 11, question: "Segue acompanhamento nutricional orientado por nutricionista?", answer: false },
  { id: 12, question: "Dorme em média de 7 a 8 horas de sono restaurador por noite?", answer: true },
  { id: 13, question: "Nível de estresse diário na rotina é de moderado a alto?", answer: false },
  { id: 14, question: "Possui alergias ou problemas respiratórios (asma, bronquite)?", answer: false },
  { id: 15, question: "Consome bebidas alcoólicas com frequência semanal?", answer: false },
  { id: 16, question: "Já realizou cirurgia plástica, bariátrica ou ortopédica recente?", answer: false },
  { id: 17, question: "Faz uso diário de suplementos alimentares (Creatina, Whey, etc.)?", answer: false }
];

export const INITIAL_PLANS: TrainingPlan[] = [
  {
    id: 'plan-1',
    name: 'Plano Personal VIP 3x/sem',
    price: 980.00,
    durationMonths: 1,
    description: 'Atendimento presencial 3x por semana com periodização e acompanhamento nutricional básico.',
    features: ['3 treinos presenciais por semana', 'Avaliação física mensal completa', 'Ficha no app personalizada', 'Suporte WhatsApp 24/7']
  },
  {
    id: 'plan-2',
    name: 'Plano Consultoria Online Gold',
    price: 350.00,
    durationMonths: 3,
    description: 'Periodização avançada para treino autônomo com correção de movimentos por vídeo.',
    features: ['Planilhas de treino A/B/C/D', 'Análise postural remota', 'Feedback semanal em vídeo', 'Tira-dúvidas direto no WhatsApp']
  },
  {
    id: 'plan-3',
    name: 'Plano Semestral Performance',
    price: 4800.00,
    durationMonths: 6,
    description: 'Programa completo com foco em hipertrofia extrema ou emagrecimento acelerado.',
    features: ['Aulas 4x por semana', 'Bioimpedância quinzenal', 'Ajuste de volume quinzenal', 'Kit exclusivo NM Trainer']
  },
  {
    id: 'plan-4',
    name: 'Plano Mensal Flex 2x/sem',
    price: 650.00,
    durationMonths: 1,
    description: 'Ideal para manutenção da saúde e fortalecimento postural.',
    features: ['2 treinos presenciais por semana', 'Reavaliação a cada 45 dias', 'Fichas personalizadas']
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-1',
    name: 'Gabriel Albuquerque',
    age: 29,
    gender: 'M',
    city: 'São Paulo',
    region: 'Zona Sul - Moema',
    gym: 'SmartFit Moema / Academia Bio Ritmo',
    goal: 'Hipertrofia muscular com foco em ombros e dorsais, redução de gordura visceral.',
    phone: '11987654321',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    createdAt: '2026-06-10',
    active: true,
    planId: 'plan-1',
    planName: 'Plano Personal VIP 3x/sem'
  },
  {
    id: 'std-2',
    name: 'Camila Rodrigues',
    age: 26,
    gender: 'F',
    city: 'São Paulo',
    region: 'Jardins',
    gym: 'Bodytech Iguatemi',
    goal: 'Definição corporal (%BF de 23% para 17%) e fortalecimento para corrida de 10km.',
    phone: '11991234567',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    createdAt: '2026-07-02',
    active: true,
    planId: 'plan-2',
    planName: 'Plano Consultoria Online Gold'
  },
  {
    id: 'std-3',
    name: 'Lucas Mendes',
    age: 34,
    gender: 'M',
    city: 'São Paulo',
    region: 'Pinheiros',
    gym: 'Reebok Sports Club',
    goal: 'Ganho de força no supino e agachamento, melhora da postura de trabalho home office.',
    phone: '11977778888',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    createdAt: '2026-05-15',
    active: true,
    planId: 'plan-3',
    planName: 'Plano Semestral Performance'
  },
  {
    id: 'std-4',
    name: 'Beatriz Lima',
    age: 31,
    gender: 'F',
    city: 'São Paulo',
    region: 'Vila Mariana',
    gym: 'Academia Companhia Athletica',
    goal: 'Emagrecimento pós-gestação e alívio de dores lombares.',
    phone: '11988889999',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    createdAt: '2026-07-20',
    active: true,
    planId: 'plan-4',
    planName: 'Plano Mensal Flex 2x/sem'
  }
];

export const INITIAL_ASSESSMENTS: PhysicalAssessment[] = [
  {
    id: 'eval-1-old',
    studentId: 'std-1',
    studentName: 'Gabriel Albuquerque',
    date: '2026-06-12',
    weightKg: 84.5,
    heightCm: 180,
    age: 29,
    gender: 'M',
    anamnesis: {
      id: 'anam-1-old',
      studentId: 'std-1',
      date: '2026-06-12',
      questions: STANDARD_ANAMNESIS_QUESTIONS.map(q => ({ ...q, answer: q.id === 1 ? true : false })),
      freeObservations: 'Aluno retornando aos treinos após 3 meses de sedentarismo.'
    },
    measurements: {
      weightKg: 84.5,
      heightCm: 180,
      age: 29,
      gender: 'M',
      perimeters: {
        chest: 101,
        waist: 89,
        abdomen: 92,
        hip: 104,
        rightArmRelaxed: 36.5,
        leftArmRelaxed: 36.0,
        rightArmContracted: 39.0,
        leftArmContracted: 38.5,
        rightForearm: 29.5,
        leftForearm: 29.0,
        rightThigh: 59.0,
        leftThigh: 58.5,
        rightCalf: 38.5,
        leftCalf: 38.0,
        neck: 39.0
      },
      skinfolds: {
        chest: 14,
        triceps: 12,
        subscapular: 18,
        midaxillary: 16,
        suprailiac: 21,
        abdominal: 24,
        thigh: 16
      },
      indicators: {
        bmi: 26.1,
        bmiClassification: 'Sobrepeso (Pré-obesidade)',
        bodyFatPercent: 19.8,
        bodyFatClassification: 'Médio / Aceitável',
        leanMassKg: 67.8,
        fatMassKg: 16.7,
        bmr: 1830,
        waistToHeightRatio: 0.49,
        waistToHeightRisk: 'Normal / Saudável',
        conicityIndex: 1.21,
        waistToHipRatio: 0.86,
        waistToHipRisk: 'Baixo Risco',
        idealWeightKg: 71.3
      }
    },
    posturalPhotos: {
      frontal: null,
      lateral_right: null,
      lateral_left: null,
      costas: null
    },
    generalObservations: 'Avaliação inicial de entrada. Objetivo principal: recomposição corporal.'
  },
  {
    id: 'eval-1-latest',
    studentId: 'std-1',
    studentName: 'Gabriel Albuquerque',
    date: '2026-08-01',
    weightKg: 81.8,
    heightCm: 180,
    age: 29,
    gender: 'M',
    anamnesis: {
      id: 'anam-1-latest',
      studentId: 'std-1',
      date: '2026-08-01',
      questions: STANDARD_ANAMNESIS_QUESTIONS.map(q => ({
        ...q,
        answer: q.id === 1 || q.id === 17 ? true : false,
        details: q.id === 17 ? 'Whey protein + Creatina 5g diárias' : ''
      })),
      freeObservations: 'Ótima adesão ao plano de treinos. Sem queixas de dores articulares.'
    },
    measurements: {
      weightKg: 81.8,
      heightCm: 180,
      age: 29,
      gender: 'M',
      perimeters: {
        chest: 104,
        waist: 84,
        abdomen: 86,
        hip: 102,
        rightArmRelaxed: 37.5,
        leftArmRelaxed: 37.2,
        rightArmContracted: 40.5,
        leftArmContracted: 40.0,
        rightForearm: 30.5,
        leftForearm: 30.0,
        rightThigh: 60.5,
        leftThigh: 60.0,
        rightCalf: 39.0,
        leftCalf: 38.8,
        neck: 39.5
      },
      skinfolds: {
        chest: 10,
        triceps: 9,
        subscapular: 13,
        midaxillary: 11,
        suprailiac: 14,
        abdominal: 16,
        thigh: 12
      },
      indicators: {
        bmi: 25.2,
        bmiClassification: 'Sobrepeso (Pré-obesidade)',
        bodyFatPercent: 14.5,
        bodyFatClassification: 'Excelente / Bom',
        leanMassKg: 69.9,
        fatMassKg: 11.9,
        bmr: 1803,
        waistToHeightRatio: 0.47,
        waistToHeightRisk: 'Normal / Saudável',
        conicityIndex: 1.18,
        waistToHipRatio: 0.82,
        waistToHipRisk: 'Baixo Risco',
        idealWeightKg: 71.3
      }
    },
    posturalPhotos: {
      frontal: {
        view: 'frontal',
        imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&auto=format&fit=crop&q=80',
        manualLines: [
          { id: 'l-1', x1: 160, y1: 180, x2: 340, y2: 182, color: '#F3C766', label: 'Linha Bi-acromial' },
          { id: 'l-2', x1: 175, y1: 360, x2: 325, y2: 359, color: '#38BDF8', label: 'Cristas Ilíacas' }
        ],
        aiAnalysis: {
          shoulderAngleDeg: 0.8,
          pelvisAngleDeg: -0.3,
          trunkDeviationPercent: 1.1,
          attentionPoints: ['Ombros praticamente nivelados', 'Quadril estável e simétrico']
        },
        professionalObservation: 'Ombro direito ligeiramente elevado (+0.8°), dentro da normalidade funcional.'
      },
      lateral_right: {
        view: 'lateral_right',
        imageUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=500&auto=format&fit=crop&q=80',
        manualLines: [
          { id: 'l-3', x1: 250, y1: 60, x2: 250, y2: 600, color: '#E5A93C', label: 'Fio de Prumo' }
        ],
        aiAnalysis: {
          headForwardProjectionCm: 2.1,
          armForwardProjectionCm: 1.8,
          trunkHeightRefPx: 380,
          attentionPoints: ['Leve projeção anterior de cabeça', 'Curvatura lombar preservada']
        },
        professionalObservation: 'Discreta protração de cabeça decorrente do trabalho no computador. Iniciar protocolo de retração cervical.'
      },
      lateral_left: null,
      costas: {
        view: 'costas',
        imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=500&auto=format&fit=crop&q=80',
        manualLines: [],
        aiAnalysis: {
          shoulderAngleDeg: 0.7,
          pelvisAngleDeg: 0.2,
          attentionPoints: ['Escápulas bem aduzidas', 'Sem escoliose aparente']
        },
        professionalObservation: 'Costas bem alinhadas, bom tônus de rombóides e trapézio inferior.'
      }
    },
    combinedPosturalVerdict: {
      pointsOfAttention: [
        'Leve projeção anterior da cabeça detectada no perfil lateral (~2.1 cm à frente da linha de prumo).',
        'Simetria geral de ombros e bacia preservada nas vistas Frontal e Costas.'
      ],
      crossValidationEvidence: [
        'Alinhamento bi-acromial coincidente em Frontal (0.8°) e Costas (0.7°).'
      ],
      summaryText: 'Parecer Integrado (3 vistas cruzadas): Excelente alinhamento global com boa simetria escapular. Indicado foco complementar em flexores cervicais e mobilidade torácica.',
      recommendedFocus: [
        'Alongamento de peitoral e mobilidade de coluna torácica',
        'Fortalecimento de rombóides e manguito rotador'
      ]
    },
    generalObservations: 'Evolução notável: -2.7 kg na balança com perda de 4.8 kg de gordura pura e ganho de 2.1 kg de massa magra!'
  }
];

export const INITIAL_EXERCISES: ExerciseItem[] = [
  {
    id: 'ex-1',
    name: 'Supino Reto com Barra',
    muscleGroup: 'Peito',
    secondaryMuscles: ['Tríceps', 'Deltoide Anterior'],
    equipment: 'Barra Olímpica e Banco Reto',
    difficulty: 'Intermediário',
    executionSteps: [
      'Deite-se no banco mantendo os pés firmes no chão e escápulas aduzidas.',
      'Pegue a barra com pegada ligeiramente mais aberta que os ombros.',
      'Desça a barra de forma controlada até a linha média do esterno.',
      'Empurre a barra verticalmente sem hiperestender os cotovelos.'
    ],
    breathingTip: 'Inspire ao descer a barra e expire na subida (fase concêntrica).',
    commonMistakes: ['Bater a barra no peito', 'Descolar os glúteos do banco', 'Abrir os cotovelos a 90 graus'],
    svgFigure: 'bench-press'
  },
  {
    id: 'ex-2',
    name: 'Supino Inclinado com Halteres',
    muscleGroup: 'Peito',
    secondaryMuscles: ['Deltoide Anterior', 'Tríceps'],
    equipment: 'Banco 30-45° e Halteres',
    difficulty: 'Intermediário',
    executionSteps: [
      'Ajuste o banco em inclinação de 30° a 45°.',
      'Posicione os halteres nos joelhos e leve-os ao peito com o auxílio das pernas.',
      'Mantenha as escápulas coladas e empurre os halteres convergindo no topo.'
    ],
    breathingTip: 'Inspire na descida profunda e expire na fase de contração.',
    commonMistakes: ['Inclinar o banco excessivamente a 60° (sobrecarrega deltoide)', 'Bater os halteres no topo'],
    svgFigure: 'incline-dumbbell-press'
  },
  {
    id: 'ex-3',
    name: 'Crucifixo no Crossover (Polia Alta)',
    muscleGroup: 'Peito',
    secondaryMuscles: ['Deltoide Anterior'],
    equipment: 'Máquina Crossover e Pegadores',
    difficulty: 'Iniciante',
    executionSteps: [
      'Ajuste as roldanas na posição mais alta.',
      'Dê um passo à frente com tronco levemente inclinado.',
      'Feche os braços em arco na frente do abdômen, apertando o peitoral por 1 segundo.'
    ],
    breathingTip: 'Expire ao fechar os cabos e inspire ao retornar com controle.',
    commonMistakes: ['Flexionar e estender demais os cotovelos virando um supino'],
    svgFigure: 'cable-fly'
  },
  {
    id: 'ex-4',
    name: 'Puxada Frontal na Polia',
    muscleGroup: 'Costas',
    secondaryMuscles: ['Bíceps', 'Deltoide Posterior', 'Braquial'],
    equipment: 'Máquina Pulldown e Barra Aberta',
    difficulty: 'Iniciante',
    executionSteps: [
      'Sente-se com as coxas firmemente travadas nas almofadas.',
      'Segure a barra com pegada pronada aberta.',
      'Inicie o movimento puxando as escápulas para baixo e para trás.',
      'Puxe a barra até a altura superior do peitoral, estufando o peito.'
    ],
    breathingTip: 'Puxe expirando o ar e volte inspirando lentamente.',
    commonMistakes: ['Puxar a barra atrás da nuca (risco cervical)', 'Balançar o tronco excessivamente'],
    svgFigure: 'lat-pulldown'
  },
  {
    id: 'ex-5',
    name: 'Remada Curvada com Barra (Pronada)',
    muscleGroup: 'Costas',
    secondaryMuscles: ['Trapézio', 'Bíceps', 'Eretores da Espinha'],
    equipment: 'Barra Olímpica e Anilhas',
    difficulty: 'Avançado',
    executionSteps: [
      'Incline o tronco a aproximadamente 45° mantendo a coluna neutra e joelhos semi-flexionados.',
      'Segure a barra e puxe em direção ao umbigo contraindo fortemente as dorsais.'
    ],
    breathingTip: 'Trave o abdômen (manobra de Valsalva) e expire no pico de contração.',
    commonMistakes: ['Arredondar a lombar', 'Usar impulso das pernas para subir a barra'],
    svgFigure: 'barbell-row'
  },
  {
    id: 'ex-6',
    name: 'Remada Baixa no Triângulo',
    muscleGroup: 'Costas',
    secondaryMuscles: ['Bíceps', 'Rombóides'],
    equipment: 'Polia Baixa e Pegador Triângulo',
    difficulty: 'Iniciante',
    executionSteps: [
      'Sente-se com coluna ereta e peito estufado.',
      'Puxe o triângulo até a boca do estômago esmagando as escápulas.'
    ],
    breathingTip: 'Expire ao puxar e inspire ao alongar as costas.',
    commonMistakes: ['Jogar o tronco para trás além de 90°'],
    svgFigure: 'seated-cable-row'
  },
  {
    id: 'ex-7',
    name: 'Agachamento Livre com Barra',
    muscleGroup: 'Quadríceps',
    secondaryMuscles: ['Glúteo Máximo', 'Posteriores', 'Core'],
    equipment: 'Gaiola de Agachamento e Barra Olímpica',
    difficulty: 'Avançado',
    executionSteps: [
      'Apoie a barra sobre o trapézio médio/superior.',
      'Afaste os pés na largura dos ombros com pontas levemente para fora.',
      'Inicie a descida empurrando o quadril para trás e dobrando os joelhos.',
      'Desça até as coxas quebrarem o paralelo de 90° e suba empurrando o calcanhar no chão.'
    ],
    breathingTip: 'Inspire fundo no topo inflando o abdômen e expire ao passar o ponto crítico de subida.',
    commonMistakes: ['Colapsar os joelhos para dentro (valgo dinâmico)', 'Tirar os calcanhares do chão'],
    svgFigure: 'squat'
  },
  {
    id: 'ex-8',
    name: 'Leg Press 45°',
    muscleGroup: 'Quadríceps',
    secondaryMuscles: ['Glúteos', 'Adutores'],
    equipment: 'Aparelho Leg Press 45°',
    difficulty: 'Iniciante',
    executionSteps: [
      'Acomode as costas e o quadril completamente apoiados no encosto.',
      'Posicione os pés no meio da plataforma.',
      'Destrave a máquina e desça até os joelhos formarem 90°, sem descolar a lombar do banco.'
    ],
    breathingTip: 'Expire ao empurrar a plataforma.',
    commonMistakes: ['Estender totalmente os joelhos bloqueando a articulação', 'Descolar a bacia do encosto'],
    svgFigure: 'leg-press'
  },
  {
    id: 'ex-9',
    name: 'Cadeira Extensora',
    muscleGroup: 'Quadríceps',
    secondaryMuscles: [],
    equipment: 'Aparelho Extensor',
    difficulty: 'Iniciante',
    executionSteps: [
      'Ajuste o rolo almofadado logo acima dos tornozelos.',
      'Estenda os joelhos até a contração máxima e segure 1 segundo no topo.'
    ],
    breathingTip: 'Solte o ar na extensão e controle a descida em 2 segundos.',
    commonMistakes: ['Dar tranco na fase inicial do movimento'],
    svgFigure: 'leg-extension'
  },
  {
    id: 'ex-10',
    name: 'Stiff com Barra / Halteres',
    muscleGroup: 'Posterior e Glúteos',
    secondaryMuscles: ['Lombar', 'Glúteo Médio'],
    equipment: 'Barra ou Par de Halteres',
    difficulty: 'Intermediário',
    executionSteps: [
      'Mantenha os pés paralelos e joelhos semi-flexionados fixos.',
      'Projete o quadril para trás como se fosse encostar numa parede.',
      'Desça o peso próximo às pernas até sentir alongamento intenso nos posteriores.'
    ],
    breathingTip: 'Inspire na descida e expire subindo contraindo os glúteos.',
    commonMistakes: ['Curvar a coluna torácica/lombar', 'Flexionar os joelhos como agachamento'],
    svgFigure: 'stiff-deadlift'
  },
  {
    id: 'ex-11',
    name: 'Mesa Flexora',
    muscleGroup: 'Posterior e Glúteos',
    secondaryMuscles: ['Panturrilhas'],
    equipment: 'Máquina Mesa Flexora',
    difficulty: 'Iniciante',
    executionSteps: [
      'Deite de bruços segurando os apoios laterais.',
      'Flexione os joelhos levando o rolo até próximo aos glúteos.'
    ],
    breathingTip: 'Expire na flexão e desça suavemente.',
    commonMistakes: ['Levantar o quadril do banco durante o esforço'],
    svgFigure: 'lying-leg-curl'
  },
  {
    id: 'ex-12',
    name: 'Elevação Pélvica com Barra',
    muscleGroup: 'Posterior e Glúteos',
    secondaryMuscles: ['Isquiotibiais', 'Core'],
    equipment: 'Banco e Barra com Protetor',
    difficulty: 'Intermediário',
    executionSteps: [
      'Apoie as escápulas na borda do banco.',
      'Coloque a barra protegida na linha do quadril.',
      'Empurre o chão com os calcanhares e suba a bacia até alinhar joelhos, quadril e ombros.'
    ],
    breathingTip: 'Solte todo o ar no topo apertando o glúteo.',
    commonMistakes: ['Hiperestender a lombar no topo', 'Deixar os pés muito à frente'],
    svgFigure: 'hip-thrust'
  },
  {
    id: 'ex-13',
    name: 'Desenvolvimento Militar com Halteres',
    muscleGroup: 'Ombros',
    secondaryMuscles: ['Tríceps', 'Trapézio'],
    equipment: 'Banco 80° e Halteres',
    difficulty: 'Intermediário',
    executionSteps: [
      'Sente-se com coluna apoiada.',
      'Inicie com os halteres na altura das orelhas e empurre para cima em leve arco.'
    ],
    breathingTip: 'Solte o ar no topo do movimento.',
    commonMistakes: ['Arquear a lombar', 'Bater os halteres no topo'],
    svgFigure: 'shoulder-press'
  },
  {
    id: 'ex-14',
    name: 'Elevação Lateral com Halteres',
    muscleGroup: 'Ombros',
    secondaryMuscles: ['Trapézio'],
    equipment: 'Halteres Leves/Médios',
    difficulty: 'Iniciante',
    executionSteps: [
      'Com tronco ligeiramente inclinado para a frente, eleve os braços até a altura dos ombros.',
      'Mantenha os cotovelos levemente flexionados liderando o movimento.'
    ],
    breathingTip: 'Expire na elevação e inspire na descida controlada.',
    commonMistakes: ['Usar impulso das pernas e do tronco', 'Subir as mãos acima dos cotovelos'],
    svgFigure: 'lateral-raise'
  },
  {
    id: 'ex-15',
    name: 'Rosca Direta com Barra W',
    muscleGroup: 'Bíceps',
    secondaryMuscles: ['Antebraço'],
    equipment: 'Barra W e Anilhas',
    difficulty: 'Iniciante',
    executionSteps: [
      'Em pé, segure a barra W na largura dos ombros.',
      'Mantenha os cotovelos colados ao lado do tronco.',
      'Flexione os braços subindo a barra sem balançar o corpo.'
    ],
    breathingTip: 'Solte o ar subindo e controle a descida.',
    commonMistakes: ['Projetar os cotovelos para a frente', 'Jogar o quadril'],
    svgFigure: 'bicep-curl'
  },
  {
    id: 'ex-16',
    name: 'Tríceps Corda no Crossover',
    muscleGroup: 'Tríceps',
    secondaryMuscles: ['Antebraço'],
    equipment: 'Polia Alta e Corda',
    difficulty: 'Iniciante',
    executionSteps: [
      'Ajuste o cabo no topo.',
      'Estenda os cotovelos abrindo a corda no final da contração.',
      'Retorne até formar 90° nos cotovelos mantendo-os firmes.'
    ],
    breathingTip: 'Expire ao esticar os braços totalmente.',
    commonMistakes: ['Mover os cotovelos para frente e para trás'],
    svgFigure: 'triceps-pushdown'
  },
  {
    id: 'ex-17',
    name: 'Prancha Abdominal Isométrica',
    muscleGroup: 'Abdômen e Core',
    secondaryMuscles: ['Eretores da Espinha', 'Glúteos'],
    equipment: 'Colchonete',
    difficulty: 'Iniciante',
    executionSteps: [
      'Apoie os antebraços e pontas dos pés no chão.',
      'Mantenha o corpo alinhado em linha reta da cabeça aos calcanhares.',
      'Contraia o abdômen e glúteos intensamente durante todo o tempo estipulado.'
    ],
    breathingTip: 'Respire de forma contínua e controlada sem prender o ar.',
    commonMistakes: ['Deixar o quadril cair em direção ao chão', 'Elevar o bumbum como pirâmide'],
    svgFigure: 'plank'
  },
  {
    id: 'ex-18',
    name: 'Gêmeos Sentado na Máquina',
    muscleGroup: 'Panturrilhas',
    secondaryMuscles: ['Sóleo'],
    equipment: 'Máquina Panturrilha Sentado',
    difficulty: 'Iniciante',
    executionSteps: [
      'Apoie as pontas dos pés na base e ajuste as almofadas sobre as coxas.',
      'Desça o calcanhar ao máximo para alongar e eleve na ponta dos pés espremendo 2 segundos no topo.'
    ],
    breathingTip: 'Expire na subida máxima.',
    commonMistakes: ['Fazer repetições rápidas e curtas sem amplitude total'],
    svgFigure: 'seated-calf-raise'
  }
];

export const INITIAL_WORKOUTS: WorkoutPlan[] = [
  {
    id: 'w-1',
    studentId: 'std-1',
    studentName: 'Gabriel Albuquerque',
    title: 'Periodização ABC Hipertrofia & Força',
    objective: 'Ganho de massa magra com ênfase em peito, ombros e dorsais',
    createdAt: '2026-08-02',
    validUntil: '2026-09-30',
    frequency: '4x a 5x por semana',
    active: true,
    splits: [
      {
        id: 'split-a',
        letter: 'A',
        name: 'Peito, Deltoide Anterior e Tríceps',
        description: 'Foco no volume de peitoral e estabilidade escapular',
        exercises: [
          { id: 'we-1', exerciseId: 'ex-1', name: 'Supino Reto com Barra', muscleGroup: 'Peito', sets: 4, reps: '8-10', weightKg: 80, restSeconds: 90, technique: 'Progressão de Carga' },
          { id: 'we-2', exerciseId: 'ex-2', name: 'Supino Inclinado com Halteres', muscleGroup: 'Peito', sets: 4, reps: '10-12', weightKg: 28, restSeconds: 60, technique: 'Pico de contração 1s' },
          { id: 'we-3', exerciseId: 'ex-3', name: 'Crucifixo no Crossover', muscleGroup: 'Peito', sets: 3, reps: '12-15', weightKg: 15, restSeconds: 45, technique: 'Drop-set na última' },
          { id: 'we-4', exerciseId: 'ex-13', name: 'Desenvolvimento Militar com Halteres', muscleGroup: 'Ombros', sets: 4, reps: '10', weightKg: 22, restSeconds: 60 },
          { id: 'we-5', exerciseId: 'ex-14', name: 'Elevação Lateral com Halteres', muscleGroup: 'Ombros', sets: 4, reps: '12-15', weightKg: 12, restSeconds: 45, technique: 'Rest-pause 3x' },
          { id: 'we-6', exerciseId: 'ex-16', name: 'Tríceps Corda no Crossover', muscleGroup: 'Tríceps', sets: 4, reps: '12', weightKg: 25, restSeconds: 45 }
        ]
      },
      {
        id: 'split-b',
        letter: 'B',
        name: 'Costas, Deltoide Posterior e Bíceps',
        description: 'Foco na expansão de dorsais e postura',
        exercises: [
          { id: 'we-7', exerciseId: 'ex-4', name: 'Puxada Frontal na Polia', muscleGroup: 'Costas', sets: 4, reps: '10-12', weightKg: 65, restSeconds: 60 },
          { id: 'we-8', exerciseId: 'ex-5', name: 'Remada Curvada com Barra', muscleGroup: 'Costas', sets: 4, reps: '8-10', weightKg: 70, restSeconds: 90 },
          { id: 'we-9', exerciseId: 'ex-6', name: 'Remada Baixa no Triângulo', muscleGroup: 'Costas', sets: 3, reps: '12', weightKg: 55, restSeconds: 60 },
          { id: 'we-10', exerciseId: 'ex-15', name: 'Rosca Direta com Barra W', muscleGroup: 'Bíceps', sets: 4, reps: '10-12', weightKg: 30, restSeconds: 60 },
          { id: 'we-11', exerciseId: 'ex-17', name: 'Prancha Abdominal Isométrica', muscleGroup: 'Abdômen e Core', sets: 3, reps: '45 seg', restSeconds: 45 }
        ]
      },
      {
        id: 'split-c',
        letter: 'C',
        name: 'Inferiores Completo e Panturrilhas',
        description: 'Foco em quadríceps e cadeia posterior',
        exercises: [
          { id: 'we-12', exerciseId: 'ex-7', name: 'Agachamento Livre com Barra', muscleGroup: 'Quadríceps', sets: 4, reps: '8-10', weightKg: 90, restSeconds: 120 },
          { id: 'we-13', exerciseId: 'ex-8', name: 'Leg Press 45°', muscleGroup: 'Quadríceps', sets: 4, reps: '12', weightKg: 220, restSeconds: 90 },
          { id: 'we-14', exerciseId: 'ex-9', name: 'Cadeira Extensora', muscleGroup: 'Quadríceps', sets: 3, reps: '15', weightKg: 60, restSeconds: 45, technique: 'Isometria 2s' },
          { id: 'we-15', exerciseId: 'ex-10', name: 'Stiff com Barra', muscleGroup: 'Posterior e Glúteos', sets: 4, reps: '10', weightKg: 60, restSeconds: 90 },
          { id: 'we-16', exerciseId: 'ex-11', name: 'Mesa Flexora', muscleGroup: 'Posterior e Glúteos', sets: 4, reps: '12', weightKg: 45, restSeconds: 60 },
          { id: 'we-17', exerciseId: 'ex-18', name: 'Gêmeos Sentado na Máquina', muscleGroup: 'Panturrilhas', sets: 5, reps: '15-20', weightKg: 40, restSeconds: 45 }
        ]
      }
    ]
  }
];

export const INITIAL_FINANCES: FinanceRecord[] = [
  { id: 'fin-1', type: 'income', category: 'Mensalidade', amount: 980.00, date: '2026-08-01', description: 'Mensalidade Gabriel Albuquerque - Plano VIP', studentId: 'std-1', studentName: 'Gabriel Albuquerque', paymentMethod: 'pix' },
  { id: 'fin-2', type: 'income', category: 'Consultoria', amount: 350.00, date: '2026-08-02', description: 'Consultoria Online Camila Rodrigues', studentId: 'std-2', studentName: 'Camila Rodrigues', paymentMethod: 'cartao' },
  { id: 'fin-3', type: 'income', category: 'Mensalidade', amount: 800.00, date: '2026-08-05', description: 'Parcela 3/6 Lucas Mendes - Plano Semestral', studentId: 'std-3', studentName: 'Lucas Mendes', paymentMethod: 'pix' },
  { id: 'fin-4', type: 'expense', category: 'Equipamentos', amount: 280.00, date: '2026-08-03', description: 'Faixas de resistência elástica e adipômetro novo', paymentMethod: 'cartao' },
  { id: 'fin-5', type: 'expense', category: 'Software e Cursos', amount: 150.00, date: '2026-08-04', description: 'Assinatura plataforma de periodização biomecânica', paymentMethod: 'pix' },
  { id: 'fin-6', type: 'income', category: 'Avaliação Avulsa', amount: 200.00, date: '2026-08-08', description: 'Avaliação física avulsa presencial', paymentMethod: 'pix' }
];

export const INITIAL_PAYMENTS: StudentPayment[] = [
  { id: 'pay-1', studentId: 'std-1', studentName: 'Gabriel Albuquerque', planId: 'plan-1', planName: 'Plano Personal VIP 3x/sem', amount: 980.00, dueDate: '2026-08-01', paidDate: '2026-08-01', status: 'paid', notes: 'Pago via Pix com comprovante' },
  { id: 'pay-2', studentId: 'std-2', studentName: 'Camila Rodrigues', planId: 'plan-2', planName: 'Plano Consultoria Online Gold', amount: 350.00, dueDate: '2026-08-02', paidDate: '2026-08-02', status: 'paid' },
  { id: 'pay-3', studentId: 'std-3', studentName: 'Lucas Mendes', planId: 'plan-3', planName: 'Plano Semestral Performance', amount: 800.00, dueDate: '2026-08-05', paidDate: '2026-08-05', status: 'paid' },
  { id: 'pay-4', studentId: 'std-4', studentName: 'Beatriz Lima', planId: 'plan-4', planName: 'Plano Mensal Flex 2x/sem', amount: 650.00, dueDate: '2026-08-15', status: 'pending', notes: 'Lembrete automático agendado' },
  { id: 'pay-5', studentId: 'std-1', studentName: 'Gabriel Albuquerque', planId: 'plan-1', planName: 'Plano Personal VIP 3x/sem', amount: 980.00, dueDate: '2026-09-01', status: 'pending' }
];

export const INITIAL_GOALS: StudentGoal[] = [
  { id: 'goal-1', studentId: 'std-1', studentName: 'Gabriel Albuquerque', title: 'Redução de Gordura Corporal (%BF)', type: 'bodyFat', initialValue: 19.8, currentValue: 14.5, targetValue: 12.0, unit: '%', deadline: '2026-10-01', status: 'in_progress', createdAt: '2026-06-12' },
  { id: 'goal-2', studentId: 'std-1', studentName: 'Gabriel Albuquerque', title: 'Carga Máxima no Supino Reto', type: 'strength', initialValue: 70, currentValue: 80, targetValue: 100, unit: 'kg', deadline: '2026-11-15', status: 'in_progress', createdAt: '2026-06-15' },
  { id: 'goal-3', studentId: 'std-2', studentName: 'Camila Rodrigues', title: 'Meta de Peso Corporal', type: 'weight', initialValue: 65.0, currentValue: 60.5, targetValue: 58.0, unit: 'kg', deadline: '2026-09-10', status: 'in_progress', createdAt: '2026-07-02' },
  { id: 'goal-4', studentId: 'std-3', studentName: 'Lucas Mendes', title: 'Frequência de Treinos Semanal', type: 'frequency', initialValue: 2, currentValue: 4, targetValue: 4, unit: 'dias/sem', deadline: '2026-08-30', status: 'completed', createdAt: '2026-05-15' }
];

export const INITIAL_NOTES: QuickNote[] = [
  { id: 'note-1', studentId: 'std-1', studentName: 'Gabriel Albuquerque', title: 'Ajuste de Pegada no Supino', content: 'Gabriel relatou leve incômodo no punho direito com pegada muito aberta. Reduzir 2cm a pegada e focar no alinhamento punho-antebraço.', isPinned: true, category: 'Treino', date: '2026-08-05' },
  { id: 'note-2', studentId: 'std-2', studentName: 'Camila Rodrigues', title: 'Planejamento para Corrida 10k', content: 'Incluir trabalho de fortalecimento de tibial anterior e glúteo médio para evitar canelite na preparação dos 10k.', isPinned: true, category: 'Treino', date: '2026-08-08' },
  { id: 'note-3', title: 'Lembrete Administrativo Geral', content: 'Atualizar ficha de anamnese e verificar estoques de fita métrica e pilhas da balança de bioimpedância.', isPinned: false, category: 'Geral', date: '2026-08-10' }
];

export const INITIAL_CHECKINS: StudentCheckIn[] = [
  { id: 'chk-1', studentId: 'std-1', studentName: 'Gabriel Albuquerque', date: '2026-08-13', time: '07:30', notes: 'Treino A completado com cargas máximas' },
  { id: 'chk-2', studentId: 'std-3', studentName: 'Lucas Mendes', date: '2026-08-13', time: '08:45', notes: 'Treino de Força Membros Inferiores' },
  { id: 'chk-3', studentId: 'std-2', studentName: 'Camila Rodrigues', date: '2026-08-12', time: '18:15', notes: 'Consultoria remota concluída' },
  { id: 'chk-4', studentId: 'std-4', studentName: 'Beatriz Lima', date: '2026-08-12', time: '09:00', notes: 'Treino funcional focado em postura' }
];

export const INITIAL_MESSAGE_TEMPLATES: MessageTemplate[] = [
  { id: 'tpl-1', title: 'Boas-Vindas ao Time NM', category: 'Boas-vindas', content: 'Fala, {nome}! Bem-vindo(a) ao meu time de consultoria e personal training! Sua ficha de treino e objetivos já estão cadastrados no sistema. Vamos com tudo buscar a sua melhor versão! 💪🚀' },
  { id: 'tpl-2', title: 'Lembrete de Treino de Hoje', category: 'Lembrete de Treino', content: 'Olá, {nome}! Passando para lembrar da nossa sessão de treino hoje às {horario}. Não esqueça de trazer sua toalha e garrafa de água. Nos vemos na academia! 🏋️‍♂️' },
  { id: 'tpl-3', title: 'Cobrança Amigável de Mensalidade', category: 'Cobrança', content: 'Olá, {nome}! Tudo bem? Passando para avisar que a sua mensalidade referente ao {plano} vence no dia {vencimento} (Valor: R$ {valor}). Segue a chave Pix: personal@nmtrainer.com.br. Qualquer dúvida, estou à disposição!' },
  { id: 'tpl-4', title: 'Parabéns por Bater a Meta!', category: 'Parabéns Meta', content: 'Sensacional, {nome}! Acabei de registrar no seu perfil que você bateu a sua meta de {meta}! Seu esforço e dedicação diários estão valendo muito a pena. Parabéns pelo resultado! 🏆🔥' },
  { id: 'tpl-5', title: 'Agendamento de Reavaliação Física', category: 'Avaliação Física', content: 'Oi, {nome}! Chegou a hora da nossa reavaliação física para medirmos a sua evolução de peso, percentual de gordura e medidas! Qual o melhor dia e horário para você esta semana?' }
];

export const INITIAL_MESSAGE_HISTORY: MessageHistoryItem[] = [
  { id: 'msg-1', studentId: 'std-1', studentName: 'Gabriel Albuquerque', phone: '11987654321', templateTitle: 'Parabéns por Bater a Meta!', messageContent: 'Sensacional, Gabriel Albuquerque! Acabei de registrar no seu perfil que você bateu a sua meta de %BF! Seu esforço diário é inspirador!', sentAt: '2026-08-01 10:30' },
  { id: 'msg-2', studentId: 'std-4', studentName: 'Beatriz Lima', phone: '11988889999', templateTitle: 'Cobrança Amigável', messageContent: 'Olá, Beatriz Lima! Passando para avisar que sua mensalidade vence em 15/08.', sentAt: '2026-08-10 14:20' }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: 'apt-1', studentId: 'std-1', studentName: 'Gabriel Albuquerque', date: '2026-08-14', time: '07:00', durationMinutes: 60, type: 'presencial', status: 'confirmed', location: 'SmartFit Moema', notes: 'Treino A - Peito e Tríceps com progressão' },
  { id: 'apt-2', studentId: 'std-3', studentName: 'Lucas Mendes', date: '2026-08-14', time: '08:30', durationMinutes: 60, type: 'presencial', status: 'confirmed', location: 'Reebok Pinheiros' },
  { id: 'apt-3', studentId: 'std-2', studentName: 'Camila Rodrigues', date: '2026-08-14', time: '17:00', durationMinutes: 45, type: 'consultoria', status: 'confirmed', notes: 'Alinhamento da periodização dos 10k via chamada de vídeo' },
  { id: 'apt-4', studentId: 'std-4', studentName: 'Beatriz Lima', date: '2026-08-15', time: '09:00', durationMinutes: 60, type: 'avaliacao', status: 'confirmed', location: 'Studio NM', notes: 'Reavaliação física 45 dias + fotos posturais' }
];

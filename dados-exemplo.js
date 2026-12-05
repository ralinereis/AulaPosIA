// =====================================================================
//  Dados FICTÍCIOS para demonstração do sistema.
//  Nomes inventados; telefones e e-mails de exemplo (domínio exemplo.com).
//  As datas são calculadas a partir de hoje, então a agenda sempre tem
//  consultas passadas (para o financeiro) e futuras (para a agenda).
// =====================================================================

const PACIENTES_EXEMPLO = [
  // nome, nascimento, valor da sessão, dia da semana (1 = segunda), horário, tempo (min)
  ['Mariana Costa Ribeiro', '1990-03-14', 180, 1, '09:00', 50],
  ['Lucas Almeida Prado', '1985-07-22', 200, 1, '14:00', 50],
  ['Fernanda Lopes Martins', '1998-11-05', 150, 2, '10:00', 50],
  ['Rafael Souza Nogueira', '1979-01-30', 220, 2, '16:00', 60],
  ['Juliana Pereira Campos', '2001-06-18', 150, 3, '08:00', 50],
  ['Gabriel Santos Moreira', '2010-09-09', 160, 3, '15:00', 45],
  ['Camila Rodrigues Teixeira', '1993-04-27', 180, 4, '11:00', 50],
  ['Thiago Oliveira Barros', '1988-12-02', 200, 4, '17:00', 50],
  ['Patrícia Gomes Ferraz', '1975-08-15', 250, 5, '09:00', 90],
  ['Bruno Carvalho Dias', '1996-02-11', 170, 5, '13:00', 50],
];

const GASTOS_FIXOS_EXEMPLO = [
  // dia do mês, categoria, descrição, valor
  [5, 'Funcionários', 'Salário da recepcionista – Ana Paula', 1900],
  [5, 'Funcionários', 'Auxiliar de limpeza – meio período', 650],
  [10, 'Aluguel', 'Aluguel da sala comercial', 1800],
  [15, 'Internet', 'Internet fibra 500 MB', 129.9],
  [15, 'Telefone', 'Linha fixa + WhatsApp Business', 89.9],
  [20, 'Energia elétrica', 'Conta de luz', 0],      // valor varia, calculado abaixo
  [20, 'Água', 'Conta de água', 0],                  // valor varia, calculado abaixo
  [25, 'Impostos', 'DAS – Simples Nacional', 620],
];

// Plano de saúde de cada paciente (nomes de planos fictícios); vazio = particular
const PLANOS_EXEMPLO = ['', 'Saúde Mais', '', 'VidaPlena Saúde', '', 'Saúde Mais', '', '', 'Bem Cuidar', ''];

// Relatório médico e medicamentos (fictícios) de alguns pacientes, na mesma ordem da lista acima
const PRONTUARIO_EXEMPLO = [
  ['Encaminhada pelo clínico geral por quadro de ansiedade generalizada. Relata insônia há 6 meses.', 'Sertralina 50 mg – 1 vez ao dia (manhã)'],
  ['Sem laudos anteriores. Procurou atendimento por estresse no trabalho.', ''],
  ['Laudo psiquiátrico (Dra. Helena Moura): episódio depressivo moderado.', 'Escitalopram 10 mg – 1 vez ao dia\nClonazepam 0,5 mg – se necessário, à noite'],
  ['Hipertensão controlada. Encaminhado pelo cardiologista após crises de pânico.', 'Losartana 50 mg – 1 vez ao dia'],
  ['Sem histórico médico relevante.', ''],
  ['Avaliação neuropediátrica: TDAH, tipo combinado. Acompanhamento escolar.', 'Metilfenidato 10 mg – manhã, em dias de aula'],
  ['Pós-parto há 8 meses. Acompanhada pela obstetra.', ''],
  ['Diagnóstico de enxaqueca crônica (neurologista).', 'Topiramato 25 mg – 1 vez ao dia'],
  ['Luto recente (perda do pai). Encaminhada pela psiquiatra para psicoterapia.', 'Bupropiona 150 mg – 1 vez ao dia'],
  ['Sem laudos. Busca orientação profissional e autoconhecimento.', ''],
];

// Evolução de cada paciente, sessão a sessão (textos fictícios).
// A 1ª frase é usada na 1ª consulta atendida, a 2ª na 2ª, e assim por diante.
// Quando acabam, as sessões seguintes usam as frases de "manutenção" (logo abaixo).
const EVOLUCAO_EXEMPLO = [
  // 0 – Mariana: ansiedade e insônia
  [
    'Primeira sessão (acolhimento). Queixa principal: ansiedade constante, preocupação excessiva com o trabalho e dificuldade para dormir há cerca de 6 meses. Faz uso de sertralina prescrita pelo clínico. Combinado contrato terapêutico: sessões semanais de 50 minutos.',
    'Levantamento da história de vida. Filha mais velha, sempre se sentiu responsável pela família. Relaciona a piora da ansiedade à promoção no trabalho, há 8 meses.',
    'Apresentada a técnica de respiração diafragmática. Paciente relata dificuldade em "desligar" à noite. Tarefa: praticar a respiração antes de dormir e anotar o horário em que adormece.',
    'Trouxe o registro do sono: dormiu antes da meia-noite em 4 de 7 noites. Trabalhamos pensamentos catastróficos ligados a prazos ("se eu atrasar, vou ser demitida").',
    'Relata crise de ansiedade antes de uma apresentação. Conseguiu usar a respiração e concluiu a tarefa. Reforçados os ganhos e discutida a autocobrança.',
    'Começou a delegar tarefas à equipe. Refere sentir culpa, mas percebe menos sobrecarga. Sono mais regular.',
  ],
  // 1 – Lucas: estresse no trabalho
  [
    'Primeira sessão. Procura atendimento por estresse, irritabilidade e cansaço. Trabalha cerca de 11 horas por dia em empresa de tecnologia. Nega uso de medicação.',
    'Mapeamento da rotina: pouco tempo para lazer e para a família, sem atividade física. Paciente reconhece que "vive para o trabalho".',
    'Discussão sobre limites. Paciente identificou que responde mensagens de trabalho até de madrugada. Combinado: desligar as notificações após as 21h.',
    'Cumpriu parcialmente o combinado (3 dias). Relata melhora no humor nesses dias. Explorados medos ligados a não estar sempre disponível.',
    'Retomou a corrida duas vezes na semana. Relato espontâneo de "mais paciência com a filha".',
    'Conversa difícil com o gestor sobre a carga de trabalho, ensaiada na sessão anterior. Saiu-se bem e conseguiu redistribuir um projeto.',
  ],
  // 2 – Fernanda: episódio depressivo
  [
    'Primeira sessão. Encaminhada pela psiquiatra. Relata tristeza na maior parte do dia, desânimo e isolamento há 4 meses, após trancar a faculdade. Em uso de escitalopram.',
    'Paciente falou pouco, choro em vários momentos. Acolhimento. Avaliado risco: nega ideação suicida. Combinado contato com a psiquiatra se houver piora.',
    'Introduzida a ativação comportamental: listar pequenas atividades prazerosas. Paciente escolheu caminhar 15 minutos e ligar para uma amiga.',
    'Fez duas caminhadas e retomou contato com a amiga. Refere "um pouco mais de energia". Discutidas crenças de fracasso ligadas à faculdade.',
    'Semana mais difícil, ficou dois dias sem sair do quarto. Sem culpabilização; revisadas as metas para que sejam menores e possíveis.',
    'Paciente cogita voltar à faculdade no próximo semestre, com menos disciplinas. Humor visivelmente melhor durante a sessão.',
  ],
  // 3 – Rafael: crises de pânico
  [
    'Primeira sessão. Encaminhado pelo cardiologista após exames normais. Relata episódios súbitos de taquicardia, falta de ar e medo de morrer, cerca de 2 vezes por semana.',
    'Psicoeducação sobre ansiedade e ataques de pânico: o que acontece no corpo e por que não é perigoso. Paciente demonstrou alívio ao entender os sintomas.',
    'Registro das crises: ocorrem mais no trânsito e em lugares cheios. Começou a evitar o shopping e dirigir na avenida principal.',
    'Planejada exposição gradual: primeiro passo, ficar 10 minutos no estacionamento do shopping. Ensaiada a respiração.',
    'Realizou a exposição com ansiedade moderada, sem crise. Próximo passo: entrar no shopping acompanhado da esposa.',
    'Uma crise leve na semana, durou poucos minutos e paciente conseguiu manejar sozinho. Refere sentir "mais controle".',
  ],
  // 4 – Juliana: adaptação e autoestima
  [
    'Primeira sessão. Mudou-se do interior para estudar e trabalhar. Queixa de solidão, insegurança e comparação constante com os colegas.',
    'Explorada a história familiar e a saída de casa. Relata saudade e culpa por ter "deixado a mãe sozinha".',
    'Trabalhamos autocrítica: paciente listou qualidades que outras pessoas reconhecem nela. Teve dificuldade de aceitar os elogios.',
    'Entrou para um grupo de corrida da faculdade. Conheceu duas pessoas com quem combinou de estudar.',
    'Relata ter apresentado um seminário sem travar, o que antes evitava. Reforçada a conquista.',
    'Paciente percebe-se mais segura em sala de aula. Discutida a relação com o corpo e as redes sociais.',
  ],
  // 5 – Gabriel (16 anos): TDAH e escola
  [
    'Primeira sessão com a presença da mãe (Cláudia). Queixa: notas baixas, esquecimentos e conflitos em casa por causa dos estudos. Diagnóstico de TDAH pela neuropediatra.',
    'Sessão individual com o adolescente. Gosta de música e jogos. Diz se sentir "burro" quando compara suas notas com as dos colegas.',
    'Construída com o paciente uma rotina de estudos curta (blocos de 25 minutos com pausas). Usará o alarme do celular.',
    'Seguiu a rotina em 3 dias. Tirou nota melhor em matemática. Trabalhada a ideia de que dificuldade de atenção não é falta de inteligência.',
    'Devolutiva com a mãe: orientações para elogiar o esforço e combinar as tarefas sem gritos. Mãe relatou casa mais tranquila.',
    'Paciente trouxe a agenda organizada por ele mesmo. Conflitos em casa diminuíram.',
  ],
  // 6 – Camila: pós-parto
  [
    'Primeira sessão. Bebê de 8 meses. Queixa de cansaço intenso, choro fácil e sensação de "não dar conta" da maternidade e da volta ao trabalho.',
    'Paciente relata pouca rede de apoio: mora longe da família e o marido viaja a trabalho. Avaliado risco: sem ideação suicida.',
    'Discutidas expectativas sobre a "mãe perfeita". Paciente chorou ao falar da culpa por voltar a trabalhar.',
    'Conversou com o marido e combinaram as noites alternadas com o bebê. Dormiu melhor na semana.',
    'Paciente buscou uma creche perto do trabalho e matriculou o bebê. Ansiedade alta na adaptação, mas sentiu-se aliviada.',
    'Relata retomar um hobby (leitura). Sente-se "mais ela mesma". Humor estável.',
  ],
  // 7 – Thiago: enxaqueca e estresse
  [
    'Primeira sessão. Encaminhado pelo neurologista. Enxaqueca frequente, que piora em períodos de estresse. Relata perfeccionismo e dificuldade de relaxar.',
    'Identificados os gatilhos das crises: noites mal dormidas, excesso de café e prazos curtos.',
    'Ensinada a técnica de relaxamento muscular progressivo. Paciente achou estranho no início, mas relatou sensação de leveza ao final.',
    'Diário de dor: 2 crises na semana (antes eram 4). Associou uma delas a uma discussão em casa.',
    'Trabalhado o perfeccionismo: o que é "bom o suficiente" no trabalho. Paciente entregou um relatório sem revisar cinco vezes.',
    'Mantém o relaxamento 3 vezes por semana. Reduziu o café pela metade. Crises menos intensas.',
  ],
  // 8 – Patrícia: luto
  [
    'Primeira sessão (90 minutos). Perda do pai há 3 meses, após longa doença. Relata tristeza profunda, culpa por não ter estado presente no dia da morte e dificuldade de voltar à rotina.',
    'Paciente falou sobre a relação com o pai e os últimos meses de cuidado. Choro intenso. Acolhimento e validação do luto.',
    'Trabalhada a culpa: paciente reconheceu tudo o que fez pelo pai durante a doença. Sugerida a escrita de uma carta para ele.',
    'Trouxe a carta e leu em voz alta. Momento muito emocionado. Refere ter sentido "um peso sair do peito".',
    'Primeiro aniversário do pai após a morte. Paciente reuniu a família para um almoço em homenagem. Sentiu tristeza, mas também carinho.',
    'Voltou a fazer as aulas de dança que tinha interrompido. Fala do pai com saudade, sem a culpa das primeiras sessões.',
  ],
  // 9 – Bruno: orientação profissional
  [
    'Primeira sessão. Formado em administração, insatisfeito com o trabalho. Busca autoconhecimento e ajuda para decidir se muda de área.',
    'Levantamento de interesses e valores. Paciente gosta de ensinar e de trabalhar com pessoas; valoriza propósito mais que salário.',
    'Discutidos medos ligados à mudança: perder estabilidade e decepcionar os pais.',
    'Paciente conversou com dois professores e um amigo que mudou de carreira. Voltou animado com as possibilidades.',
    'Elaborado um plano em etapas: fazer um curso de licenciatura à noite sem sair do emprego atual.',
    'Inscreveu-se no curso. Relata sentir-se "dono das próprias escolhas". Iniciada conversa sobre o encerramento do processo nos próximos meses.',
  ],
];

// Frases usadas depois que a evolução de cada paciente termina (sessões de manutenção)
const MANUTENCAO_EXEMPLO = [
  'Sessão de acompanhamento. Paciente mantém os ganhos das últimas semanas. Revisadas as estratégias que têm funcionado.',
  'Paciente relatou semana tranquila. Conversamos sobre situações do dia a dia e sobre como lidar com recaídas.',
  'Revisão dos objetivos do início do tratamento. Paciente avalia boa evolução e quer continuar as sessões semanais.',
  'Sessão focada em um conflito pontual da semana. Paciente conseguiu refletir sobre ele com mais calma do que no início.',
];

// Texto da k-ésima sessão atendida do paciente i (0 = primeira sessão)
function descricaoDaSessao(i, k) {
  const evolucao = EVOLUCAO_EXEMPLO[i];
  return k < evolucao.length ? evolucao[k] : MANUTENCAO_EXEMPLO[(k + i) % MANUTENCAO_EXEMPLO.length];
}

function carregarDadosExemplo() {
  const textoData = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const agora = new Date();
  let id = Date.now();

  // ----- pacientes -----
  const pacientes = PACIENTES_EXEMPLO.map(([nome, nascimento, valor], i) => ({
    id: id++,
    nome,
    telefone: `(11) 90000-${String(1001 + i).padStart(4, '0')}`,
    email: nome.split(' ')[0].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') + '@exemplo.com',
    nascimento,
    valor,
    tipo: PLANOS_EXEMPLO[i] ? 'Plano de saúde' : 'Particular',
    plano: PLANOS_EXEMPLO[i],
    observacoes: i === 5 ? 'Responsável: Cláudia Santos Moreira (mãe)' : '',
    relatorioMedico: PRONTUARIO_EXEMPLO[i][0],
    medicamentos: PRONTUARIO_EXEMPLO[i][1],
  }));

  // ----- consultas semanais: cerca de 3 meses para trás e 3 para frente -----
  const consultas = [];
  const sessoesAtendidas = PACIENTES_EXEMPLO.map(() => 0); // contador de sessões de cada paciente
  for (let dias = -100; dias <= 21; dias++) {
    const dia = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + dias);
    PACIENTES_EXEMPLO.forEach(([, , valor, diaSemana, hora, duracao], i) => {
      if (dia.getDay() !== diaSemana) return;
      const [h, m] = hora.split(':').map(Number);
      const inicio = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate(), h, m);
      const passou = inicio < agora;
      const n = consultas.length; // usado para variar as situações de forma previsível
      const faltou = passou && n % 17 === 3;                  // algumas faltas
      const atendido = passou && !faltou;
      const recente = agora - inicio < 10 * 24 * 3600 * 1000;   // últimos 10 dias
      const pago = atendido && !(recente && n % 3 === 0) && n % 13 !== 5; // alguns ainda não pagos
      consultas.push({
        id: id++,
        pacienteId: pacientes[i].id,
        data: textoData(dia),
        hora,
        duracao,
        valor,
        atendido,
        pago,
        dataPagamento: pago ? textoData(new Date(dia.getFullYear(), dia.getMonth(), dia.getDate() + (n % 4))) : '',
        descricao: atendido ? descricaoDaSessao(i, sessoesAtendidas[i]++) : (faltou ? 'Paciente não compareceu e não avisou. Enviada mensagem para remarcar.' : ''),
      });
    });
  }
  // pagamento nunca no futuro
  for (const c of consultas) if (c.dataPagamento > textoData(agora)) c.dataPagamento = textoData(agora);

  // ----- gastos: últimos 3 meses e mês atual -----
  const despesas = [];
  for (let meses = -3; meses <= 0; meses++) {
    const base = new Date(agora.getFullYear(), agora.getMonth() + meses, 1);
    GASTOS_FIXOS_EXEMPLO.forEach(([dia, categoria, descricao, valor]) => {
      const data = new Date(base.getFullYear(), base.getMonth(), dia);
      if (data > agora) return; // só lança o que já venceu
      if (categoria === 'Energia elétrica') valor = [398.2, 412.37, 389.85, 436.1][meses + 3];
      if (categoria === 'Água') valor = [109.6, 118.4, 104.75, 121.3][meses + 3];
      despesas.push({ id: id++, data: textoData(data), categoria, descricao, valor });
    });
    // gastos variáveis do mês
    const extras = [
      [8, 'Material de escritório', 'Papel A4, canetas e pastas', 147.8],
      [12, 'Limpeza', 'Produtos de limpeza', 96.5],
      [18, 'Outros', 'Café, água e lanches para a recepção', 135],
    ];
    if (meses === -1) extras.push([22, 'Outros', 'Manutenção do ar-condicionado', 280]);
    for (const [dia, categoria, descricao, valor] of extras) {
      const data = new Date(base.getFullYear(), base.getMonth(), dia);
      if (data <= agora) despesas.push({ id: id++, data: textoData(data), categoria, descricao, valor });
    }
  }

  // mantém os usuários e a configuração de e-mail; troca o resto
  dados.pacientes = pacientes;
  dados.consultas = consultas;
  dados.despesas = despesas;
  salvar();
}

// Botão na tela "Configuração de e-mail"
document.getElementById('btn-exemplo').addEventListener('click', () => {
  if (!confirm('Isso vai SUBSTITUIR os pacientes, consultas e gastos atuais pelos dados de exemplo. Continuar?')) return;
  carregarDadosExemplo();
  alert('Dados de exemplo carregados!');
  mostrarTela('agenda');
});

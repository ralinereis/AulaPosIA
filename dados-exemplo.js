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
    observacoes: i === 5 ? 'Responsável: Cláudia Santos Moreira (mãe)' : '',
  }));

  // ----- consultas semanais: cerca de 3 meses para trás e 3 para frente -----
  const consultas = [];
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

// =====================================================================
//  Sistema da Clínica de Psicologia
//  Sem servidor e sem banco de dados: os dados ficam salvos no próprio
//  navegador usando o localStorage.
// =====================================================================

// ---------- 1. DADOS ----------

// Lê os dados salvos no navegador (ou cria os dados iniciais na primeira vez)
let dados = JSON.parse(localStorage.getItem('clinica')) || {
  usuarios: [{ nome: 'Administrador', email: 'admin@clinica.com', senha: '123456' }],
  pacientes: [],
  consultas: [],
  email: { ativo: false, destino: '', horario: '08:00', servico: '', modelo: '', chave: '', ultimoEnvio: '' },
};

// Grava os dados no navegador. Chamada depois de toda alteração.
function salvar() {
  localStorage.setItem('clinica', JSON.stringify(dados));
}

// Gera um número de identificação único para cada registro
function novoId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

// ---------- 2. FUNÇÕES DE APOIO ----------

const $ = (id) => document.getElementById(id);

// Formata 150 -> "R$ 150,00"
function dinheiro(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Formata "2026-12-05" -> "05/12/2026"
function dataBR(data) {
  if (!data) return '';
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}

// Data de hoje no formato "AAAA-MM-DD"
function hoje() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Evita que textos digitados virem código HTML na tela
function texto(valor) {
  const div = document.createElement('div');
  div.textContent = valor ?? '';
  return div.innerHTML;
}

// "10:30" -> 630 (minutos desde a meia-noite), para comparar horários
function minutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

// 630 -> "10:30"
function paraHora(totalMinutos) {
  return String(Math.floor(totalMinutos / 60)).padStart(2, '0') + ':' + String(totalMinutos % 60).padStart(2, '0');
}

// Tempo da consulta em minutos (consultas antigas, sem tempo salvo, contam 50 minutos)
function duracaoDe(consulta) {
  return consulta.duracao || 50;
}

// "10:00 às 10:50"
function horario(consulta) {
  return `${consulta.hora} às ${paraHora(minutos(consulta.hora) + duracaoDe(consulta))}`;
}

function nomeDoPaciente(id) {
  const p = dados.pacientes.find((p) => p.id === id);
  return p ? p.nome : '(paciente excluído)';
}

// ---------- 3. LOGIN ----------

$('form-login').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const email = $('login-email').value.trim().toLowerCase();
  const senha = $('login-senha').value;
  const usuario = dados.usuarios.find((u) => u.email === email && u.senha === senha);

  if (!usuario) {
    $('login-erro').textContent = 'E-mail ou senha incorretos.';
    return;
  }
  sessionStorage.setItem('usuarioLogado', usuario.email); // fica logado até fechar o navegador
  entrarNoSistema();
});

function entrarNoSistema() {
  $('tela-login').classList.add('escondido');
  $('sistema').classList.remove('escondido');
  mostrarTela('agenda');
}

$('btn-sair').addEventListener('click', () => {
  sessionStorage.removeItem('usuarioLogado');
  location.reload();
});

// ---------- 4. MENU (troca de telas) ----------

function mostrarTela(nome) {
  document.querySelectorAll('.tela').forEach((tela) => tela.classList.add('escondido'));
  $(nome).classList.remove('escondido');
  document.querySelectorAll('nav button[data-tela]').forEach((b) => b.classList.toggle('ativo', b.dataset.tela === nome));

  if (nome === 'pacientes') listarPacientes();
  if (nome === 'agenda') desenharCalendario();
  if (nome === 'financeiro') listarFinanceiro();
  if (nome === 'configuracao') carregarConfiguracaoEmail();
}

document.querySelectorAll('nav button[data-tela]').forEach((botao) => {
  botao.addEventListener('click', () => mostrarTela(botao.dataset.tela));
});

// ---------- 5. PACIENTES ----------

function listarPacientes() {
  const busca = $('pac-busca').value.toLowerCase();
  const lista = dados.pacientes
    .filter((p) => p.nome.toLowerCase().includes(busca))
    .sort((a, b) => a.nome.localeCompare(b.nome));

  $('lista-pacientes').innerHTML = lista.length === 0
    ? '<tr><td colspan="5" class="cinza">Nenhum paciente cadastrado.</td></tr>'
    : lista.map((p) => `
      <tr>
        <td>${texto(p.nome)}</td>
        <td>${texto(p.telefone)}</td>
        <td>${texto(p.email)}</td>
        <td>${p.valor ? dinheiro(p.valor) : ''}</td>
        <td>
          <button class="pequeno secundario" onclick="editarPaciente(${p.id})">Editar</button>
          <button class="pequeno perigo" onclick="excluirPaciente(${p.id})">Excluir</button>
        </td>
      </tr>`).join('');
}

$('pac-busca').addEventListener('input', listarPacientes);

$('form-paciente').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const id = Number($('pac-id').value);
  const paciente = {
    id: id || novoId(),
    nome: $('pac-nome').value.trim(),
    telefone: $('pac-telefone').value.trim(),
    email: $('pac-email').value.trim(),
    nascimento: $('pac-nascimento').value,
    valor: Number($('pac-valor').value) || 0,
    observacoes: $('pac-obs').value.trim(),
  };

  if (id) {
    const posicao = dados.pacientes.findIndex((p) => p.id === id);
    dados.pacientes[posicao] = paciente; // atualiza
  } else {
    dados.pacientes.push(paciente);      // inclui
  }
  salvar();
  $('form-paciente').reset();
  $('pac-id').value = '';
  listarPacientes();
  alert('Paciente salvo!');
});

$('pac-cancelar').addEventListener('click', () => {
  $('form-paciente').reset();
  $('pac-id').value = '';
});

function editarPaciente(id) {
  const p = dados.pacientes.find((p) => p.id === id);
  $('pac-id').value = p.id;
  $('pac-nome').value = p.nome;
  $('pac-telefone').value = p.telefone;
  $('pac-email').value = p.email;
  $('pac-nascimento').value = p.nascimento;
  $('pac-valor').value = p.valor || '';
  $('pac-obs').value = p.observacoes;
  window.scrollTo(0, 0);
}

function excluirPaciente(id) {
  if (dados.consultas.some((c) => c.pacienteId === id)) {
    alert('Este paciente tem consultas na agenda e não pode ser excluído.');
    return;
  }
  if (!confirm('Excluir este paciente?')) return;
  dados.pacientes = dados.pacientes.filter((p) => p.id !== id);
  salvar();
  listarPacientes();
}

// ---------- 6. AGENDA ----------

let mesAtual = new Date();   // mês mostrado no calendário
let diaSelecionado = hoje(); // dia clicado

function desenharCalendario() {
  const ano = mesAtual.getFullYear();
  const mes = mesAtual.getMonth();
  const titulo = mesAtual.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  $('mes-titulo').textContent = titulo.charAt(0).toUpperCase() + titulo.slice(1); // "Dezembro de 2026"

  const primeiroDiaSemana = new Date(ano, mes, 1).getDay(); // 0 = domingo
  const totalDias = new Date(ano, mes + 1, 0).getDate();

  let html = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => `<div class="nome-dia">${d}</div>`).join('');
  for (let i = 0; i < primeiroDiaSemana; i++) html += '<div class="dia vazio"></div>';

  for (let dia = 1; dia <= totalDias; dia++) {
    const data = `${ano}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
    const consultasDoDia = dados.consultas.filter((c) => c.data === data).sort((a, b) => a.hora.localeCompare(b.hora));
    let classes = 'dia';
    if (data === hoje()) classes += ' hoje';
    if (data === diaSelecionado) classes += ' selecionado';

    html += `<div class="${classes}" onclick="selecionarDia('${data}')">
      <div class="numero">${dia}</div>
      ${consultasDoDia.map((c) => `<div class="consulta ${c.atendido ? 'atendido' : ''}" title="${horario(c)}">${c.hora} ${texto(nomeDoPaciente(c.pacienteId))}</div>`).join('')}
    </div>`;
  }
  $('calendario').innerHTML = html;
  preencherPacientesNaAgenda();
  listarConsultasDoDia();
}

function selecionarDia(data) {
  diaSelecionado = data;
  $('con-data').value = data;
  desenharCalendario();
}

$('mes-anterior').addEventListener('click', () => { mesAtual.setMonth(mesAtual.getMonth() - 1); desenharCalendario(); });
$('mes-seguinte').addEventListener('click', () => { mesAtual.setMonth(mesAtual.getMonth() + 1); desenharCalendario(); });

function preencherPacientesNaAgenda() {
  const selecionado = $('con-paciente').value;
  $('con-paciente').innerHTML = '<option value="">Selecione…</option>' +
    dados.pacientes.slice().sort((a, b) => a.nome.localeCompare(b.nome))
      .map((p) => `<option value="${p.id}">${texto(p.nome)}</option>`).join('');
  $('con-paciente').value = selecionado;
  if (!$('con-data').value) $('con-data').value = diaSelecionado;
  $('con-data').min = hoje(); // o calendário do campo não oferece dias passados
}

// Ao escolher o paciente, já sugere o valor da sessão dele
$('con-paciente').addEventListener('change', () => {
  const p = dados.pacientes.find((p) => p.id === Number($('con-paciente').value));
  if (p && p.valor) $('con-valor').value = p.valor;
});

$('form-consulta').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const data = $('con-data').value;
  const hora = $('con-hora').value;
  const duracao = Number($('con-duracao').value);
  const inicio = minutos(hora);
  const fim = inicio + duracao;

  // Regra: não pode agendar no passado (dia anterior, ou hoje num horário que já passou)
  const agora = new Date();
  const minutosAgora = agora.getHours() * 60 + agora.getMinutes();
  if (data < hoje() || (data === hoje() && inicio < minutosAgora)) {
    $('con-erro').textContent = 'Não é possível agendar em data ou horário que já passou.';
    return;
  }

  // Regra: o tempo de uma consulta não pode ocupar o tempo de outra no mesmo dia.
  // Há conflito quando uma começa antes da outra terminar.
  const conflito = dados.consultas.find((c) =>
    c.data === data && inicio < minutos(c.hora) + duracaoDe(c) && minutos(c.hora) < fim);
  if (conflito) {
    $('con-erro').textContent = `Horário ocupado: já existe consulta de ${nomeDoPaciente(conflito.pacienteId)} das ${horario(conflito)}.`;
    return;
  }
  dados.consultas.push({
    id: novoId(),
    pacienteId: Number($('con-paciente').value),
    data,
    hora,
    duracao,
    valor: Number($('con-valor').value) || 0,
    atendido: false,
    pago: false,
  });
  salvar();
  $('con-erro').textContent = '';
  $('con-hora').value = '';
  diaSelecionado = data;
  desenharCalendario();
});

function listarConsultasDoDia() {
  $('dia-titulo').textContent = 'Consultas de ' + dataBR(diaSelecionado);
  const lista = dados.consultas.filter((c) => c.data === diaSelecionado).sort((a, b) => a.hora.localeCompare(b.hora));
  $('lista-dia').innerHTML = lista.length === 0
    ? '<tr><td colspan="5" class="cinza">Nenhuma consulta neste dia.</td></tr>'
    : lista.map((c) => `
      <tr>
        <td>${horario(c)}</td>
        <td>${texto(nomeDoPaciente(c.pacienteId))}</td>
        <td>${caixaAtendido(c)}</td>
        <td>${caixaPago(c)}</td>
        <td><button class="pequeno perigo" onclick="excluirConsulta(${c.id})">Excluir</button></td>
      </tr>`).join('');
}

// Caixas de seleção (combobox) de "atendido" e "pago", usadas na agenda e no financeiro
function caixaAtendido(c) {
  return `<select class="situacao ${c.atendido ? 'sim' : 'nao'}" onchange="marcar(${c.id}, 'atendido', this.value === 'sim')">
    <option value="nao" ${c.atendido ? '' : 'selected'}>Não atendido</option>
    <option value="sim" ${c.atendido ? 'selected' : ''}>Atendido</option>
  </select>`;
}
function caixaPago(c) {
  return `<select class="situacao ${c.pago ? 'sim' : 'nao'}" onchange="marcar(${c.id}, 'pago', this.value === 'sim')">
    <option value="nao" ${c.pago ? '' : 'selected'}>Pendente</option>
    <option value="sim" ${c.pago ? 'selected' : ''}>Pago</option>
  </select>`;
}

// Marca "atendido" ou "pago" como sim/não (usado na agenda e no financeiro)
function marcar(id, campo, valor) {
  const consulta = dados.consultas.find((c) => c.id === id);
  consulta[campo] = valor;
  if (campo === 'pago') consulta.dataPagamento = valor ? hoje() : ''; // data em que o dinheiro entrou
  salvar();
  if (!$('agenda').classList.contains('escondido')) desenharCalendario();
  if (!$('financeiro').classList.contains('escondido')) listarFinanceiro();
}

function excluirConsulta(id) {
  if (!confirm('Excluir esta consulta?')) return;
  dados.consultas = dados.consultas.filter((c) => c.id !== id);
  salvar();
  desenharCalendario();
}

// ---------- 7. FINANCEIRO ----------

if (!dados.despesas) dados.despesas = []; // gastos da clínica (para quem já tinha dados salvos antes)

$('fin-mes').value = hoje().slice(0, 7); // mês atual (AAAA-MM)
$('fin-mes').addEventListener('change', listarFinanceiro);
$('desp-data').value = hoje();

// Entradas: consultas pagas. A data usada é a do pagamento (ou a da consulta, se não houver).
function entradas() {
  return dados.consultas
    .filter((c) => c.pago)
    .map((c) => ({ data: c.dataPagamento || c.data, descricao: 'Consulta – ' + nomeDoPaciente(c.pacienteId), categoria: 'Consultas', valor: c.valor }));
}

// Soma os valores de uma lista
function somar(lista) {
  return lista.reduce((total, item) => total + item.valor, 0);
}

// Lançar um gasto (com opção de repetir nos próximos meses)
$('form-despesa').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const repeticoes = Number($('desp-repetir').value); // 1 = só este mês, 12 = repetir
  const [ano, mes, dia] = $('desp-data').value.split('-').map(Number);

  for (let i = 0; i < repeticoes; i++) {
    const data = new Date(ano, mes - 1 + i, 1);                                   // mesmo dia, i meses depois
    const ultimoDia = new Date(data.getFullYear(), data.getMonth() + 1, 0).getDate(); // ex.: dia 31 vira 30 em abril
    dados.despesas.push({
      id: novoId() + i,
      data: `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(Math.min(dia, ultimoDia)).padStart(2, '0')}`,
      categoria: $('desp-categoria').value,
      descricao: $('desp-descricao').value.trim(),
      valor: Number($('desp-valor').value),
    });
  }
  salvar();
  $('form-despesa').reset();
  $('desp-data').value = hoje();
  listarFinanceiro();
  alert(repeticoes > 1 ? 'Gasto lançado para os próximos 12 meses!' : 'Gasto lançado!');
});

function excluirDespesa(id) {
  if (!confirm('Excluir este gasto?')) return;
  dados.despesas = dados.despesas.filter((d) => d.id !== id);
  salvar();
  listarFinanceiro();
}

function listarFinanceiro() {
  const mes = $('fin-mes').value;

  // --- Resumo do mês ---
  const entradasMes = entradas().filter((e) => e.data.startsWith(mes));
  const saidasMes = dados.despesas.filter((d) => d.data.startsWith(mes));
  const totalEntradas = somar(entradasMes);
  const totalSaidas = somar(saidasMes);
  const aReceber = somar(dados.consultas.filter((c) => c.data.startsWith(mes) && c.atendido && !c.pago));

  $('fin-entradas').textContent = dinheiro(totalEntradas);
  $('fin-saidas').textContent = dinheiro(totalSaidas);
  $('fin-saldo').textContent = dinheiro(totalEntradas - totalSaidas);
  $('fin-saldo').className = totalEntradas - totalSaidas >= 0 ? 'verde' : 'vermelho';
  $('fin-receber').textContent = dinheiro(aReceber);

  desenharGraficoMeses(mes);

  // --- Gastos por categoria (barras proporcionais ao maior gasto) ---
  const porCategoria = {};
  for (const d of saidasMes) porCategoria[d.categoria] = (porCategoria[d.categoria] || 0) + d.valor;
  const maior = Math.max(...Object.values(porCategoria), 1);
  $('gastos-categoria').innerHTML = Object.keys(porCategoria).length === 0
    ? '<p class="cinza">Nenhum gasto lançado neste mês.</p>'
    : Object.entries(porCategoria).sort((a, b) => b[1] - a[1]).map(([categoria, valor]) => `
      <div class="barra-linha">
        <span>${texto(categoria)}</span>
        <div class="barra"><div class="barra-cheia vermelho-fundo" style="width:${(valor / maior) * 100}%"></div></div>
        <b>${dinheiro(valor)} (${Math.round((valor / totalSaidas) * 100)}%)</b>
      </div>`).join('');

  // --- Fluxo de caixa: entradas e saídas juntas, em ordem de data, com saldo acumulado ---
  const movimentos = [
    ...entradasMes.map((e) => ({ ...e, tipo: 'entrada' })),
    ...saidasMes.map((d) => ({ ...d, tipo: 'saida' })),
  ].sort((a, b) => a.data.localeCompare(b.data));

  let saldo = 0;
  $('lista-fluxo').innerHTML = movimentos.length === 0
    ? '<tr><td colspan="7" class="cinza">Nenhum movimento neste mês.</td></tr>'
    : movimentos.map((m) => {
      saldo += m.tipo === 'entrada' ? m.valor : -m.valor;
      return `
      <tr>
        <td>${dataBR(m.data)}</td>
        <td>${texto(m.descricao)}</td>
        <td>${texto(m.categoria)}</td>
        <td class="verde">${m.tipo === 'entrada' ? dinheiro(m.valor) : ''}</td>
        <td class="vermelho">${m.tipo === 'saida' ? dinheiro(m.valor) : ''}</td>
        <td class="${saldo >= 0 ? 'verde' : 'vermelho'}"><b>${dinheiro(saldo)}</b></td>
        <td>${m.tipo === 'saida' ? `<button class="pequeno perigo" onclick="excluirDespesa(${m.id})">Excluir</button>` : ''}</td>
      </tr>`;
    }).join('');

  // --- Consultas do mês (marcar atendido e pago) ---
  const lista = dados.consultas
    .filter((c) => c.data.startsWith(mes))
    .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));

  $('lista-financeiro').innerHTML = lista.length === 0
    ? '<tr><td colspan="5" class="cinza">Nenhuma consulta neste mês.</td></tr>'
    : lista.map((c) => `
      <tr>
        <td>${dataBR(c.data)} ${horario(c)}</td>
        <td>${texto(nomeDoPaciente(c.pacienteId))}</td>
        <td>${dinheiro(c.valor)}</td>
        <td>${caixaAtendido(c)}</td>
        <td>${caixaPago(c)}</td>
      </tr>`).join('');
}

// Gráfico de barras simples (feito com HTML e CSS): entradas x saídas nos 6 meses até o mês escolhido
function desenharGraficoMeses(mesEscolhido) {
  const [ano, mes] = mesEscolhido.split('-').map(Number);
  const meses = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(ano, mes - 1 - i, 1);
    const chave = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    meses.push({
      chave,
      nome: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
      entrada: somar(entradas().filter((e) => e.data.startsWith(chave))),
      saida: somar(dados.despesas.filter((x) => x.data.startsWith(chave))),
    });
  }
  const maior = Math.max(...meses.map((m) => Math.max(m.entrada, m.saida)), 1);
  $('grafico-meses').innerHTML = meses.map((m) => `
    <div class="grafico-mes">
      <div class="grafico-barras">
        <div class="coluna verde-fundo" style="height:${(m.entrada / maior) * 100}%" title="Entradas: ${dinheiro(m.entrada)}"></div>
        <div class="coluna vermelho-fundo" style="height:${(m.saida / maior) * 100}%" title="Saídas: ${dinheiro(m.saida)}"></div>
      </div>
      <div class="grafico-nome">${m.nome}</div>
      <div class="grafico-saldo ${m.entrada - m.saida >= 0 ? 'verde' : 'vermelho'}">${dinheiro(m.entrada - m.saida)}</div>
    </div>`).join('');
}

// ---------- 8. CONFIGURAÇÃO E ENVIO DE E-MAIL ----------

function carregarConfiguracaoEmail() {
  const e = dados.email;
  $('email-ativo').value = e.ativo ? 'sim' : 'nao';
  $('email-destino').value = e.destino;
  $('email-horario').value = e.horario;
  $('email-servico').value = e.servico;
  $('email-modelo').value = e.modelo;
  $('email-chave').value = e.chave;
  $('email-status').textContent = e.ultimoEnvio ? 'Último envio: ' + dataBR(e.ultimoEnvio) : 'Nenhum e-mail enviado ainda.';
  $('email-previa').textContent = montarResumo();
}

$('form-email').addEventListener('submit', (evento) => {
  evento.preventDefault();
  dados.email.ativo = $('email-ativo').value === 'sim';
  dados.email.destino = $('email-destino').value.trim();
  dados.email.horario = $('email-horario').value;
  dados.email.servico = $('email-servico').value.trim();
  dados.email.modelo = $('email-modelo').value.trim();
  dados.email.chave = $('email-chave').value.trim();
  salvar();
  alert('Configuração salva!');
});

// Texto do e-mail: agenda de hoje + pagamentos pendentes
function montarResumo() {
  const consultasHoje = dados.consultas.filter((c) => c.data === hoje()).sort((a, b) => a.hora.localeCompare(b.hora));
  const pendentes = dados.consultas.filter((c) => c.atendido && !c.pago);

  let msg = `Resumo da clínica – ${dataBR(hoje())}\n\nAgenda de hoje:\n`;
  msg += consultasHoje.length
    ? consultasHoje.map((c) => `  ${horario(c)} - ${nomeDoPaciente(c.pacienteId)}`).join('\n')
    : '  Nenhuma consulta.';
  msg += '\n\nAtendidos com pagamento pendente:\n';
  msg += pendentes.length
    ? pendentes.map((c) => `  ${dataBR(c.data)} - ${nomeDoPaciente(c.pacienteId)} - ${dinheiro(c.valor)}`).join('\n')
    : '  Nenhum.';
  return msg;
}

// Envia pelo EmailJS (serviço gratuito que envia e-mail direto do navegador)
async function enviarEmail() {
  const e = dados.email;
  const resposta = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: e.servico,
      template_id: e.modelo,
      user_id: e.chave,
      template_params: { to_email: e.destino, assunto: 'Resumo diário da clínica', mensagem: montarResumo() },
    }),
  });
  if (!resposta.ok) throw new Error(await resposta.text());
  dados.email.ultimoEnvio = hoje();
  salvar();
}

$('btn-enviar-agora').addEventListener('click', async () => {
  const e = dados.email;
  if (!e.destino) { alert('Informe e salve o e-mail de destino.'); return; }

  if (e.servico && e.modelo && e.chave) {
    try {
      await enviarEmail();
      alert('E-mail enviado para ' + e.destino);
    } catch (erro) {
      alert('Não foi possível enviar: ' + erro.message);
    }
  } else {
    // Sem EmailJS: abre o programa de e-mail do computador com o resumo pronto
    location.href = `mailto:${e.destino}?subject=${encodeURIComponent('Resumo diário da clínica')}&body=${encodeURIComponent(montarResumo())}`;
  }
  carregarConfiguracaoEmail();
});

// Verifica a cada minuto se já passou do horário e se o e-mail de hoje ainda não foi enviado.
// Como não há servidor, o envio automático acontece quando o sistema está aberto no navegador.
function verificarEnvioAutomatico() {
  const e = dados.email;
  const agora = new Date().toTimeString().slice(0, 5); // "HH:MM"
  if (e.ativo && e.servico && e.modelo && e.chave && e.destino && agora >= e.horario && e.ultimoEnvio !== hoje()) {
    enviarEmail().catch((erro) => console.log('Falha no envio automático:', erro.message));
  }
}
setInterval(verificarEnvioAutomatico, 60 * 1000);

// ---------- 9. INÍCIO ----------

salvar(); // garante que os dados iniciais fiquem gravados
if (sessionStorage.getItem('usuarioLogado')) {
  entrarNoSistema();
  verificarEnvioAutomatico();
}

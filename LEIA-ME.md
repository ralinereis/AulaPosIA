# Sistema da Clínica de Psicologia (projeto da faculdade)

Sistema web simples feito só com **HTML, CSS e JavaScript**.
Não usa Node.js, não usa banco de dados e não precisa instalar nada.

## Como abrir
Dê dois cliques no arquivo **`index.html`**. Ele abre no navegador (Chrome, Edge ou Firefox).

**Login inicial:** `admin@clinica.com` / senha `123456`

## Arquivos
| Arquivo | O que faz |
|---|---|
| `index.html` | Estrutura das telas (login, pacientes, agenda, financeiro, configuração de e-mail) |
| `style.css` | Aparência (cores, calendário, tabelas, versão para celular) |
| `script.js` | Toda a lógica, separada em partes numeradas e comentadas |

## Telas
1. **Login**: confere o e-mail e a senha. Quem não fez login não vê o sistema.
2. **Pacientes**: cadastrar, buscar, editar e excluir pacientes. Um paciente que tem consulta marcada não pode ser excluído.
3. **Agenda**: calendário do mês. Ao clicar em um dia, aparecem as consultas daquele dia e o formulário para agendar. Cada consulta tem um **tempo** (30 min, 45 min, 50 min, 1 h, 1h30 ou 2 h). O sistema não deixa marcar uma consulta que ocupe o tempo de outra: por exemplo, se existe uma das 10:00 às 10:50, não aceita 10:30, mas aceita 10:50.
4. **Financeiro** (fluxo de caixa do mês escolhido):
   - Resumo: **entradas** (consultas pagas), **saídas** (gastos), **saldo** e **a receber** (atendido e não pago).
   - Gráfico de barras com entradas e saídas dos últimos 6 meses.
   - **Lançar gasto**: data, categoria (Funcionários, Aluguel, Internet, Telefone, Energia, Água, Material, Limpeza, Impostos, Outros), descrição e valor. Gastos fixos, como salário e internet, podem ser repetidos automaticamente nos próximos 11 meses.
   - Gastos do mês por categoria, com a porcentagem de cada uma.
   - Fluxo de caixa: entradas e saídas em ordem de data, com o saldo acumulado.
   - Consultas do mês com as caixas **Atendido?** e **Pago?**.
5. **Configuração de e-mail**: e-mail de destino, horário e “enviar todos os dias”. O resumo traz a agenda do dia e os pacientes atendidos que ainda não pagaram.

## Onde ficam os dados?
Os dados ficam no **localStorage** do navegador, um espaço que cada navegador oferece para os sites guardarem informações.
- Os dados continuam lá mesmo depois de fechar o navegador ou desligar o computador.
- Eles ficam **só naquele navegador e naquele computador**. Em outro computador o sistema começa vazio.
- Limpar os dados de navegação apaga os dados do sistema.

## Envio de e-mail
Sem servidor, o navegador não consegue enviar e-mail sozinho. Por isso existem duas formas:

**A) Sem cadastro em nenhum serviço:** o botão **Enviar agora** abre o seu programa de e-mail (Outlook, Gmail etc.) com o resumo já escrito. É só clicar em enviar.

**B) Envio automático todos os dias, pelo EmailJS (grátis, 200 e-mails/mês):**
1. Crie uma conta em https://www.emailjs.com
2. **Email Services → Add New Service → Gmail**, conecte o seu Gmail e copie o **Service ID**.
3. **Email Templates → Create New Template**:
   - *To Email*: `{{to_email}}`
   - *Subject*: `{{assunto}}`
   - *Content*: `{{mensagem}}`
   - Salve e copie o **Template ID**.
4. **Account → General** e copie a **Public Key**.
5. No sistema, em **Configuração de e-mail**, preencha os 3 campos, o e-mail de destino e o horário. Marque “Enviar resumo automaticamente” e salve.

O envio automático acontece **quando o sistema está aberto** no navegador: a cada minuto ele confere se já passou do horário e se o e-mail de hoje ainda não foi enviado. Ele envia **uma vez por dia**.

## Limitações (por ser um projeto acadêmico simples)
- A senha fica guardada sem criptografia no navegador. Num sistema real, o login seria verificado num servidor e a senha seria guardada com hash.
- Os dados não são compartilhados entre computadores, porque não há banco de dados.
- Num sistema real, os dados de pacientes são sensíveis e precisam seguir a LGPD.

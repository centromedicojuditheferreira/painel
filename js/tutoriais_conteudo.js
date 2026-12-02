/* ═══════════════════════════════════════════════════════════════════
   TUT v1.0 — o CONTEÚDO dos tutoriais do Cortex (27/10/2026)
   Para mudar um texto: edite aqui e SUBA a versao daquele tutorial — ele
   reabre uma vez para todas, marcado "Atualizado".
   Campos: titulo, secao, resumo (cartão da aba Tutoriais), versao,
   telas (destinos do menu onde o "?" abre e onde abre sozinho; vazio = Manual geral),
   ondeAbre (texto do "Não mostrar de novo ao abrir …"), adm (só a Administração vê),
   passos: [{ t: título, p: texto, e: quadro de destaque, img: arquivo em img/guia/ (larga:true = print de tela larga), vis: desenho }]
   O aviso "Achou algo errado…? Avise a Administração." entra sozinho no último passo.
   [CONFIRMAR] = rascunho à espera do Gabriel; sai do texto antes de ir para a recepção.
   ═══════════════════════════════════════════════════════════════════ */
var TUT_CONTEUDO = {

  geral: {
    titulo: 'Manual geral da recepção', secao: 'Comece por aqui', versao: 4, telas: [],
    resumo: 'Todas as obrigações da recepção no Cortex, na ordem do dia: chegar, atender, cobrar, fechar.',
    passos: [
      { vis: function(){ return TUT.icone('C'); }, t: 'O Cortex em um minuto',
        p: 'O Cortex mostra <b>tudo o que a recepção precisa resolver</b>: guias, cadastros, cortes, mensagens que não saíram, a conferência dos profissionais, o caixa e a conveniência.',
        e: '<b>Vermelho = obrigação.</b> A tela <b>Início</b> lista tudo o que há para resolver; os números vermelhos no menu dizem quanto falta em cada tela.<br>Em cada tela, o botão <b>?</b> no canto de cima abre o tutorial daquela tela. Todos ficam também no menu, em <b>Ajuda → Tutoriais</b>.' },

      { vis: function(){ return TUT.linha([['Entrou', 'Avisos', 'ligar, uma vez'], ['Pendência', 'Aviso', 'no canto da tela', 'quente'], ['De 20 em 20 min', 'Lembrete', 'até resolver']]); },
        t: 'Os avisos do navegador são obrigatórios',
        p: 'Na primeira entrada, o Cortex pede para <b>ligar os avisos</b> do navegador e manda um aviso de teste. Sem os avisos ligados, a recepção não entra.',
        e: 'Com pendência aberta, o aviso aparece no canto da tela e repete <b>de 20 em 20 minutos</b> até resolver; pendência nova avisa na hora.<br>O Cortex precisa estar <b>aberto em alguma aba</b> (pode ficar minimizado). Se o sininho vermelho aparecer no alto da tela, os avisos caíram: clique nele.' },

      { vis: function(){ return TUT.linha([['Agora', 'Cartões', 'o que é de hoje', 'quente'], ['Para resolver', 'Lista', 'em grupos, por prioridade'], ['Tudo em dia', 'Calmo', 'nada pendente', 'ok']]); },
        t: 'Início: tudo numa tela só',
        p: 'A tela <b>Início</b> é a primeira. Em cima, <b>Agora</b>: o que é de hoje, na hora (consulta de hoje sem guia, paciente para cobrar, gaveta, profissionais). Embaixo, <b>Para resolver</b>: uma lista só, em grupos.',
        e: '<b>Cada linha abre e resolve ali mesmo</b>, sem trocar de tela. O nome do grupo leva à tela inteira.<br>Quando não há nada, aparece <b>Tudo em dia</b>.' },

      { vis: function(){ return TUT.linha([['Chegou', 'Gaveta', 'conte o dinheiro'], ['Saiu por último', 'Gaveta', 'conte de novo', 'quente']]); },
        t: 'Ao chegar: contar a gaveta',
        p: 'Na primeira entrada do dia, antes de abrir o Cortex, conte o dinheiro da gaveta, cédula por cédula e moeda por moeda, e toque em <b>Enviar contagem</b>.',
        e: 'Conte com calma: o número que você digita fica registrado com o seu nome e a hora.<br>Se o Cortex mostrar o quadrado <b>Gaveta: contar de novo</b>, conte outra vez. Se mostrar <b>Gaveta: diferença</b>, abra, confira o Feegow e a conveniência e escreva o que encontrou.' },

      { vis: function(){ return TUT.linha([['Abriu', 'Feegow', 'corrija lá'], ['Volte', 'Cortex', 'marque o que fez', 'quente'], ['Até 30 min', 'Some', 'o sistema confere', 'ok']]); },
        t: 'A regra de todas as telas',
        p: 'Quase tudo se corrige <b>no Feegow</b>. O Cortex só mostra o problema e confere se foi resolvido.<br><b>1.</b> Corrija no Feegow.<br><b>2.</b> Volte ao Cortex e marque <b>O que você fez?</b> (com uma anotação: protocolo, com quem falou).<br><b>3.</b> A linha some sozinha quando o sistema confirmar.',
        e: '<b>Marcar "Resolvido" sem resolver não adianta:</b> em 30 minutos a linha volta, e a Administração é avisada de que foi marcado e não foi feito.<br>Marcar o que fez também evita que duas pessoas corrijam a mesma coisa.' },

      { vis: function(){ return '<div class="gd-faq"><b style="color:var(--vermelho)">!</b></div>'; },
        t: 'Agenda: consulta sem guia',
        p: 'A <b>Agenda</b> lista, dia a dia, as consultas com problema de guia (as mesmas do Início, com as datas para folhear).<br><b>Hoje sem guia</b> vem sempre primeiro: <b>não atender</b> sem a guia. Avise o paciente agora. Se a guia não entrar antes do horário, desmarque no Feegow.',
        e: '<b>Sem guia</b> ou <b>Saldo esgotado</b>: solicitar a guia (ou a renovação) ou desmarcar.<br><b>Sem carteirinha</b>, <b>Procedimento errado</b>, <b>Guia de outra terapia</b>: corrigir no Feegow.<br><b>Renovação de validade Unimed</b> (botão no alto da Agenda): só para guia que teve a <b>data renovada</b>. Guia nova não entra ali: o sistema traz sozinho.' },

      { vis: function(){ return TUT.icone('F'); }, t: 'Cadastros',
        p: 'Uma linha por paciente com cadastro errado no Feegow: convênio trocado, procedimento errado, paciente duplicado, carteirinha repetida, guia sem ficha.',
        e: 'Carteirinha que começa com <b>0178</b> é <b>Unimed Local</b>. Qualquer outra é <b>Intercâmbio</b>.<br><b>Nunca junte</b> fichas com CPF de zeros ou carteirinha 0 ou 01: são pessoas diferentes.<br>O sistema confere de novo a cada 15 minutos.' },

      { vis: function(){ return '<div class="gd-faq"><b style="color:var(--vermelho)">✕</b></div>'; },
        t: 'Nunca "excluir todas" no Feegow',
        p: 'Ao apagar consultas de uma série no Feegow, use <b>somente este</b> ou <b>deste dia em diante</b>. <b>Nunca</b> use "excluir todas": isso apaga também as consultas que já passaram, e elas fazem falta no faturamento.',
        e: 'Se uma série for apagada inteira, ela aparece na tela <b>Exclusões</b>. Lá, responda <b>Quem apagou?</b> e <b>O que você fez?</b>: restaure no Feegow ou marque <b>Estava certo apagar</b>. Esse último passa pela aprovação da Administração.' },

      { vis: function(){ return TUT.linha([['Segunda a sexta', '21h', 'horário do corte', 'fim'], ['Sábado', '11h', 'horário do corte', 'fim'], ['Guia a caminho', '20h', 'aguardar, uma vez só', 'quente']]); },
        t: 'Corte: até as 21h',
        p: 'Paciente que perdeu a cobertura vai para o <b>Corte</b> no <b>dia útil seguinte à última consulta coberta</b> (nunca no dia dela). Abra o próximo agendamento no Feegow, apague <b>este e os próximos</b> (nunca os anteriores) e assine no Cortex em <b>Excluí no Feegow</b>.',
        e: '<b>Guia a caminho?</b> Use <b>Aguardar 20h</b> e escolha o motivo. Vale <b>uma vez só</b> por corte: depois, é cortar. Só pode aguardar de novo depois que uma guia cobrir alguma consulta.<br>Guia solicitada segura no máximo 2 dias.<br>Paciente já cortado e marcado de novo sem a guia no sistema volta como <b>Remarcou sem guia</b>.' },

      { vis: function(){ return TUT.linha([['Apareceu', 'Falhas', 'abra a mensagem'], ['Mande', 'WhatsApp Web', 'a mensagem pronta', 'quente'], ['Mandou', 'Mandei', 'some da lista', 'ok']]); },
        t: 'Falhas: mensagem que não saiu',
        p: 'Quando o robô não consegue mandar um WhatsApp (confirmação, lembrete, aviso de guia, aviso ao profissional), ele aparece em <b>Falhas</b>.<br>Abra, toque em <b>Abrir no WhatsApp</b>, mande a mensagem pronta e toque em <b>Mandei</b>.',
        e: '<b>Sem celular?</b> Primeiro cadastre o celular do paciente no Feegow, depois mande.<br><b>Ninguém fica sem aviso.</b> Mensagem parada há mais de 2 horas é cobrada no Telegram.' },

      { vis: function(){ return TUT.linha([['Segunda', '18h', '1ª cobrança'], ['Terça', '9h', '2ª cobrança', 'quente'], ['Terça', '17h', 'última cobrança', 'fim']]); },
        t: 'Conferência dos profissionais',
        p: 'Toda semana os profissionais conferem a própria agenda no site deles. O papel de vocês: <b>tirar dúvidas, corrigir no Feegow o que eles pedirem e cobrar quem atrasar</b>.',
        e: 'Na hora de cobrar, aparece o quadrado vermelho <b>Profissionais</b>. Abra, mande a <b>mensagem pronta</b> pelo WhatsApp e toque em <b>Enviei</b>. Sem o Enviei em <b>40 minutos</b>, a Administração é avisada.<br>Todo <b>dia 1º</b> abrem os últimos dias do mês anterior: é o que gera o recibo do repasse. Quem não confirmar continua no quadrado e é cobrado <b>todo dia às 9h</b>, até confirmar.<br>A tela <b>Conferência</b> tem o manual completo.' },

      { vis: function(){ return TUT.linha([['Chegou', 'Cobrar', 'aparece no Início', 'quente'], ['Lance', 'Feegow', 'conta + pagamento'], ['Lançou', 'Some', 'em poucos minutos', 'ok']]); },
        t: 'Cobrar o paciente',
        p: 'Paciente <b>Particular ou Lev Soul</b> que chegou (Aguardando, Em atendimento, Atendido) aparece no cartão <b>Cobrar</b> do Início e na tela <b>Caixa</b> até o Feegow ter a <b>conta com o pagamento</b> e o valor certo.',
        e: '<b>Lev Soul: R$ 60 por sessão. Particular: o valor da agenda.</b> Lance no Feegow com a forma certa (dinheiro, Pix, débito ou crédito); o Cortex confere sozinho em poucos minutos.<br>Conta sem o pagamento, ou valor diferente, continua como pendência. Enquanto estiver lá, a Administração é avisada no Telegram.' },

      { vis: function(){ return TUT.icone('R$'); }, t: 'Conveniência',
        p: 'Toda venda passa pelo botão <b>Nova venda</b>, no canto de baixo da tela. Profissional pode pagar na hora ou <b>lançar na notinha</b>.<br>Mercadoria que chegou: registre em <b>Estoque → Nova entrada</b>.',
        e: '<b>Lançou errado?</b> Abra o lançamento (no Histórico ou na notinha) e use <b>Marcar como erro</b>, com o motivo. O estoque e o saldo voltam sozinhos.<br>Pagamento de notinha: abra a notinha do profissional → <b>Pagamento</b>.' },

      { vis: function(){ return TUT.linha([['Até', '21h', 'corte feito (sábado 11h)', 'fim'], ['A partir de', '21h', 'aparece "Fechar a gaveta"'], ['Quem fecha', 'Conta', 'a gaveta antes de sair', 'quente']]); },
        t: 'Ao fechar a clínica',
        p: 'Quem fecha a clínica toca em <b>Fechar a gaveta</b> e conta o dinheiro antes de sair.',
        e: 'Antes de sair, confira também se não ficou nenhum quadrado vermelho do <b>Corte</b>: o corte é às 21h (sábado, 11h).' }
    ]
  },

  conferencia: {
    titulo: 'Manual da conferência dos profissionais', secao: 'Profissionais', versao: 2, telas: ['conferencia'], ondeAbre: 'a Conferência',
    resumo: 'Como os profissionais confirmam a agenda, os prazos, os avisos e o que fazer quando eles apontam um erro.',
    passos: [
    { img: '4-agenda.jpg?v=1', t: 'O que é a conferência',
      p: 'Cada profissional confere a <b>própria agenda</b> pelo celular, no site <b>profissionais.levsoul.com.br</b>, e confirma que está tudo certo.',
      e: 'É por essa agenda que a clínica fatura e calcula o repasse. O papel de vocês: <b>tirar dúvidas, corrigir no Feegow e cobrar quem atrasar</b>.' },
    { img: '1-entrar.jpg?v=1', t: 'Primeiro acesso',
      p: 'O profissional recebe pelo WhatsApp da clínica a <b>mensagem de acesso</b>. Ele entra com o <b>e-mail do cadastro no Feegow</b> e a senha <b>0000</b>.',
      e: 'Não entrou? Quase sempre é o e-mail: abra o profissional aqui na Conferência e confira o <b>E-mail de entrada</b>; se estiver errado, toque em <b>Editar</b>. O 0000 não vence, vale até ele entrar. Errou a senha 5 vezes seguidas: espera 15 minutos.' },
    { img: '2-senha.jpg?v=1', t: 'Ele cria a senha dele',
      p: 'Na primeira entrada, o site pede uma <b>senha nova</b>, de pelo menos 4 caracteres. Daí em diante ele entra com ela.',
      e: 'Esqueceu a senha? Abra o profissional aqui na Conferência e toque em <b>Voltar para 0000</b>: sai a mensagem de acesso pronta para mandar a ele.' },
    { img: '3-tutorial-dia.jpg?v=1', t: 'Ele recebe um passo a passo',
      p: 'Logo depois, aparece um <b>passo a passo</b> explicando tudo, inclusive o prazo.',
      e: 'Ele pode rever quando quiser em <b>Como funciona</b>, dentro do site.' },
    { img: '4-agenda.jpg?v=1', t: 'Ele confere consulta por consulta',
      p: 'Cada consulta aparece com horário, paciente, convênio e a situação: <b>Atendido</b> ou <b>Não compareceu</b>.',
      e: 'Viu algo errado? Ele avisa vocês pelo WhatsApp e <b>não confirma ainda</b>. Ele só confirma <b>depois que tudo estiver corrigido e aparecendo no site</b>.' },
    { img: '5-confirmar.jpg?v=1', t: 'Confirma com uma selfie',
      p: 'Só pelo <b>celular</b>: ele marca a declaração e tira uma <b>selfie na hora</b>. <b>A selfie é a assinatura dele.</b>',
      e: 'A câmera não abre? Ele precisa permitir a câmera para o site no navegador do celular. Pelo computador ele vê a agenda, mas não confirma.' },
    { img: '6-confirmada.jpg?v=1', t: 'Agenda confirmada',
      p: 'Depois de confirmada, a agenda <b>não muda mais</b> pelo site. Ele pode baixar o comprovante em PDF.',
      e: 'Aqui na Conferência, ele sai de <b>Ainda não</b> e vai para <b>Confirmou</b>, e vocês conseguem ver a selfie. Confirmou com erro? Fale com a Administração.' },
    { vis: function(){ return TUT.linha([['Segunda', '8h', 'abre a semana anterior'], ['Segunda', '22h', 'prazo do profissional', 'quente'],
                                         ['Terça', '22h', 'última chance; depois trava', 'fim']]); },
      t: 'As datas',
      p: 'Toda <b>segunda, às 8h</b>, abre a agenda da semana anterior. O prazo que o profissional vê é <b>segunda, 22h</b>. Até <b>terça, 22h</b> ainda dá para confirmar (fica marcado como atrasado). Depois disso <b>trava</b> e segue para o faturamento como está.',
      e: '<b>Todo dia 1º:</b> abrem os últimos dias do mês anterior. É essa confirmação que gera o recibo do repasse, então tem que ser <b>no mesmo dia, o quanto antes</b>. Essa conferência <b>não trava</b>: fica aberta até o profissional confirmar.' },
    { vis: function(){ return TUT.linha([['Segunda', '18h', '1º aviso'], ['Terça', '9h', '2º aviso', 'quente'], ['Terça', '17h', 'último aviso', 'fim']]); },
      t: 'Os avisos',
      p: '<b>Mensagem de acesso:</b> sai quando o profissional começa ou quando ganha um 0000 novo, com o endereço, o e-mail e a senha.',
      e: '<b>Toda semana</b>, quem ainda não confirmou recebe um aviso de vocês na <b>segunda às 18h</b>, na <b>terça às 9h</b> e na <b>terça às 17h</b>. Os de terça deixam claro que <b>depois das 22h não dá mais para corrigir</b>.<br><b>Fim do mês:</b> dia 1º às <b>11h</b> e às <b>15h</b>; depois, <b>todo dia às 9h</b>, até confirmar. Domingo e feriado passam para o próximo dia aberto, às 9h. Quem não tem nenhuma consulta no período não é cobrado.<br>Na hora de cada aviso, aparece o quadrado vermelho <b>Profissionais</b> no alto da tela, com a mensagem pronta: abra o WhatsApp, envie e toque em <b>Enviei</b>. Sem o Enviei em <b>40 minutos</b>, a Administração é avisada no Telegram.' },
    { vis: function(){ return TUT.linha([['Passo 1', 'Feegow', 'corrija a consulta'], ['Passo 2', '15 min', 'espere o sistema ler'],
                                         ['Passo 3', 'Conferência', 'abra o profissional e confira', 'quente'], ['Passo 4', 'WhatsApp', 'avise o profissional', 'ok']]); },
      t: 'Quando ele avisa uma consulta errada',
      p: '<b>1.</b> Corrija no Feegow.<br><b>2.</b> Espere <b>15 minutos</b>.<br><b>3.</b> Aqui na Conferência, clique no profissional e veja, em <b>Consultas do período</b>, se a consulta já aparece certa.<br><b>4.</b> Apareceu certa? Avise o profissional que ele já pode conferir de novo e confirmar.',
      e: '<b>Não apareceu depois de 15 minutos?</b> Procure a Administração e conte o que foi corrigido (paciente, dia e horário).<br><b>Importante:</b> o profissional só confirma quando <b>tudo</b> estiver corrigido. Depois de confirmada, a agenda não muda mais.' },
    { vis: function(){ return TUT.icone('?'); },
      t: 'O que responder ao profissional',
      p: '<b>"Não consigo entrar."</b> Primeira vez: e-mail do cadastro + 0000. Depois: a senha que ele criou.<br><b>"Posso confirmar e corrigir depois?"</b> Não. Primeiro corrige, ele confere de novo, e só então confirma.',
      e: '<b>"Confirmei com erro."</b> Pelo site não muda mais: fale com a Administração.<br><b>"Perdi o prazo de segunda."</b> Ainda dá até terça, 22h. Depois, a agenda segue como está.' }
  ]
  },

  guias: {   /* GUIAS v1.0 (05/11/2026) */
    titulo: 'Manual da tela Guias', secao: 'Faturamento', versao: 1, telas: ['saldo'], ondeAbre: 'a tela Guias',
    resumo: 'Ver as guias que o sistema tem de cada paciente, quantas sessões restam e acusar guia que falta.',
    passos: [
    { vis: function(){ return TUT.icone('G'); }, t: 'Para que serve',
      p: 'A tela <b>Guias</b> mostra as guias Unimed que o sistema tem de cada paciente e <b>quantas sessões restam</b> em cada uma.',
      e: 'O número <b>Restam</b> é o mesmo que vai na mensagem de confirmação do WhatsApp. Pode passar esse número para o paciente.' },
    { vis: function(){ return TUT.linha([['Nome', '3 letras', 'ou mais'], ['Carteirinha', 'com ou sem ponto', ''], ['Nº da guia', 'do SGU', '']]); },
      t: 'Como procurar',
      p: 'Digite o <b>nome</b> do paciente (3 letras ou mais), a <b>carteirinha</b> ou o <b>número da guia</b>. A busca começa sozinha.',
      e: 'Na janela de cada consulta da <b>Agenda</b> aparece o mesmo resumo, no bloco <b>Guias deste paciente no sistema</b>.' },
    { vis: function(){ return TUT.linha([['Autorizadas', 'pela Unimed', ''], ['No faturamento', 'já usadas', ''], ['Feitas, a lançar', 'este mês', ''], ['Restam', 'o que sobra', 'ok']]); },
      t: 'O que cada número quer dizer',
      p: '<b>Autorizadas:</b> o que a Unimed liberou. <b>No faturamento:</b> sessões que já usaram a guia. <b>Feitas, a lançar:</b> sessões deste mês que o paciente já fez e ainda vão usar a guia. <b>Restam:</b> o que sobra.',
      e: '<b>Falta também conta</b> como sessão usada. Número em <b>laranja</b>: restam 2 ou menos, ou a guia vence em até 10 dias — hora de pedir a guia nova. Em <b>vermelho</b>: esgotada.' },
    { vis: function(){ return TUT.linha([['Está no SGU', 'Não aparece', 'aqui', 'quente'], ['Acusar', 'número da guia', ''], ['Entrou', 'some sozinha', '', 'ok']]); },
      t: 'Guia que não aparece',
      p: 'A guia <b>existe no SGU</b> e não aparece aqui? Toque em <b>Acusar guia que falta</b> e digite o número dela.',
      e: 'A acusação fica na lista <b>Guias acusadas</b> até a guia entrar no sistema; aí some sozinha e a consulta sai do vermelho. Se não entrar em 2 horas, a Administração é avisada.<br>' +
         'Se o Cortex disser que a guia <b>já está no sistema</b> mas a carteirinha não está na ficha de ninguém, o problema é o cadastro: coloque a carteirinha na ficha do paciente no Feegow. Em até 15 minutos a guia aparece.' }
  ]
  },

  levsoul: {   /* LEV SOUL · tutorial da recepção (etapa 07, 02/12/2026) */
    titulo: 'Manual da tela Lev Soul', secao: 'Assinaturas', versao: 1, telas: ['levsoul'], ondeAbre: 'a tela Lev Soul',
    resumo: 'Contratar, acompanhar assinantes, responder pedidos, cuidar das empresas e ver as comissões.',
    passos: [
    { vis: function(){ return TUT.icone('L'); }, t: 'Para que serve',
      p: 'A tela <b>Lev Soul</b> cuida das assinaturas: quem está contratando, quem já é assinante, o que os clientes pediram, as empresas parceiras e as suas comissões.',
      e: 'O número vermelho no menu é o total de coisas para resolver. <b>Pedidos dos clientes</b> têm resposta obrigatória.' },
    { vis: function(){ return TUT.linha([['Disse sim', 'Nova contratação', ''], ['Link', 'pelo robô', 'WhatsApp'], ['Aceitou e pagou', 'Assinante', '', 'ok']]); },
      t: 'Funil: contratar',
      p: 'Quando a pessoa disser sim, toque em <b>Nova contratação</b> com ela ainda na conversa, preencha e toque em <b>Gerar o link</b>. Depois, <b>Enviar pelo robô</b> (sai em até 1 minuto, das 8h às 20h).',
      e: 'Cada contratação mostra onde parou: não abriu, abriu e parou, aceitou e falta pagar. Parado há muito tempo, um toque de cuidado pelo WhatsApp costuma destravar.<br><b>Meu link</b>: quem assinar sozinho pelo seu link conta como seu.' },
    { vis: function(){ return TUT.linha([['Cartão', 'passa sozinho', 'todo mês', 'ok'], ['Pix', 'precisa lembrar', 'todo mês', 'quente']]); },
      t: 'Sempre ofereça o cartão',
      p: 'No cartão a mensalidade passa sozinha todo mês e não ocupa o limite: a pessoa não precisa lembrar de nada. No Pix, ela precisa pagar todo mês.',
      e: 'Quem já paga no Pix pode trocar sozinho: na <b>área do cliente</b> do site aparece o botão <b>Passar para o cartão</b> quando a próxima mensalidade já está gerada.' },
    { vis: function(){ return TUT.linha([['Em dia', '', '', 'ok'], ['Atrasada', 'sessão particular', 'R$ 150', 'quente'], ['Pausada', '1 mês', '']]); },
      t: 'Assinantes',
      p: 'Toque no nome para ver tudo: família, mensalidades, mensagens enviadas e comissões. Os lembretes de pagamento saem sozinhos pelo WhatsApp, às 9h, de segunda a sábado.',
      e: '<b>Mensalidade atrasada:</b> do dia seguinte ao vencimento em diante, a sessão é cobrada como <b>particular</b>, até o pagamento cair.<br><b>Registrar pagamento</b> é só para o que foi pago fora da plataforma.<br><b>Encerrar:</b> antes, ofereça a <b>pausa de 1 mês</b> (uma só): muita gente volta.' },
    { vis: function(){ return TUT.linha([['Pedido', 'do cliente', 'responder', 'quente'], ['Colaborador', '1ª mensagem', 'enviar'], ['Cadastro', 'sem CPF', 'completar no Feegow']]); },
      t: 'Pendências',
      p: '<b>Pedidos dos clientes</b> (família, remarcação, pausa, cancelamento, estorno): responda sempre. <b>Colaboradores: 1ª mensagem</b>: abra a conversa com o texto pronto, envie pelo WhatsApp da recepção e toque em <b>Já enviei</b>.',
      e: '<b>Cadastros sem Feegow:</b> o Lev Soul liga a pessoa ao Feegow <b>pelo CPF</b>. Peça o CPF e complete a ficha no Feegow; o Cortex atualiza sozinho.' },
    { vis: function(){ return TUT.linha([['Incluir', 'colaborador', ''], ['Administração', 'libera', 'no Telegram'], ['1ª mensagem', 'pela recepção', '', 'ok']]); },
      t: 'Empresas',
      p: 'Na empresa parceira, os colaboradores não pagam mensalidade e a sessão sai a <b>R$ 60</b>. A lista de cada empresa é mantida pela recepção: inclua o colaborador (nome e WhatsApp) e a Administração libera.',
      e: 'Liberado, ele aparece em <b>Pendências → Colaboradores: 1ª mensagem</b>. A família entra como dependente. Colaborador que saiu da empresa: <b>Desligar</b>, com o motivo.<br>Proposta de empresa pelo site é com a Administração.' },
    { vis: function(){ return TUT.linha([['Contratou', 'Aguardando', 'o 2º mês'], ['Pagou o 2º mês', 'Liberada', ''], ['Administração', 'Paga', '', 'ok']]); },
      t: 'Comissões',
      p: 'A comissão é sobre a <b>primeira mensalidade</b>: quem trouxe e quem fechou dividem; pelo seu link pessoal, ela é toda sua.',
      e: 'Ela só é liberada depois que o cliente paga o <b>segundo mês</b>. Se cancelar antes, é anulada.' }
  ]
  }
};

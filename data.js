window.SCRUM_DATA = {
  guideTopics: {
    intro: {
      title: "1. O que e Scrum?",
      html: `
        <p>Scrum e um framework leve para lidar com problemas complexos e entregar valor de forma adaptativa. Ele nao entrega um manual detalhado de tarefas; define limites, papeis e eventos para que o time aprenda continuamente.</p>
        <div class="info-box">
          <p>Ideia central: ciclos curtos de aprendizagem para reduzir risco e aumentar previsibilidade.</p>
        </div>
        <h3>Como Scrum funciona na pratica</h3>
        <ul>
          <li>O Product Owner ordena o Product Backlog para maximizar valor.</li>
          <li>O Scrum Team seleciona trabalho e cria um incremento por Sprint.</li>
          <li>Resultados sao inspecionados com stakeholders e o plano e adaptado.</li>
          <li>O ciclo se repete com aprendizado continuo.</li>
        </ul>
      `
    },
    values: {
      title: "2. Valores Scrum",
      html: `
        <p>Os cinco valores sustentam comportamento e tomada de decisao no Scrum. Sem eles, os eventos viram ritual e o framework perde poder de adaptacao.</p>
        <div class="tag-grid">
          <span class="tag tag-purple">Compromisso</span>
          <span class="tag tag-blue">Foco</span>
          <span class="tag tag-cyan">Abertura</span>
          <span class="tag tag-green">Respeito</span>
          <span class="tag tag-orange">Coragem</span>
        </div>
        <h3>Aplicacao no dia a dia</h3>
        <ul>
          <li>Compromisso com objetivos, nao com escopo fixo imutavel.</li>
          <li>Foco no que mais gera valor na Sprint atual.</li>
          <li>Abertura para tornar trabalho e problemas visiveis.</li>
          <li>Respeito por diferentes perspectivas e competencias.</li>
          <li>Coragem para tratar impedimentos e decisoes dificeis.</li>
        </ul>
      `
    },
    team: {
      title: "3. Time Scrum",
      html: `
        <p>O Scrum Team e uma unidade pequena, multifuncional e auto-gerenciavel. Nao ha sub-times ou hierarquias internas para dividir responsabilidade sobre entrega de valor.</p>
        <h3>Composicao</h3>
        <ul>
          <li>1 Product Owner.</li>
          <li>1 Scrum Master.</li>
          <li>Developers em numero suficiente para criar incrementos de valor.</li>
        </ul>
        <div class="warn-box">
          <p>Equipe grande demais aumenta coordenacao e reduz transparencia. Prefira times enxutos e com objetivo comum.</p>
        </div>
      `
    },
    events: {
      title: "4. Eventos Scrum",
      html: `
        <p>Scrum tem cinco eventos formais para criar cadencia de inspecao e adaptacao. Eles reduzem a necessidade de reunioes extras e aumentam previsibilidade.</p>
        <ul>
          <li>Sprint.</li>
          <li>Sprint Planning.</li>
          <li>Daily Scrum.</li>
          <li>Sprint Review.</li>
          <li>Sprint Retrospective.</li>
        </ul>
        <h3>Por que eventos importam</h3>
        <p>Sem cadencia, inspecao acontece tarde demais. Com cadencia, problemas aparecem cedo e custam menos para corrigir.</p>
      `
    },
    artifacts: {
      title: "5. Artefatos",
      html: `
        <p>Os artefatos representam trabalho e valor. Eles aumentam transparencia e apoiam boas decisoes durante a Sprint e no planejamento de produto.</p>
        <ul>
          <li>Product Backlog: lista ordenada do que pode gerar valor no produto.</li>
          <li>Sprint Backlog: plano dos Developers para atingir a Meta da Sprint.</li>
          <li>Incremento: soma dos itens concluídos com qualidade e usabilidade.</li>
        </ul>
        <div class="info-box">
          <p>Artefato sem transparencia suficiente leva a inspecao fraca e adaptacao ineficaz.</p>
        </div>
      `
    },
    commitments: {
      title: "6. Compromissos",
      html: `
        <p>Cada artefato possui um compromisso, que fornece foco e coerencia para decisao e priorizacao.</p>
        <div class="tag-grid">
          <span class="tag tag-blue">Meta do Produto</span>
          <span class="tag tag-purple">Meta da Sprint</span>
          <span class="tag tag-green">Definition of Done</span>
        </div>
        <ul>
          <li>Meta do Produto orienta evolucao de longo prazo.</li>
          <li>Meta da Sprint orienta o por que da Sprint atual.</li>
          <li>Definition of Done define nivel de qualidade para considerar trabalho concluido.</li>
        </ul>
      `
    },
    pillars: {
      title: "7. Pilares Empiricos",
      html: `
        <p>Scrum se apoia em empirismo: aprender com observacao e adaptar com base em evidencias, nao em suposicoes.</p>
        <h3>Os 3 pilares</h3>
        <ul>
          <li>Transparencia: estado real do trabalho deve estar visivel.</li>
          <li>Inspecao: artefatos e progresso sao revisados frequentemente.</li>
          <li>Adaptacao: desvios sao corrigidos rapidamente para reduzir risco.</li>
        </ul>
        <div class="warn-box">
          <p>Inspecao sem adaptacao gera desperdicio. Transparencia baixa gera decisoes ruins.</p>
        </div>
      `
    },
    sprint: {
      title: "8. A Sprint",
      html: `
        <p>A Sprint e o evento container do Scrum, com duracao fixa de ate um mes. Durante a Sprint, o Scrum Team trabalha para atingir uma Meta da Sprint e criar incremento de valor.</p>
        <h3>Regras essenciais</h3>
        <ul>
          <li>Nao se altera de forma a comprometer a Meta da Sprint.</li>
          <li>Qualidade nao pode diminuir.</li>
          <li>Escopo pode ser refinado entre PO e Developers conforme aprendizado.</li>
          <li>Nenhuma Sprint deve ficar sem resultado inspecionavel.</li>
        </ul>
      `
    },
    planning: {
      title: "9. Sprint Planning",
      html: `
        <p>A Sprint Planning inicia a Sprint e define um plano realista para trabalho e aprendizado do ciclo.</p>
        <h3>3 topicos da Sprint Planning</h3>
        <ul>
          <li>Por que esta Sprint e valiosa? (Meta da Sprint)</li>
          <li>O que pode ser feito nesta Sprint? (selecao de itens)</li>
          <li>Como o trabalho escolhido sera realizado? (plano tecnico)</li>
        </ul>
        <div class="timebox-grid">
          <div class="timebox-item"><strong>Sprint de 1 mes</strong><span>Timebox maximo: 8 horas</span></div>
          <div class="timebox-item"><strong>Sprint menor</strong><span>Timebox proporcionalmente menor</span></div>
        </div>
      `
    },
    daily: {
      title: "10. Daily Scrum",
      html: `
        <p>A Daily Scrum e um evento diario de 15 minutos para os Developers inspecionarem progresso e adaptarem o plano para as proximas 24 horas.</p>
        <h3>Objetivo</h3>
        <ul>
          <li>Melhorar foco e coordenacao.</li>
          <li>Identificar impedimentos rapidamente.</li>
          <li>Replanejar caminho para a Meta da Sprint.</li>
        </ul>
        <div class="info-box">
          <p>Formato da Daily e livre. O importante e sair com plano claro para avancar.</p>
        </div>
      `
    },
    review: {
      title: "11. Sprint Review",
      html: `
        <p>A Sprint Review inspeciona o incremento com stakeholders e adapta o Product Backlog com base em resultados, oportunidades e mudancas de contexto.</p>
        <h3>Participantes</h3>
        <ul>
          <li>Scrum Team completo.</li>
          <li>Stakeholders relevantes para negocio e produto.</li>
        </ul>
        <h3>Resultados esperados</h3>
        <ul>
          <li>Feedback sobre incremento entregue.</li>
          <li>Revisao de mercado, riscos e proximos passos.</li>
          <li>Atualizacao de prioridades no Product Backlog.</li>
        </ul>
      `
    },
    retro: {
      title: "12. Retrospectiva",
      html: `
        <p>A Sprint Retrospective foca em melhoria continua do modo de trabalho. O time analisa pessoas, colaboracao, processo, ferramentas e Definition of Done.</p>
        <h3>Perguntas uteis</h3>
        <ul>
          <li>O que ajudou a entrega de valor nesta Sprint?</li>
          <li>O que atrapalhou e como reduzir esse impacto?</li>
          <li>Qual melhoria concreta entra na proxima Sprint?</li>
        </ul>
        <div class="warn-box">
          <p>Sem acao pratica, retrospectiva vira ritual. Toda retro deve gerar melhoria testavel.</p>
        </div>
      `
    },
    definition: {
      title: "13. Definition of Done",
      html: `
        <p>A Definition of Done e um compromisso do Incremento. Ela descreve criterios de qualidade que precisam ser atendidos para um item ser considerado pronto.</p>
        <h3>Beneficios</h3>
        <ul>
          <li>Cria entendimento comum sobre qualidade.</li>
          <li>Evita trabalho parcialmente concluido ser reportado como pronto.</li>
          <li>Aumenta confianca no incremento apresentado na Review.</li>
        </ul>
        <div class="info-box">
          <p>Se um item nao atende a Definition of Done, ele nao entra no incremento final da Sprint.</p>
        </div>
      `
    }
  },

  quizQuestions: [
    { id: 1, topic: "roles", question: "Qual opcao melhor descreve a responsabilidade principal do Product Owner?", options: ["Garantir que todos sigam a Daily de 15 minutos", "Maximizar o valor do produto por meio da ordenacao do Product Backlog", "Aprovar tecnicamente todo item desenvolvido", "Distribuir tarefas individuais para cada Developer"], correct: 1, explanation: "O Product Owner e responsavel por maximizar valor e ordenar o Product Backlog." },
    { id: 2, topic: "roles", question: "No Scrum Team, quem e responsavel por remover impedimentos de forma efetiva junto ao sistema organizacional?", options: ["Somente o Product Owner", "Somente os Developers", "Scrum Master", "Gerente de Projetos"], correct: 2, explanation: "O Scrum Master atua como lider servidor e ajuda a remover impedimentos, inclusive fora do time." },
    { id: 3, topic: "roles", question: "Qual afirmacao esta correta sobre hierarquia no Scrum Team?", options: ["Existe hierarquia formal entre PO, SM e Developers", "Developers reportam ao Scrum Master", "Nao ha sub-times ou hierarquia interna no Scrum Team", "Somente o Product Owner toma decisoes de como desenvolver"], correct: 2, explanation: "O Scrum Team e uma unidade coesa e auto-gerenciavel, sem hierarquia interna." },
    { id: 4, topic: "roles", question: "Qual e um comportamento esperado dos Developers?", options: ["Esperar tarefas serem atribuidas pelo Scrum Master", "Criar plano da Sprint e se auto-organizar para cumprir a Meta da Sprint", "Evitar contato com stakeholders", "Alterar Meta da Sprint sem alinhamento"], correct: 1, explanation: "Developers se auto-gerenciam e criam o plano para atingir a Meta da Sprint." },
    { id: 5, topic: "roles", question: "O Scrum Master ajuda principalmente o Product Owner em:", options: ["Criar arquitetura tecnica do produto", "Gerenciar contratos comerciais", "Definir e comunicar metas de produto e tecnicas de backlog", "Executar testes automatizados"], correct: 2, explanation: "O Scrum Master apoia o PO em praticas de gestao de backlog e foco em valor." },
    { id: 6, topic: "roles", question: "Quem e responsavel pela qualidade no Scrum?", options: ["Somente o QA", "Somente o Scrum Master", "Somente o Product Owner", "Todo o Scrum Team"], correct: 3, explanation: "Qualidade e responsabilidade compartilhada, refletida na Definition of Done." },
    { id: 7, topic: "roles", question: "Um Product Owner eficaz deve:", options: ["Manter backlog secreto para evitar pressao", "Delegar ordenacao para stakeholders", "Tomar decisoes claras de priorizacao e valor", "Evitar contato com clientes"], correct: 2, explanation: "PO precisa tomar decisoes explicitas de priorizacao para maximizar valor." },
    { id: 8, topic: "roles", question: "Qual papel tem foco em coaching sobre Scrum na organizacao?", options: ["Developers", "Scrum Master", "Product Owner", "Stakeholders"], correct: 1, explanation: "Scrum Master promove entendimento e aplicacao correta do Scrum na organizacao." },
    { id: 9, topic: "roles", question: "Sobre composicao do Scrum Team, a alternativa correta e:", options: ["Pode haver varios Product Owners com poderes iguais", "Existe exatamente um Product Owner no Scrum Team", "Scrum Master nao faz parte do Scrum Team", "Developers nao participam de planejamento"], correct: 1, explanation: "Ha um Product Owner por Scrum Team, com responsabilidade clara sobre backlog." },
    { id: 10, topic: "roles", question: "Em um conflito de prioridades no backlog, a palavra final e de:", options: ["Scrum Master", "Stakeholder mais senior", "Product Owner", "Developer mais experiente"], correct: 2, explanation: "A ordenacao do Product Backlog e responsabilidade do Product Owner." },

    { id: 11, topic: "events", question: "Qual e o timebox maximo da Sprint para um contexto padrao Scrum?", options: ["1 semana", "2 semanas", "1 mes", "6 semanas"], correct: 2, explanation: "A Sprint tem duracao fixa de ate um mes." },
    { id: 12, topic: "events", question: "A Daily Scrum deve durar no maximo:", options: ["10 minutos", "15 minutos", "30 minutos", "45 minutos"], correct: 1, explanation: "A Daily Scrum tem timebox de 15 minutos." },
    { id: 13, topic: "events", question: "Qual evento encerra uma Sprint?", options: ["Sprint Planning", "Daily Scrum", "Sprint Review", "Backlog Refinement"], correct: 2, explanation: "A Sprint termina com a Sprint Review, seguida da Retrospective dentro do ciclo." },
    { id: 14, topic: "events", question: "Na Sprint Planning, o Scrum Team deve responder principalmente:", options: ["Quem sera promovido no time?", "Por que, o que e como para a Sprint", "Qual ferramenta usar no proximo trimestre", "Quanto custou a Sprint passada"], correct: 1, explanation: "Sprint Planning aborda valor da Sprint, selecao de trabalho e plano de execucao." },
    { id: 15, topic: "events", question: "Qual afirmacao sobre Sprint Review e correta?", options: ["Serve para avaliar desempenho individual", "E uma demonstracao formal sem discussao", "Inspeciona incremento e adapta backlog com stakeholders", "E opcional quando tudo deu certo"], correct: 2, explanation: "Review e colaborativa, orientada a feedback e adaptacao do backlog." },
    { id: 16, topic: "events", question: "Objetivo principal da Sprint Retrospective:", options: ["Repriorizar backlog", "Melhorar o modo de trabalho do time", "Aprovar release", "Definir orcamento anual"], correct: 1, explanation: "Retrospective foca melhoria continua de pessoas, processo e colaboracao." },
    { id: 17, topic: "events", question: "Se uma Sprint de 1 mes usa Sprint Planning, o timebox maximo recomendado e:", options: ["2 horas", "4 horas", "8 horas", "1 dia inteiro sem limite"], correct: 2, explanation: "Para Sprint de 1 mes, a Planning tem ate 8 horas de timebox." },
    { id: 18, topic: "events", question: "Quem participa da Daily Scrum?", options: ["Somente Scrum Master", "Somente Product Owner", "Developers; outros podem participar se util", "Somente stakeholders"], correct: 2, explanation: "Daily Scrum e para Developers; outras pessoas podem estar presentes sem tomar controle do evento." },
    { id: 19, topic: "events", question: "A Sprint pode ser cancelada por quem?", options: ["Scrum Master", "Developers", "Product Owner", "Stakeholders por voto"], correct: 2, explanation: "A autoridade para cancelar Sprint e do Product Owner." },
    { id: 20, topic: "events", question: "Qual evento existe para inspecionar adaptacao diaria rumo a Meta da Sprint?", options: ["Sprint Planning", "Daily Scrum", "Review", "Retrospective"], correct: 1, explanation: "Daily Scrum promove ajuste de curto prazo no plano da Sprint." },

    { id: 21, topic: "artifacts", question: "Qual artefato representa trabalho selecionado para a Sprint e plano para entrega?", options: ["Product Backlog", "Incremento", "Sprint Backlog", "Roadmap"], correct: 2, explanation: "Sprint Backlog contem itens selecionados e plano dos Developers." },
    { id: 22, topic: "artifacts", question: "Compromisso do Product Backlog:", options: ["Meta da Sprint", "Definition of Done", "Meta do Produto", "Roadmap"], correct: 2, explanation: "O compromisso do Product Backlog e a Meta do Produto." },
    { id: 23, topic: "artifacts", question: "Compromisso do Incremento:", options: ["Meta da Sprint", "Definition of Done", "Meta do Produto", "Plano de release"], correct: 1, explanation: "A Definition of Done garante qualidade consistente do incremento." },
    { id: 24, topic: "artifacts", question: "Quando um item pode ser considerado concluido?", options: ["Quando o Developer termina de codar", "Quando PO aceita verbalmente", "Quando atende a Definition of Done", "Quando entra em homologacao"], correct: 2, explanation: "Sem cumprir a Definition of Done, nao e considerado pronto." },
    { id: 25, topic: "artifacts", question: "Sobre Product Backlog, a alternativa correta e:", options: ["Lista fixa e imutavel", "E emergente e evolui com aprendizado", "So pode ser alterado no inicio da Sprint", "Contem apenas itens tecnicos"], correct: 1, explanation: "Product Backlog e dinamico e muda conforme necessidades e feedback." },
    { id: 26, topic: "artifacts", question: "Incremento no Scrum significa:", options: ["Qualquer ideia discutida no planejamento", "Soma de itens concluidos e usaveis que atendem DoD", "Lista de defeitos", "Plano trimestral"], correct: 1, explanation: "Incremento e resultado concreto, integrado e potencialmente entregavel." },
    { id: 27, topic: "artifacts", question: "Compromisso do Sprint Backlog:", options: ["Meta da Sprint", "Meta do Produto", "Definition of Done", "Plano de release"], correct: 0, explanation: "A Meta da Sprint da foco ao Sprint Backlog." },
    { id: 28, topic: "artifacts", question: "Quem pode atualizar o Sprint Backlog durante a Sprint?", options: ["Somente Scrum Master", "Somente Product Owner", "Developers", "Somente gerencia"], correct: 2, explanation: "Developers mantem e adaptam o Sprint Backlog conforme necessidade." },
    { id: 29, topic: "artifacts", question: "Artefato com itens ordenados para maximizar valor de produto:", options: ["Sprint Backlog", "Product Backlog", "Incremento", "Burndown"], correct: 1, explanation: "Product Backlog e o artefato ordenado orientado a valor." },
    { id: 30, topic: "artifacts", question: "Baixa transparencia dos artefatos tende a causar:", options: ["Mais previsibilidade", "Decisoes piores e maior risco", "Melhor adaptacao", "Menos necessidade de inspecao"], correct: 1, explanation: "Sem transparencia, a base para decisao fica fraca e o risco sobe." },

    { id: 31, topic: "theory", question: "Scrum se baseia principalmente em:", options: ["Planejamento preditivo e comando-controle", "Empirismo e lean thinking", "Documentacao extensiva obrigatoria", "Fases sequenciais rigidas"], correct: 1, explanation: "Empirismo e lean sao fundamentos do Scrum." },
    { id: 32, topic: "theory", question: "Qual pilar permite que problemas sejam percebidos com clareza?", options: ["Adaptacao", "Inspecao", "Transparencia", "Coragem"], correct: 2, explanation: "Transparencia torna estado do trabalho visivel para boa inspecao." },
    { id: 33, topic: "theory", question: "Inspecao sem adaptacao, no contexto Scrum, e:", options: ["Suficiente", "Opcional", "Desnecessaria apenas em times maduros", "Pouco util"], correct: 3, explanation: "Inspecao precisa gerar acao de adaptacao para produzir valor." },
    { id: 34, topic: "theory", question: "Qual valor Scrum esta mais ligado a enfrentar problemas dificeis e fazer a coisa certa?", options: ["Respeito", "Coragem", "Abertura", "Foco"], correct: 1, explanation: "Coragem apoia decisoes dificeis e enfrentamento de impedimentos." },
    { id: 35, topic: "theory", question: "Qual e o foco principal do Scrum Team durante a Sprint?", options: ["Aumentar quantidade de tarefas iniciadas", "Cumprir todas as solicitacoes emergenciais", "Progredir rumo a Meta da Sprint", "Reduzir tempo de reuniao"], correct: 2, explanation: "A Meta da Sprint direciona o foco coletivo da Sprint." },
    { id: 36, topic: "theory", question: "A abordagem iterativa e incremental no Scrum busca:", options: ["Evitar qualquer mudanca", "Otimizar previsibilidade e controlar risco", "Substituir validacao com clientes", "Eliminar necessidade de planejamento"], correct: 1, explanation: "Iteracoes curtas aumentam feedback e reduzem risco." },
    { id: 37, topic: "theory", question: "Quando algo sai dos limites aceitaveis, a adaptacao deve acontecer:", options: ["Apenas na proxima release", "Quando houver tempo", "O mais rapido possivel", "Depois de aprovacao da diretoria"], correct: 2, explanation: "Adaptacao rapida reduz acumulacao de desvios e desperdicio." },
    { id: 38, topic: "theory", question: "Qual das opcoes representa corretamente os pilares do Scrum?", options: ["Planejar, Executar, Controlar", "Transparencia, Inspecao, Adaptacao", "Escopo, Prazo, Custo", "Analise, Projeto, Teste"], correct: 1, explanation: "Os pilares empiricos sao transparencia, inspecao e adaptacao." },
    { id: 39, topic: "theory", question: "Sobre foco no Scrum, a melhor interpretacao e:", options: ["Focar em multiplos objetivos para ganhar velocidade", "Focar no que mais contribui para a meta atual", "Focar apenas em produtividade individual", "Focar em completar documentos"], correct: 1, explanation: "Foco orienta energia para o objetivo mais relevante do momento." },
    { id: 40, topic: "theory", question: "Qual afirmacao descreve melhor o Scrum framework?", options: ["Conjunto completo de tecnicas obrigatorias", "Framework propositalmente incompleto baseado em principios", "Metodo exclusivo para software", "Processo waterfall com iteracoes"], correct: 1, explanation: "Scrum define o essencial e permite praticas complementares por contexto." },

    { id: 41, topic: "events", question: "Durante a Sprint, ajustes de escopo podem ocorrer quando:", options: ["Nunca podem ocorrer", "Comprometem a Meta da Sprint", "Sao negociados sem comprometer a Meta da Sprint", "Somente se o Scrum Master aprovar"], correct: 2, explanation: "Escopo pode ser refinado ao longo da Sprint, preservando a Meta da Sprint." },
    { id: 42, topic: "artifacts", question: "Se um item nao cumpre Definition of Done ao fim da Sprint, ele:", options: ["Entra no incremento mesmo assim", "Vai para release com risco conhecido", "Nao e considerado parte do incremento", "E aprovado pelo Scrum Master"], correct: 2, explanation: "Sem DoD atendida, o item nao compoe incremento pronto." },
    { id: 43, topic: "roles", question: "Quem e accountable por efetividade do Scrum Team na aplicacao de Scrum?", options: ["Gerente funcional", "Scrum Master", "Product Owner", "Stakeholders"], correct: 1, explanation: "Scrum Master e accountable por efetividade do Scrum Team." },
    { id: 44, topic: "theory", question: "Qual situacao melhor representa transparencia alta?", options: ["Backlog visivel, criterios claros e status real atualizado", "Somente PO conhece prioridades", "Equipe reporta progresso apenas no fim do mes", "Impedimentos sao discutidos em privado"], correct: 0, explanation: "Transparencia exige visibilidade do trabalho, criterios e progresso real." }
  ],

  sfpcQuestions: [
    { id: 1001, topic: "theory", question: "No contexto SFPC, qual combinacao representa a base de pensamento agil aplicada ao Scrum?", options: ["Planejamento fixo e controle central", "Empirismo, iteracoes curtas e foco em valor", "Documentacao extensa e aprovacoes por fase", "Escopo fechado e pouca colaboracao"], correct: 1, explanation: "A base agil envolve aprendizado empirico, ciclos curtos e entrega de valor." },
    { id: 1002, topic: "theory", question: "Qual opcao melhor descreve um ambiente VUCA para times Scrum?", options: ["Contexto estavel com variacao minima", "Ambiente com volatilidade, incerteza, complexidade e ambiguidade", "Cenario previsivel com requisitos fixos", "Projeto sem necessidade de feedback"], correct: 1, explanation: "VUCA descreve contextos dinamicos e incertos, onde Scrum ajuda na adaptacao." },
    { id: 1003, topic: "roles", question: "No SFPC, accountability do Product Owner esta mais associada a:", options: ["Alocar tarefas diarias", "Maximizar valor e ordenar backlog", "Conduzir retrospectiva", "Definir stack tecnica obrigatoria"], correct: 1, explanation: "O Product Owner e accountable por valor e ordenacao do Product Backlog." },
    { id: 1004, topic: "roles", question: "Qual atitude reflete melhor o papel do Scrum Master no ecossistema SFPC?", options: ["Comandar execucao do time", "Atuar como facilitador, coach e removedor de impedimentos", "Aprovar todas as historias", "Ser o unico responsavel por qualidade"], correct: 1, explanation: "Scrum Master promove efetividade, facilita eventos e remove impedimentos." },
    { id: 1005, topic: "roles", question: "A auto-organizacao dos Developers significa:", options: ["Ausencia total de objetivos", "Liberdade para escolher como atingir a Meta da Sprint", "Nao participar da Sprint Planning", "Trabalhar sem colaboracao"], correct: 1, explanation: "Developers definem como realizar o trabalho para atingir a meta." },
    { id: 1006, topic: "events", question: "No SFPC, a Sprint Planning precisa responder quais perguntas essenciais?", options: ["Quem trabalha remoto e presencial", "Por que, o que e como", "Quando sera o proximo release anual", "Qual gerente aprova backlog"], correct: 1, explanation: "A Sprint Planning define valor da Sprint, escopo inicial e plano de execucao." },
    { id: 1007, topic: "events", question: "Qual e o objetivo principal da Daily Scrum?", options: ["Status para gestores externos", "Inspecionar progresso e adaptar plano das proximas 24 horas", "Discutir estrategia de longo prazo", "Refinar todo o Product Backlog"], correct: 1, explanation: "Daily Scrum melhora coordenacao diaria rumo a Meta da Sprint." },
    { id: 1008, topic: "events", question: "A Sprint Review no exame SFPC e tratada como:", options: ["Evento interno sem stakeholders", "Inspecao colaborativa do incremento e adaptacao de backlog", "Reuniao opcional", "Apenas apresentacao tecnica"], correct: 1, explanation: "Review envolve stakeholders para validar valor e orientar proximos passos." },
    { id: 1009, topic: "events", question: "A Sprint Retrospective deve produzir principalmente:", options: ["Lista de culpados", "Plano de melhoria aplicavel na proxima Sprint", "Reestimativa completa do produto", "Mudanca de Product Owner"], correct: 1, explanation: "A retro gera melhoria concreta para elevar efetividade do time." },
    { id: 1010, topic: "events", question: "Qual afirmacao sobre timebox da Sprint esta alinhada ao SFPC?", options: ["Sempre 2 semanas", "Ate 1 mes, com duracao consistente", "Sem limite de tempo", "Depende de aprovacao externa semanal"], correct: 1, explanation: "A Sprint tem limite de ate um mes e duracao consistente facilita inspeção." },
    { id: 1011, topic: "artifacts", question: "No SFPC, qual artefato e fonte unica de trabalho futuro do produto?", options: ["Sprint Backlog", "Product Backlog", "Definition of Done", "Quadro Kanban"], correct: 1, explanation: "Product Backlog concentra necessidades e oportunidades de valor." },
    { id: 1012, topic: "artifacts", question: "A Meta do Produto serve para:", options: ["Substituir Sprint Goal", "Dar direcao de longo prazo ao Product Backlog", "Medir performance individual", "Definir arquitetura"], correct: 1, explanation: "Meta do Produto orienta evolucao do produto ao longo de multiplas Sprints." },
    { id: 1013, topic: "artifacts", question: "Qual compromisso esta associado ao Incremento?", options: ["Sprint Goal", "Meta do Produto", "Definition of Done", "Plano de release"], correct: 2, explanation: "A Definition of Done garante qualidade minima compartilhada." },
    { id: 1014, topic: "artifacts", question: "Se uma historia nao atende a Definition of Done ao fim da Sprint:", options: ["Conta como pronta parcialmente", "E considerada concluida para metrica", "Nao integra o incremento pronto", "E validada depois na review"], correct: 2, explanation: "Sem DoD atendida, o item nao entra no incremento pronto." },
    { id: 1015, topic: "artifacts", question: "O Sprint Backlog pode mudar durante a Sprint quando:", options: ["Nunca", "Developers adaptam o plano para manter foco na meta", "Somente o PO autoriza cada tarefa", "Stakeholders solicitam urgencia"], correct: 1, explanation: "Developers adaptam Sprint Backlog conforme aprendizado e progresso." },
    { id: 1016, topic: "theory", question: "Transparencia no SFPC e importante porque:", options: ["Evita qualquer mudanca", "Permite inspecao significativa e melhores decisoes", "Reduz necessidade de colaboracao", "Dispensa Definition of Done"], correct: 1, explanation: "Sem transparencia, inspecao e adaptacao perdem efetividade." },
    { id: 1017, topic: "theory", question: "Qual pratica ajuda mais a reduzir risco em ambientes complexos?", options: ["Planejar tudo no inicio", "Entregas incrementais com feedback frequente", "Aumentar burocracia", "Evitar contato com usuario"], correct: 1, explanation: "Feedback frequente com incrementos reduz risco e orienta decisao." },
    { id: 1018, topic: "roles", question: "Quem e accountable por promover o entendimento e uso de Scrum na organizacao?", options: ["Product Owner", "Scrum Master", "Developers", "PMO"], correct: 1, explanation: "Scrum Master atua como agente de adocao e melhoria de Scrum." },
    { id: 1019, topic: "roles", question: "Qual comportamento do Product Owner esta mais alinhado ao SFPC?", options: ["Aceitar todas as demandas sem ordenar", "Tomar decisoes de prioridade com base em valor", "Delegar backlog para qualquer stakeholder", "Evitar comunicar objetivo de produto"], correct: 1, explanation: "PO precisa priorizar e comunicar rumo de valor do produto." },
    { id: 1020, topic: "events", question: "A inspeção e adaptação mais frequente no dia a dia acontece em:", options: ["Sprint Review", "Daily Scrum", "Retrospective", "Product Goal Workshop"], correct: 1, explanation: "Daily Scrum oferece cadencia diaria de ajuste rapido." },
    { id: 1021, topic: "theory", question: "Qual valor Scrum aparece quando o time torna problemas visiveis sem esconder riscos?", options: ["Abertura", "Foco", "Coragem", "Compromisso"], correct: 0, explanation: "Abertura promove transparencia sobre trabalho e desafios." },
    { id: 1022, topic: "theory", question: "No SFPC, o foco de uma Sprint deve ser:", options: ["Completar o maior numero de itens", "Atingir a Meta da Sprint com qualidade", "Atender todos os pedidos paralelos", "Maximizar horas trabalhadas"], correct: 1, explanation: "A Meta da Sprint orienta prioridade e decisao ao longo do ciclo." },
    { id: 1023, topic: "artifacts", question: "Refinamento de backlog tem como efeito esperado:", options: ["Transformar backlog em plano fixo", "Melhorar clareza e tamanho adequado dos itens futuros", "Eliminar necessidade de Sprint Planning", "Reduzir colaboracao entre PO e Developers"], correct: 1, explanation: "Refinamento prepara itens para facilitar selecao na Sprint Planning." },
    { id: 1024, topic: "events", question: "No modo prova SFPC, qual estrategia tende a melhorar desempenho?", options: ["Gastar muito tempo na primeira questao", "Gerenciar tempo por questao e revisar no final", "Responder sem ler contexto", "Ignorar questoes de teoria"], correct: 1, explanation: "Controle de tempo e leitura atenta aumentam taxa de acerto em simulados." }
  ]
};

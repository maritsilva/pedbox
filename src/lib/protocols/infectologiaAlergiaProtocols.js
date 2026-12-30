export const PROTOCOLS_DATA = {
  'alergia-beta-lactamicos': {
    id: 'alergia-beta-lactamicos',
    title: 'Alergia a Beta-Lactâmicos em Pediatria',
    subtitle: 'Estratificação de risco, desrotulagem e opções terapêuticas',
    icon: '💊',
    especialidade: 'Infectologia',
    color: 'purple',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Nov/2024',
    shortcut: {
      label: 'Guia de Medicamentos',
      desc: 'Antibióticos e opções terapêuticas',
      path: '/guia',
    },
    intro: [
      'Os beta-lactâmicos (BLs) constituem a classe de antibióticos mais prescrita em pediatria e, em geral, representam a primeira escolha para as infecções bacterianas mais comuns em crianças e adolescentes.',
      'Embora sejam causa frequente de suspeita de hipersensibilidade medicamentosa, apenas cerca de **5%** dos pacientes que referem alergia são de fato alérgicos. O rótulo inadequado implica uso de terapias mais caras, menos efetivas e com mais eventos adversos. Este protocolo orienta a **desrotulagem segura** no pronto-socorro e a escolha racional de alternativas terapêuticas.',
    ],
    sections: [
      {
        title: '1. Classificação dos Antibióticos Beta-Lactâmicos',
        color: 'purple',
        icon: 'pill',
        blocks: [
          {
            type: 'text',
            content:
              'Os antibióticos beta-lactâmicos englobam **penicilinas, cefalosporinas, carbapenêmicos e monobactâmicos**, sendo penicilinas e cefalosporinas as classes mais utilizadas na prática pediátrica.',
          },
          {
            type: 'table',
            color: 'purple',
            caption: 'Beta-lactâmicos de uso frequente na pediatria',
            headers: ['Classe', 'Subclasse / Geração', 'Exemplos principais'],
            alignments: ['left', 'left', 'left'],
            rows: [
              ['Penicilinas', 'Naturais', 'Penicilina G e Penicilina V'],
              ['Penicilinas', 'Aminopenicilinas', 'Amoxicilina, Ampicilina'],
              ['Penicilinas', 'Penicilinase-resistentes', 'Oxacilina'],
              ['Penicilinas', 'Acilaminopenicilinas', 'Piperacilina'],
              ['Cefalosporinas', '1ª Geração', 'Cefalexina, Cefazolina, Cefalotina, Cefadroxila'],
              ['Cefalosporinas', '2ª Geração', 'Cefaclor, Cefuroxima, Cefoxitina'],
              ['Cefalosporinas', '3ª Geração', 'Ceftriaxona, Ceftazidima, Cefotaxima'],
              ['Cefalosporinas', '4ª Geração', 'Cefepime'],
            ],
          },
        ],
      },
      {
        title: '2. Princípios Gerais e Classificação das Reações',
        color: 'indigo',
        icon: 'activity',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                badge: 'Imediatas (< 1h)',
                title: 'Reações Imediatas',
                tone: 'red',
                items: [
                  'Urticária e angioedema',
                  'Broncoespasmo e hipotensão',
                  'Náuseas e vômitos intensos',
                  'Anafilaxia',
                ],
              },
              {
                badge: 'Tardias (> 1h)',
                title: 'Reações Tardias',
                tone: 'amber',
                items: [
                  'Exantema maculopapular',
                  'Reações cutâneas graves a drogas (RCGD): Síndrome de Stevens-Johnson / NET, DRESS e PEGA',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Atenção ao diagnóstico diferencial do rash benigno',
            text: 'O exantema maculopapular é a manifestação mais comum de alergia verdadeira a beta-lactâmicos, porém a causa mais frequente de rash cutâneo benigno em crianças após a introdução desses antibióticos é a **infecção viral intercorrente**.',
          },
        ],
      },
      {
        title: '3. Estratificação de Risco e Fluxograma de Conduta',
        color: 'purple',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'text',
            content:
              'Todo paciente pediátrico que refira alergia a beta-lactâmicos deve ter seu risco estratificado com base na história clínica detalhada da reação prévia.',
          },
          {
            type: 'steps',
            title: 'Estratificação de risco no pronto-socorro',
            steps: [
              {
                step: '1',
                label: 'Risco Populacional — Desrotular e orientar',
                tone: 'green',
                text: 'Não há contraindicação ao uso do beta-lactâmico; retirar o rótulo de alergia e orientar a família quando houver:',
                items: [
                  '**Intolerância**: sintomas gastrointestinais leves isolados, cefaleia ou diarreia.',
                  '**História familiar isolada**, sem exposição prévia do paciente ou com exposição prévia sem reação.',
                  '**Exposição posterior** à suposta reação, tolerada sem nova reação.',
                ],
              },
              {
                step: '2',
                label: 'Baixo Risco — Avaliar alternativa segura e encaminhar ao alergista',
                tone: 'amber',
                text: 'Critério clínico:',
                items: [
                  '**Rash maculopapular tardio (> 1h)**, sem envolvimento mucoso e sem sintomas sistêmicos.',
                  '**Conduta**: discutir com o pediatra titular, indicar antibiótico alternativo (na urgência, beta-lactâmicos com perfil molecular diferente podem ser usados com baixo risco, desde que a **1ª administração seja gradual e sob supervisão médica por pelo menos 1 hora**) e encaminhar ao alergista para investigação.',
                ],
              },
              {
                step: '3',
                label: 'Alto Risco — Troca de classe e encaminhamento ao alergista',
                tone: 'red',
                text: 'Critérios clínicos:',
                items: [
                  'Urticária ou rash pruriginoso, sintomas imediatos (< 1h), sintomas sistêmicos ou anafilaxia.',
                  'Testes cutâneos positivos ou história de **RCGD** (Stevens-Johnson/NET, DRESS, PEGA).',
                  '**Conduta**: discutir com o pediatra titular, indicar antibiótico alternativo e encaminhar ao alergista. Em pacientes com história de **anafilaxia, reação sistêmica grave, RCGD ou instabilidade clínica**, dar preferência à **troca de classe antimicrobiana** até realização da investigação alérgica.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '4. Reatividade Cruzada e Opções Terapêuticas',
        color: 'blue',
        icon: 'shield',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Penicilinas × Cefalosporinas',
                text: 'A reatividade cruzada é **rara (1–2%)** e decorre principalmente de semelhanças moleculares (cadeias laterais) entre os fármacos.',
              },
              {
                label: 'Carbapenêmicos e Monobactâmicos',
                text: 'A reatividade cruzada com penicilinas ou cefalosporinas é **raríssima**, **exceto entre ceftazidima e aztreonam**.',
              },
              {
                label: 'Uso de outro beta-lactâmico na urgência',
                text: 'Idealmente, toda suspeita deve ser investigada antes da administração de outro BL. Na urgência, fármacos com perfil molecular diferente podem ser empregados (especialmente em pacientes de baixo risco e sem alergia confirmada), devendo a **primeira dose ser administrada de forma gradual e sob supervisão médica por no mínimo 1 hora**.',
              },
              {
                label: 'Retaguarda de Alergia',
                text: 'Em situações complexas, dúvidas ou cenários não contemplados neste protocolo, acionar a retaguarda da Alergia.',
              },
            ],
          },
          {
            type: 'table',
            color: 'blue',
            caption: 'Guia prático de reatividade cruzada entre beta-lactâmicos pediátricos',
            headers: [
              'Droga índice (suspeita)',
              'Classe',
              'NÃO utilizar (risco de reatividade cruzada)',
              'BLs sem reatividade cruzada na matriz',
            ],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              [
                'Amoxicilina, Ampicilina, Penicilina ou Piperacilina',
                'Penicilinas',
                'Todas as penicilinas (Amoxicilina, Ampicilina, Oxacilina, Penicilina, Piperacilina) + Cefalexina, Cefadroxila e Cefaclor',
                'Cefazolina; Cefuroxima; Ceftriaxona, Ceftazidima, Cefotaxima; Cefepime',
              ],
              [
                'Oxacilina',
                'Penicilina (penicilinase-resistente)',
                'Todas as penicilinas (Amoxicilina, Ampicilina, Oxacilina, Penicilina, Piperacilina)',
                'Cefalexina, Cefazolina, Cefadroxila, Cefaclor, Cefuroxima, Ceftriaxona, Ceftazidima, Cefotaxima, Cefepime',
              ],
              [
                'Cefalexina, Cefadroxila ou Cefaclor',
                'Cefalosporinas (1ª e 2ª geração)',
                'Cefalexina, Cefadroxila, Cefaclor + Amoxicilina, Ampicilina, Penicilina e Piperacilina',
                'Oxacilina; Cefazolina; Cefuroxima; Ceftriaxona, Ceftazidima, Cefotaxima; Cefepime',
              ],
              [
                'Cefazolina',
                'Cefalosporina (1ª geração)',
                'Apenas a própria Cefazolina (sem reatividade cruzada com os demais BLs da matriz)',
                'Penicilinas (Amoxicilina, Ampicilina, Oxacilina, Penicilina, Piperacilina) e demais cefalosporinas (Cefalexina, Cefadroxila, Cefaclor, Cefuroxima, Ceftriaxona, Ceftazidima, Cefotaxima, Cefepime)',
              ],
              [
                'Cefuroxima, Ceftriaxona, Cefotaxima ou Cefepime',
                'Cefalosporinas (2ª, 3ª e 4ª geração)',
                'Cefuroxima, Ceftriaxona, Ceftazidima, Cefotaxima e Cefepime',
                'Penicilinas (Amoxicilina, Ampicilina, Oxacilina, Penicilina, Piperacilina); Cefalexina, Cefazolina, Cefadroxila, Cefaclor',
              ],
              [
                'Ceftazidima',
                'Cefalosporina (3ª geração)',
                'Cefuroxima, Ceftriaxona, Ceftazidima, Cefotaxima, Cefepime + Aztreonam (monobactâmico)',
                'Penicilinas (Amoxicilina, Ampicilina, Oxacilina, Penicilina, Piperacilina); Cefalexina, Cefazolina, Cefadroxila, Cefaclor',
              ],
            ],
            note: 'Nunca reutilizar a própria droga índice sem avaliação alergológica. Em pacientes com história de anafilaxia, reação sistêmica grave, RCGD ou instabilidade clínica, preferir troca de classe antimicrobiana até investigação formal.',
          },
        ],
      },
      {
        title: '5. Glossário',
        color: 'slate',
        icon: 'book',
        blocks: [
          {
            type: 'kv',
            items: [
              { key: 'BLs', value: 'Beta-lactâmicos' },
              { key: 'RCGD', value: 'Reação cutânea grave a droga' },
              { key: 'NET', value: 'Necrólise epidérmica tóxica' },
              { key: 'PEGA', value: 'Pustulose exantemática generalizada aguda' },
              {
                key: 'DRESS',
                value: 'Drug reaction with eosinophilia and systemic symptoms (reação a drogas com eosinofilia e sintomas sistêmicos)',
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Blanca-Lopez N, et al. An EAACI Task Force report on allergy to beta-lactams in children: Clinical entities and diagnostic procedures. Pediatr Allergy Immunol. 2021;32(7):1426-1436.',
      'Menezes UP, et al. Cross-reactivity among beta-lactams: a practical approach. Arq Asma Alerg Imunol. 2021;5(4):371-384.',
      'Castells M, et al. Penicillin Allergy. N Engl J Med. 2019;381(24):2338-2351.',
      'Calamelli E, et al. A practical management of children with antibiotic allergy. Acta Biomed. 2019;90(3-S):11-19.',
      'Stevenson B, et al. Multicenter Australian Study to Determine Criteria for Low- and High-Risk Penicillin Testing in Outpatients. J Allergy Clin Immunol Pract. 2020;8(2):681-689.e3.',
      'Felix MMR, et al. Allergy to penicillin and betalactam antibiotics. Einstein (Sao Paulo). 2021;19:eMD5703.',
      'Zagursky RJ, Pichichero ME. Cross-reactivity in β-Lactam Allergy. J Allergy Clin Immunol Pract. 2018;6(1):72-81.e1.',
      'Caruso C, et al. β-Lactam Allergy and Cross-Reactivity: A Clinician\'s Guide to Selecting an Alternative Antibiotic. J Asthma Allergy. 2021;14:31-46.',
      'Jeimy S, et al. Practical guide for evaluation and management of beta-lactam allergy: position statement from the Canadian Society of Allergy and Clinical Immunology. Allergy Asthma Clin Immunol. 2020;16(1):95.',
    ],
  },

  celulite: {
    id: 'celulite',
    title: 'Celulite e Erisipela em Crianças e Adolescentes',
    subtitle: 'Diagnóstico, escore ASSET, acometimento periorbital e antibioticoterapia',
    icon: '🩹',
    especialidade: 'Infectologia',
    color: 'orange',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 4 · Ago/2025',
    shortcut: {
      label: 'Dosagens — Cálculo Rápido',
      desc: 'Cálculo de antibióticos por peso',
      path: '/dosagens',
    },
    intro: [
      'Celulite e erisipela são infecções da pele e do tecido celular subcutâneo decorrentes da penetração bacteriana através da barreira cutânea. Apresentam quadro clínico semelhante e são motivos frequentes de atendimento na emergência pediátrica.',
      '**Principais agentes etiológicos:** Staphylococcus aureus e Streptococcus pyogenes.',
    ],
    sections: [
      {
        title: '1. Diagnóstico Clínico e Diferenciação Periorbitária',
        color: 'orange',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'text',
            content:
              'O diagnóstico é eminentemente clínico, caracterizado por lesão cutânea com **edema, calor, rubor, eritema e endurecimento**, sem margens bem definidas em relação à pele adjacente. Pode cursar com complicações locais como vesículas, bolhas ou necrose.',
          },
          {
            type: 'table',
            color: 'orange',
            caption: 'Diferenciação clínica entre celulite pré-septal e pós-septal (orbitária)',
            headers: ['Achado ao exame físico', 'Celulite Pré-Septal', 'Celulite Pós-Septal'],
            alignments: ['left', 'center', 'center'],
            rows: [
              ['Dor à movimentação ocular', 'Não', 'Sim'],
              ['Proptose', 'Não', 'Sim (pode ser sutil)'],
              ['Mobilidade ocular', 'Presente', 'Ausente*'],
              ['Visão', 'Normal', 'Alterada*'],
              ['Equimose', '+ ou −', '++*'],
            ],
            note: '*Alguns sinais clínicos podem estar normais mesmo em casos de celulite pós-septal. Na dúvida diagnóstica ou diante de sinais de alerta (oftalmoplegia, proptose, dor ou limitação à movimentação ocular, impossibilidade de visualização do globo ocular ou diplopia), indicar **TC de órbita e seios da face com contraste**.',
          },
        ],
      },
      {
        title: '2. Algoritmo de Manejo no Pronto-Socorro',
        color: 'amber',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Fluxograma decisório para celulite e erisipela pediátricas',
            steps: [
              {
                step: '1',
                label: 'Acometimento periorbital?',
                tone: 'red',
                items: [
                  '**Pesquisar sinais pós-septais**: oftalmoplegia, proptose, dor ou limitação à movimentação ocular, impossibilidade de visualização do globo ocular ou diplopia.',
                  '**Celulite pós-septal (SIM)**: solicitar **TC de órbita e seios da face com contraste**, coletar culturas/exames complementares e iniciar **antibiótico parenteral** (internação).',
                  '**Celulite pré-septal (NÃO)**: se **< 1 ano ou sinais de infecção sistêmica** → antibiótico parenteral + culturas/exames. Se **≥ 1 ano sem sinais sistêmicos** → iniciar **Cefadroxila ou Cefuroxima VO** e reavaliar em 24h.',
                ],
              },
              {
                step: '2',
                label: 'Lesão não periorbital — Sinais de sepse, lesão extensa ou ASSET > 3?',
                tone: 'orange',
                items: [
                  '**SIM**: iniciar **antibiótico parenteral** (em regime de "short stay" ou internação hospitalar) e coletar culturas e exames complementares.',
                  '**NÃO**: seguir para avaliação de mordedura e complicações locais.',
                ],
              },
              {
                step: '3',
                label: 'Lesão decorrente de mordedura ou presença de sinais de complicação?',
                tone: 'amber',
                items: [
                  '**Mordedura**: iniciar **Amoxicilina + Clavulanato** (avaliar indicação de internação/EV conforme gravidade e extensão).',
                  '**Sem mordedura e com sinais de complicação** (ex.: abscesso): iniciar **antibiótico parenteral** ("short stay" ou internação) + culturas/exames e avaliação cirúrgica.',
                  '**Sem mordedura e sem complicação**: iniciar **Cefalexina ou Cefadroxila VO**.',
                ],
              },
              {
                step: '4',
                label: 'Reavaliação em 24 horas e tempo de tratamento',
                tone: 'green',
                items: [
                  '**Piora clínica nas primeiras 24h**: escalonar para **antibiótico parenteral** ("short stay" ou internação) + coleta de culturas e exames complementares.',
                  '**Boa resposta clínica**: manter antibioticoterapia por **7 a 10 dias**.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '3. Escore de Estratificação de Risco — Melbourne ASSET Score',
        color: 'blue',
        icon: 'activity',
        blocks: [
          {
            type: 'text',
            content:
              'O **Melbourne ASSET Score** é uma ferramenta simples à beira-leito (precisão de 80% no estudo de validação para identificar necessidade de antibiótico IV) que avalia 5 parâmetros clínicos, somando até **7 pontos**. Para estimativa de área, a **mão da criança representa 1% da superfície corpórea**.',
          },
          {
            type: 'table',
            color: 'blue',
            caption: 'Parâmetros do Melbourne ASSET Score',
            headers: ['Parâmetro', 'Critério e Pontuação', 'Máximo'],
            alignments: ['left', 'left', 'center'],
            rows: [
              ['Área', '0 = < 1% da superfície corpórea\n1 = > 1% da superfície corpórea', '1'],
              ['Sintomas sistêmicos', '0 = ausente\n1 = presente', '1'],
              ['Edema', '0 = ausente · 1 = leve · 2 = moderado/grave', '2'],
              ['Olho', '0 = não acometido\n1 = acometido', '1'],
              ['Dor', '0 = nenhuma · 1 = leve · 2 = moderada/grave', '2'],
              ['Total', 'Pontuação global (0 a 7 pontos)', '7'],
            ],
          },
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                badge: '< 3 pontos',
                title: 'Antibiótico Via Oral',
                tone: 'green',
                text: 'Permite tratamento ambulatorial por via oral com reavaliação precoce.',
              },
              {
                badge: '= 3 pontos',
                title: 'Decisão Individualizada',
                tone: 'amber',
                text: 'Considerar idade, local e extensão, possibilidade de seguimento, preferência dos pais/médico, uso recente de antibiótico, sintomas sistêmicos e julgamento clínico.',
              },
              {
                badge: '≥ 4 pontos',
                title: 'Antibiótico Endovenoso',
                tone: 'red',
                text: 'Indicação de terapia parenteral (short stay se ASSET 3–4 sem toxemia; internação se ASSET ≥ 5 ou toxemia).',
              },
            ],
          },
        ],
      },
      {
        title: '4. Exames Complementares e Suspeita de Abscesso',
        color: 'teal',
        icon: 'clipboard',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Cultura de secreção e hemocultura',
                text: 'Permitem identificação do agente em cerca de **25%** e **5%** dos casos, respectivamente; reservar aos casos mais graves e com necessidade de internação.',
              },
              {
                label: 'Ultrassonografia de partes moles',
                text: 'Útil para detectar abscessos profundos (sobretudo em celulites extensas) e avaliar acometimento articular quando a lesão é periarticular.',
              },
              {
                label: 'Doppler vascular',
                text: 'Considerar quando houver suspeita clínica de trombose venosa profunda.',
              },
              {
                label: 'Tomografia computadorizada (TC)',
                text: 'Indicada na celulite periorbitária (com contraste, de órbita e seios da face) para diferenciar acometimento pré-septal de pós-septal.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Quando suspeitar de abscesso (avaliação conjunta com a Cirurgia)',
            items: [
              'Flutuação local',
              'Dor intensa e localizada',
              'Ponto de drenagem ou secreção purulenta',
              'Falha clínica após 48 horas de antibiótico oral',
            ],
          },
        ],
      },
      {
        title: '5. Antibioticoterapia Pediátrica',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'table',
            color: 'green',
            caption: 'Esquemas antimicrobianos conforme cenário clínico',
            headers: ['Situação clínica', 'Antibiótico(s)', 'Dose pediátrica', 'Via'],
            alignments: ['left', 'left', 'left', 'center'],
            rows: [
              ['Não complicada', 'Cefalexina', '50–100 mg/kg/dia (3–4x)', 'VO'],
              ['Não complicada', 'Cefadroxila', '30–50 mg/kg/dia (2x)', 'VO'],
              ['Não complicada', 'Amoxicilina-clavulanato', '40–50 mg/kg/dia (2–3x)', 'VO'],
              ['Complicada', 'Cefazolina', '100 mg/kg/dia (3x)', 'IV'],
              ['Complicada', 'Oxacilina', '100–150 mg/kg/dia (4x)', 'IV'],
              ['Complicada', 'Clindamicina', '30–40 mg/kg/dia (3–4x)', 'IV'],
              ['MRSA suspeito (Comunidade)', 'Clindamicina', '30–40 mg/kg/dia', 'VO/IV'],
              ['MRSA suspeito (Comunidade)', 'TMP-SMX', '6–12 mg/kg/dia (base TMP)', 'VO'],
              ['MRSA suspeito (Hospitalar)', 'Vancomicina', '40–60 mg/kg/dia', 'IV'],
              [
                'Pós-septal',
                'Vancomicina + Ceftriaxona ± Metronidazol',
                'Vanco: 40–60 mg/kg/dia\nCeft: 50–100 mg/kg/dia\nMetro: 30 mg/kg/dia',
                'IV',
              ],
              ['Mordedura animal', 'Amoxicilina-clavulanato', '40–50 mg/kg/dia', 'VO'],
              ['Mordedura animal', 'Ampicilina-sulbactam', '100–200 mg/kg/dia (ampicilina)', 'IV'],
              ['Risco de Pseudomonas', 'Piperacilina-tazobactam', '300 mg/kg/dia', 'IV'],
              ['Risco de Pseudomonas', 'Cefepime', '150 mg/kg/dia', 'IV'],
              ['Alergia grave a penicilina', 'Linezolida', '30 mg/kg/dia (2x)', 'VO/IV'],
            ],
            note: 'Na celulite pré-septal ambulatorial (≥ 1 ano sem sinais sistêmicos), o algoritmo institucional indica Cefadroxila ou Cefuroxima VO. Tempo total habitual: **7 a 10 dias**.',
          },
        ],
      },
      {
        title: '6. Short Stay, Critérios de Internação e UTI',
        color: 'red',
        icon: 'alert',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                badge: 'Observação 12–24h',
                title: 'Terapia Parenteral em "Short Stay"',
                tone: 'amber',
                text: 'Indicado quando há necessidade de início rápido de antibiótico IV, mas com potencial de alta precoce após observação:',
                items: [
                  'Múltiplos focos de infecção de partes moles não superficiais (exclui impetigo e foliculite)',
                  'Abscessos em face ou períneo em < 5 anos',
                  'Lesão ≥ 3 cm (incluindo eritema/celulite) em crianças de 29 dias a 11 meses',
                  'Lesão ≥ 4 cm em crianças de 12 meses a 4 anos',
                  'ASSET 3 a 4, sem toxemia',
                  'Boa adesão ao seguimento ambulatorial e acesso à reavaliação',
                  '**Conduta**: administrar 1–2 doses EV, observar e reavaliar; alta se boa resposta clínica e condições sociais favoráveis',
                ],
              },
              {
                badge: 'Enfermaria',
                title: 'Internação Hospitalar',
                tone: 'red',
                text: 'Indicada diante de maior gravidade, risco de complicação ou inviabilidade de manejo ambulatorial:',
                items: [
                  'ASSET ≥ 5 ou sinais de toxemia (prostração, instabilidade hemodinâmica, rebaixamento de consciência)',
                  'Recém-nascidos; celulite extensa em < 1 ano; celulite pré-septal em < 1 ano ou com sinais de infecção sistêmica',
                  'Celulite pós-septal; celulite extensa, em áreas críticas (órbita, genitália, mãos) ou de rápida progressão (**aumento de 2x no diâmetro em 4h**)',
                  'Celulite com abscesso, abscesso retrofaríngeo/peritonsilar, suspeita de fasceíte ou miosite',
                  'Febre, varicela, mordeduras de animais, imunossupressão, comorbidades relevantes ou prematuridade extrema',
                  'Impossibilidade de via oral (vômitos, recusa alimentar), piora nas primeiras 24h ou falha oral após 48–72h',
                  'Condições sociais desfavoráveis (dificuldade de acesso ou ausência de cuidadores confiáveis)',
                  '**Conduta**: internação, antibiótico EV, exames complementares e avaliação multidisciplinar',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Critério de Internação em UTI',
            text: 'Presença de **sinais de sepse**.',
          },
        ],
      },
    ],
    references: [
      'Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the IDSA. Clin Infect Dis. 2014;59(2):e10-52.',
      'American Academy of Pediatrics (AAP). Red Book: 2024–2027 Report of the Committee on Infectious Diseases.',
      'Centers for Disease Control and Prevention (CDC). Cellulitis and other soft tissue infections. Accessed 2025.',
      'Medscape. Cellulitis and Erysipelas. Available at: https://emedicine.medscape.com/article/1054487-overview.',
      'UpToDate. Pediatric skin and soft tissue infections. Accessed 2025.',
      'Melbourne ASSET Score. derm.city. Accessed 2025.',
      'NCBI. Cellulitis and Erysipelas. Available at: https://www.ncbi.nlm.nih.gov/.',
    ],
  },

  'febre-maculosa': {
    id: 'febre-maculosa',
    title: 'Febre Maculosa Brasileira em Pediatria',
    subtitle: 'Suspeição precoce, fluxograma de atendimento e terapia imediata com doxiciclina',
    icon: '🪲',
    especialidade: 'Infectologia',
    color: 'red',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Set/2023',
    shortcut: {
      label: 'Guia de Medicamentos',
      desc: 'Consulta rápida de antimicrobianos',
      path: '/guia',
    },
    intro: [
      'A febre maculosa é uma doença infecciosa febril aguda de gravidade variável, podendo evoluir para formas graves com elevada letalidade (**superior a 50%** em determinadas regiões do país). É causada por bactérias do gênero Rickettsia transmitidas pela picada de carrapato.',
      'No Brasil, destacam-se a Rickettsia rickettsii — agente da **Febre Maculosa Brasileira (FMB)**, forma grave registrada no norte do Paraná e na Região Sudeste — e a Rickettsia parkeri, associada a quadros menos graves em áreas de Mata Atlântica (RS, SC, BA e CE).',
    ],
    sections: [
      {
        title: '1. Etiologia, Transmissão e Quadro Clínico',
        color: 'red',
        icon: 'thermometer',
        blocks: [
          {
            type: 'kv',
            items: [
              {
                key: 'Agente etiológico (FMB)',
                value: 'Rickettsia rickettsii — cocobacilo Gram-negativo, intracelular obrigatório.',
              },
              {
                key: 'Período de incubação',
                value: '**2 a 14 dias**.',
              },
              {
                key: 'Tempo de parasitismo para transmissão',
                value: 'Em geral viável a partir de **6 a 10 horas** de fixação do carrapato infectado.',
              },
              {
                key: 'Sinal diferenciador clínico',
                value: '**Ausência de sinais respiratórios** (tosse, coriza, odinofagia, otalgia) e **ausência de diarreia** reforçam a suspeita clínica.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Manifestações clínicas',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Fase inicial',
                text: 'Febre habitualmente elevada e de início súbito, cefaleia holocraniana intensa, mialgia generalizada, artralgia, prostração, náuseas e vômitos.',
              },
              {
                label: 'Exantema característico (geralmente após o 3º dia)',
                text: 'Maculopapular, **não pruriginoso**, lesões de 1 a 5 mm, com início em extremidades (**região palmoplantar, punhos e tornozelos**) e **evolução centrípeta** (braços, pernas, tronco e face). Com a progressão, pode tornar-se petequial, purpúrico/hemorrágico (equimoses, sufusões hemorrágicas) e evoluir para necrose.',
              },
              {
                label: 'Quadros avançados (> 5 dias)',
                text: 'Insuficiência renal oligúrica, insuficiência respiratória, manifestações neurológicas (convulsões, coma), hemorragias (epistaxe, gengivorragia, hematúria, enterorragia, hemoptise), icterícia, arritmias cardíacas, alterações hemodinâmicas, miocardite, edema agudo de pulmão e pneumonite.',
              },
            ],
          },
        ],
      },
      {
        title: '2. Definição de Caso (Notificação Compulsória)',
        color: 'orange',
        icon: 'clipboard',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                badge: 'Notificar imediatamente',
                title: 'Caso Suspeito',
                tone: 'red',
                items: [
                  'Febre de início súbito, cefaleia e mialgia + relato, nos **últimos 15 dias**, de picada de carrapato e/ou contato com animais domésticos ou silvestres e/ou passagem por área de transmissão conhecida de febre maculosa; **OU**',
                  'Febre de início súbito, cefaleia e mialgia seguidas de exantema maculopapular (entre o 2º e o 5º dia de evolução) e/ou manifestações hemorrágicas.',
                ],
              },
              {
                badge: 'Confirmação',
                title: 'Caso Confirmado',
                tone: 'amber',
                items: [
                  'Caso suspeito com confirmação laboratorial de infecção por Rickettsia do grupo febre maculosa (elevação ≥ 4x dos títulos de IgG em duas amostras pareadas com intervalo de 14 dias); **OU**',
                  'Caso suspeito com antecedentes epidemiológicos e vínculo ecoepidemiológico com Local Provável de Infecção de casos confirmados laboratorialmente.',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Notificação Compulsória Obrigatória',
            text: 'Todo **caso suspeito** de Febre Maculosa Brasileira é de **notificação compulsória imediata**. Preencher a ficha de notificação e encaminhar à vigilância epidemiológica.',
          },
        ],
      },
      {
        title: '3. Fluxograma de Atendimento na Urgência',
        color: 'red',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Conduta passo a passo diante de caso suspeito',
            steps: [
              {
                step: '1',
                label: 'Triagem clínico-epidemiológica',
                tone: 'amber',
                text: 'Febre elevada de início súbito + cefaleia intensa, mialgia, artralgia, náuseas/vômitos (na ausência de sintomas respiratórios e diarreia) **E**, nos últimos 15 dias, história de picada de carrapato, contato com animais silvestres/domésticos, exposição a área de transmissão **OU** exantema maculopapular / manifestação hemorrágica.',
                items: [
                  '**Não preenche critérios**: não é caso suspeito — seguir investigação clínica habitual e **não coletar exames para Febre Maculosa**.',
                  '**Preenche critérios**: considerar **caso suspeito** e executar simultaneamente os passos 2, 3 e 4.',
                ],
              },
              {
                step: '2',
                label: 'Coletar exames gerais e sorologia pareada',
                tone: 'blue',
                items: [
                  '**Exames gerais**: hemograma completo, PCR, eletrólitos, ureia, creatinina, TGO, TGP, bilirrubinas totais e frações (BTF), CPK, DHL, coagulograma, proteínas totais e frações e outros conforme gravidade.',
                  '**Exame específico**: **1ª amostra de sorologia para Febre Maculosa** (resultado em ~13 dias) e programar **2ª coleta após 14–15 dias** (padrão-ouro pareado).',
                  '**Alterações laboratoriais esperadas**: anemia, plaquetopenia, série branca com desvio à esquerda, elevação de CPK, DHL, TGO, TGP e bilirrubinas.',
                ],
              },
              {
                step: '3',
                label: 'Notificar e iniciar Doxiciclina IMEDIATAMENTE',
                tone: 'red',
                items: [
                  'Preencher a ficha de **notificação compulsória**.',
                  'Iniciar **Doxiciclina (VO ou EV) imediatamente** — idealmente **antes do 5º dia de doença**, sem aguardar resultados sorológicos.',
                ],
              },
              {
                step: '4',
                label: 'Definir alocação (Internação vs. Alta supervisionada)',
                tone: 'purple',
                items: [
                  '**REG e/ou sinais de acometimento endotelial (petéquias, sufusões hemorrágicas) ou disfunção orgânica**: **INTERNAR** (UTI se acometimento endotelial, neurológico, renal, pulmonar, cardíaco ou hemodinâmico).',
                  '**Bom estado geral, estável e baixa suspeita / sem critérios de gravidade**: **ALTA HOSPITALAR** com manutenção do tratamento empírico, solicitação de nova sorologia após 14–15 dias, retorno agendado com pediatra titular ou retaguarda de infectologia e orientação rigorosa de sinais de alarme.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '4. Tratamento Antimicrobiano e Profilaxia',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'text',
            content:
              'O tratamento deve ser iniciado **na suspeita clínica**, idealmente **antes do 5º dia de evolução**, constituindo a medida de maior impacto na redução de formas graves e da letalidade.',
          },
          {
            type: 'table',
            color: 'green',
            caption: 'Antimicrobiano de primeira escolha na Febre Maculosa Brasileira',
            headers: ['Antimicrobiano', 'Faixa de peso / idade', 'Posologia', 'Via', 'Duração'],
            alignments: ['left', 'left', 'left', 'center', 'left'],
            rows: [
              [
                'Doxiciclina',
                'Crianças < 45 kg',
                '2,2 mg/kg/dose de 12/12h (máx. 100 mg/dose)',
                'VO ou EV',
                'Manter por pelo menos 3 dias após cessar a febre e melhora clínica (geralmente 7 dias; pode ser estendida em casos graves)',
              ],
              [
                'Doxiciclina',
                'Adolescentes / ≥ 45 kg',
                '100 mg de 12/12h',
                'VO ou EV',
                'Manter por pelo menos 3 dias após cessar a febre e melhora clínica (geralmente 7 dias; pode ser estendida em casos graves)',
              ],
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Profilaxia NÃO recomendada',
            text: '**Não se recomenda tratamento profilático** após picada de carrapato em pacientes sem suspeita clínica (ausência de febre súbita associada a cefaleia/mialgia/artralgia/náuseas/vômitos). Nesses casos, orientar sobre sinais de alarme, período de incubação (2 a 14 dias) e necessidade de retorno precoce se surgirem sintomas.',
          },
        ],
      },
      {
        title: '5. Critérios de Internação, UTI e Alta Hospitalar',
        color: 'slate',
        icon: 'logout',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                badge: 'Internação / UTI',
                title: 'Indicações de Internação',
                tone: 'red',
                items: [
                  'Regular estado geral (REG)',
                  'Sinais de acometimento endotelial (petéquias, sufusões hemorrágicas)',
                  'Acometimento neurológico, renal, pulmonar, cardíaco ou hemodinâmico → **internação em UTI**',
                ],
              },
              {
                badge: 'Seguimento Ambulatorial',
                title: 'Critérios de Alta Hospitalar',
                tone: 'green',
                items: [
                  'Paciente clinicamente estável, em bom estado geral e com baixa suspeita / baixo risco de progressão',
                  'Iniciar e manter antibioticoterapia empírica com doxiciclina',
                  'Solicitar coleta da 2ª amostra de sorologia no 14º–15º dia do quadro',
                  'Garantir retorno para reavaliação e checagem de sorologia com pediatra titular ou retaguarda de infectologia',
                  'Orientar sinais de alarme de possível evolução para forma grave',
                ],
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Brasil. Ministério da Saúde. Secretaria de Vigilância em Saúde. Departamento de Imunização e Doenças Transmissíveis. Febre maculosa: aspectos epidemiológicos, clínicos e ambientais. Brasília: Ministério da Saúde; 2022.',
      'Boletim Epidemiológico Paulista (BEPA). 2021;18(213):54-78.',
      'Instituto Pasteur. Orientações Técnicas — Febre Maculosa. São Paulo: Instituto Pasteur; jun 2023.',
    ],
  },

  'gengivoestomatite-herpetica': {
    id: 'gengivoestomatite-herpetica',
    title: 'Gengivoestomatite Herpética em Crianças e Adolescentes',
    subtitle: 'Diagnóstico clínico, suporte álgico/hídrico e indicações de aciclovir',
    icon: '👄',
    especialidade: 'Infectologia',
    color: 'rose',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 3 · Jun/2025',
    shortcut: {
      label: 'Dosagens — Cálculo Rápido',
      desc: 'Analgésicos e antivirais por peso',
      path: '/dosagens',
    },
    intro:
      'A gengivoestomatite herpética é a manifestação mais comum da primoinfecção pelo **vírus herpes simples (HSV)** na infância. Acomete principalmente crianças entre **6 meses e 5 anos de idade**, podendo ocorrer também em crianças maiores e adolescentes, sem padrão sazonal de maior incidência.',
    sections: [
      {
        title: '1. Diagnóstico Clínico',
        color: 'rose',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Achados clássicos',
                text: 'Lesões ulcerativas em gengivas e mucosa oral, frequentemente acompanhadas de **vesículas periorais**.',
              },
              {
                label: 'Sintomas associados',
                text: 'Febre, halitose (mau hálito), dificuldade para se alimentar e linfonodomegalia cervical.',
              },
              {
                label: 'Incubação e transmissibilidade',
                text: 'Período de incubação médio de **4 dias**, mantendo eliminação viral em média por **7 dias**.',
              },
              {
                label: 'Escore de risco',
                text: 'Não há escore específico aplicável.',
              },
            ],
          },
        ],
      },
      {
        title: '2. Exames Complementares',
        color: 'blue',
        icon: 'clipboard',
        blocks: [
          {
            type: 'callout',
            tone: 'blue',
            title: 'Conduta laboratorial de rotina',
            text: '**Normalmente não há indicação de exames laboratoriais.** Não coletar exames de rotina em quadros não complicados.',
          },
          {
            type: 'subheading',
            text: 'Exames em situações específicas',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Necessidade de confirmação etiológica',
                text: 'Cultura viral, sorologia, métodos moleculares (PCR) ou imunofluorescência.',
              },
              {
                label: 'Suspeita de sepse',
                text: 'Seguir protocolo institucional de sepse pediátrica.',
              },
              {
                label: 'Suspeita de encefalite',
                text: 'Coletar líquor (LCR) com painel específico de detecção viral.',
              },
              {
                label: 'Meningoencefalite herpética com convulsão',
                text: 'Solicitar eletroencefalograma (EEG).',
              },
              {
                label: 'Suspeita de pneumonite',
                text: 'Solicitar radiografia de tórax.',
              },
            ],
          },
        ],
      },
      {
        title: '3. Tratamento e Terapia Antiviral',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'text',
            content:
              'O manejo baseia-se em quatro pilares: **manter hidratação**, **controlar a dor**, **prevenir aderência dos lábios** e avaliar indicação de **antiviral específico**.',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Hidratação e dieta',
                text: 'Estimular ingesta de líquidos para evitar desidratação e oferecer **dieta pastosa e fria em livre demanda**.',
              },
              {
                label: 'Controle álgico e febril',
                text: 'Utilizar analgésicos e antitérmicos (**dipirona** ou **paracetamol**).',
              },
              {
                label: 'Cuidados locais',
                text: 'Realizar hidratação frequente dos lábios para prevenir aderência labial.',
              },
            ],
          },
          {
            type: 'table',
            color: 'green',
            caption: 'Indicação e posologia do Aciclovir',
            headers: ['Perfil do paciente', 'Critério de indicação', 'Posologia / Via'],
            alignments: ['left', 'left', 'left'],
            rows: [
              [
                'Imunocompetentes',
                'Dor intensa e dificuldade importante para ingesta alimentar, iniciado em **até 96 horas** do surgimento das lesões',
                'Aciclovir VO: **15 mg/kg/dose** (máx. **200 mg/dose**), em **5 tomadas/dia**',
              ],
              [
                'Imunocomprometidos',
                'Indicação formal de terapia sistêmica',
                'Aciclovir **endovenoso (EV)**, com duração mais prolongada (internação)',
              ],
            ],
          },
        ],
      },
      {
        title: '4. Critérios de Internação, Alta e Seguimento',
        color: 'amber',
        icon: 'logout',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                badge: 'Internação',
                title: 'Indicações de Internação Hospitalar',
                tone: 'red',
                items: [
                  'Impossibilidade de manter hidratação por via oral',
                  'Pacientes imunossuprimidos (necessidade de aciclovir EV)',
                  'Presença de complicações: encefalite, epiglotite, pneumonite ou eczema herpético',
                ],
              },
              {
                badge: 'Alta',
                title: 'Critérios de Alta e Retorno',
                tone: 'green',
                items: [
                  'Paciente hidratado, em bom estado geral e com poucas lesões',
                  'Capacidade de ingerir líquidos e alimentos pastosos',
                  'Não há necessidade de retorno ambulatorial de rotina nem coleta de exames',
                ],
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Amir J, Harel L, Smetana Z, Varsano I. Treatment of herpes simplex gingivostomatitis with aciclovir in children: a randomised double blind placebo controlled study. BMJ. 1997;314:1800-1803.',
      'Arch Dis Child. 2009;94:165.',
      'Nasser M, Fedorowicz Z, Khoshnevisan MH, Shahiri Tabarestani M. Acyclovir for treating primary herpetic gingivostomatitis. Cochrane Database Syst Rev.',
      'BMC Infect Dis. 2020;20(1):782. doi:10.1186/s12879-020-05509-2.',
    ],
  },

  impetigo: {
    id: 'impetigo',
    title: 'Impetigo em Crianças e Adolescentes',
    subtitle: 'Formas bolhosa e não bolhosa, critérios para terapia tópica vs. oral',
    icon: '🧴',
    especialidade: 'Infectologia',
    color: 'amber',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 2 · Out/2023',
    shortcut: {
      label: 'Dose Cefalexina',
      desc: 'Cálculo rápido de cefalexina VO',
      path: '/dosagens?drug=cefalexina',
    },
    intro: [
      'O impetigo é uma infecção bacteriana superficial cutânea causada principalmente por Streptococcus pyogenes e Staphylococcus aureus. Pode ser **primário** (invasão bacteriana em pele previamente íntegra) ou **secundário** (sobreposto a lesão cutânea por outra dermatose ou trauma).',
      'Apresenta-se classicamente nas formas **não bolhosa** e **bolhosa**. O diagnóstico é clínico e não exige exames complementares de rotina.',
    ],
    sections: [
      {
        title: '1. Formas Clínicas e Diagnóstico',
        color: 'amber',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                badge: 'S. pyogenes e S. aureus',
                title: 'Impetigo Não Bolhoso',
                tone: 'amber',
                text: 'Pápulas eritematosas ou pequenas vesículas que, ao se romperem, deixam erosão com **crostas acastanhadas**, podendo ser dolorosas. Acomete principalmente **face e extremidades**. Pode resolver espontaneamente em 2–3 semanas, porém o tratamento reduz autoinoculação, complicações e transmissão para contatos.',
              },
              {
                badge: 'S. aureus',
                title: 'Impetigo Bolhoso',
                tone: 'orange',
                text: 'Vesículas ou bolhas semitensas de conteúdo claro que, ao se romperem, deixam erosão de **fundo raso e limpo**. Ocorre com frequência em **regiões de dobras e tronco**. Pode associar-se a prurido local, adinamia, febre e linfadenopatia.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'blue',
            title: 'Exames complementares',
            text: 'Não há necessidade de exames complementares de rotina nem de controle durante o tratamento (escore de risco não se aplica). Caso **não haja resposta satisfatória**, coletar **cultura da lesão** e indicar novo ciclo de antibiótico guiado pelo antibiograma, se possível.',
          },
        ],
      },
      {
        title: '2. Algoritmo de Decisão Terapêutica',
        color: 'orange',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Definição entre terapia tópica e oral',
            steps: [
              {
                step: '1',
                label: 'Avaliar extensão e gravidade das lesões',
                tone: 'amber',
                text: 'Verificar se há **lesões > 10 cm** OU comprometimento de **> 2% da área de superfície corporal** (ou quadro extenso/complicado).',
              },
              {
                step: '2',
                label: 'NÃO (Impetigo localizado) → Antibiótico tópico + higiene local',
                tone: 'green',
                items: [
                  'Iniciar **Mupirocina**, **Retapamulina 1%** (uso permitido em crianças **> 9 meses**) ou **Ácido fusídico**.',
                  'A retapamulina 1% apresenta altas taxas de cura, inclusive para S. aureus resistentes a outros antibióticos tópicos.',
                  'Associar cuidados de higiene pessoal e **limpeza local com água e sabonete**, reduzindo reinfecção e disseminação.',
                ],
              },
              {
                step: '3',
                label: 'SIM (Impetigo extenso ou complicado) → Antibiótico oral por 7 dias',
                tone: 'orange',
                items: [
                  'Iniciar **Cefalexina (50 mg/kg/dia)**, **Cefadroxila (30 mg/kg/dia)** ou **Amoxicilina + Clavulanato (50 mg/kg/dia)** por **7 dias**.',
                  'O tratamento oral por 7 dias é suficiente para erradicação da infecção.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '3. Antimicrobianos e Posologias',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'table',
            color: 'green',
            caption: 'Antimicrobianos tópicos (impetigo localizado)',
            headers: ['Substância', 'Apresentação', 'Via', 'Frequência', 'Observação'],
            alignments: ['left', 'left', 'center', 'center', 'left'],
            rows: [
              ['Mupirocina (Bactroban®)', 'Pomada ou creme', 'Cutânea', '8/8 horas', 'Primeira escolha tópica'],
              [
                'Retapamulina (Altargo®)',
                'Pomada 1%',
                'Cutânea',
                '12/12 horas',
                'Indicado em crianças > 9 meses; alta taxa de cura (inclusive S. aureus resistente a outros tópicos)',
              ],
            ],
            note: 'Ácido fusídico tópico também é citado como alternativa para impetigo localizado.',
          },
          {
            type: 'table',
            color: 'blue',
            caption: 'Antimicrobianos orais (impetigo extenso ou complicado — duração de 7 dias)',
            headers: ['Substância', 'Apresentação', 'Dose', 'Frequência', 'Dose mín. / máx.'],
            alignments: ['left', 'left', 'left', 'center', 'left'],
            rows: [
              ['Cefalexina', '250 mg/5 mL', '50 mg/kg/dia VO', '6/6 horas', 'Mín.: 50 mg · Máx.: 4 g/dia'],
              [
                'Cefadroxila',
                '250 mg/5 mL; 500 mg/5 mL; 500 mg/cp',
                '30 mg/kg/dia VO',
                '12/12 horas',
                'Mín.: 30 mg · Máx.: 2 g/dia',
              ],
              [
                'Amoxicilina + Clavulanato',
                '400+57 mg/5 mL; 875+125 mg/cp',
                '50 mg/kg/dia VO (amoxicilina)',
                '12/12 horas',
                'Mín.: 50 mg · Máx.: 1,75 g/dia',
              ],
            ],
          },
          {
            type: 'callout',
            tone: 'purple',
            title: 'Episódios recorrentes — Descolonização nasal',
            text: 'Em pacientes com episódios recorrentes de impetigo, pode-se realizar **descolonização nasal com mupirocina creme por 10 dias**.',
          },
        ],
      },
      {
        title: '4. Critérios de Alta e Sinais de Retorno',
        color: 'slate',
        icon: 'logout',
        blocks: [
          {
            type: 'kv',
            items: [
              { key: 'Conversão para terapia oral', value: 'Melhora da extensão da lesão.' },
              { key: 'Critérios de alta', value: 'Melhora da extensão da lesão e paciente afebril.' },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Orientar retorno ambulatorial imediato se:',
            items: [
              'As lesões aumentarem durante o tratamento',
              'Persistência ou aparecimento de febre',
              'Fraqueza, mal-estar ou taquicardia',
              'Persistência das lesões ao final do tratamento',
            ],
          },
        ],
      },
    ],
    references: [
      'Koning S, van der Sande R, Verhagen AP, et al. Interventions for impetigo. Cochrane Database Syst Rev. 2012;(1):CD003261.',
      'Pediatr Dermatol. 2012;29(3):243-248.',
      'Koning S, Verhagen AP, van Suijlekom-Smit LWA, et al. Interventions for impetigo. Br J Gen Pract. 2003;53(491):480-487.',
    ],
  },

  'linfoadenopatia-aguda': {
    id: 'linfoadenopatia-aguda',
    title: 'Linfoadenopatia Aguda em Crianças e Adolescentes',
    subtitle: 'Diagnóstico diferencial, sinais de alarme, fluxograma de UPA e conduta',
    icon: '🔬',
    especialidade: 'Infectologia',
    color: 'teal',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 3 · Set/2025',
    shortcut: {
      label: 'Dosagens — Cálculo Rápido',
      desc: 'Antimicrobianos por peso',
      path: '/dosagens',
    },
    intro: [
      'A linfoadenopatia representa anormalidade no tamanho ou na consistência dos linfonodos (LND), com múltiplas etiologias possíveis. A causa mais frequente é **reacional (linfadenite) sem causa definida** (~65% dos casos, estimando-se que a maioria seja secundária a infecções virais).',
      'O diagnóstico é essencialmente clínico, reservando-se os exames complementares para a elucidação etiológica (reacional, inflamatória/infecciosa ou neoplásica).',
    ],
    sections: [
      {
        title: '1. Tamanhos Normais e Etiologias Mais Comuns',
        color: 'teal',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'kv',
            items: [
              { key: 'Cadeias axilar e cervical', value: 'Normais até **1 cm** de diâmetro' },
              { key: 'Cadeia inguinal', value: 'Normal até **1,5 cm** de diâmetro' },
              { key: 'Cadeia epitroclear', value: 'Normal até **0,5 cm** de diâmetro' },
              {
                key: 'Cadeia supraclavicular',
                value: '**Sempre considerada alterada** quando palpável (sinal de alarme)',
              },
            ],
          },
          {
            type: 'table',
            color: 'teal',
            caption: 'Diagnóstico diferencial das principais etiologias',
            headers: ['Etiologia', 'Evolução temporal', 'Exame físico', 'Agentes / Condições principais'],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              [
                'Secundária à infecção viral (25%)',
                'Autolimitada, em geral até 7 dias',
                'LND fibroelástico, não aderido, uni ou bilateral',
                'Rinovírus, Adenovírus, Influenza, Parainfluenza, VSR, EBV, CMV',
              ],
              [
                'Linfadenite bacteriana (5 a 6%)',
                'Dias a 1 semana',
                'Edema progressivo e doloroso, LND fibroelástico ou firme, mais localizado; eritema e limitação da mobilidade cervical',
                'S. aureus e S. pyogenes (50%), Streptococcus grupo B (neonatos) e grupo A, anaeróbios (1%)',
              ],
              [
                'Neoplásica (4 a 5%)',
                'Mais de 7 dias',
                'LND endurecido e aderido, > 2 cm; emagrecimento e sintomas sistêmicos',
                'Linfoma de Hodgkin (> 6 anos) e Linfoma Não Hodgkin (< 6 anos)',
              ],
            ],
            note: 'Etiologias subagudas/crônicas (< 1% cada): Bartonella (doença da arranhadura do gato), toxoplasmose, vírus (CMV, HIV), micobactérias, massas cervicais congênitas (cisto dermoide, ducto tireoglosso, fenda branquial, timo ectópico), doença de Kikuchi-Fujimoto, histiocitoses e Síndrome de Kawasaki.',
          },
        ],
      },
      {
        title: '2. Fluxograma de Abordagem na Urgência',
        color: 'cyan',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Conduta conforme tempo de evolução e sinais de gravidade',
            steps: [
              {
                step: '1',
                label: 'Quadro Agudo (até 7 dias) — Suspeita de Linfadenite Bacteriana',
                tone: 'amber',
                items: [
                  '**Sem sintomas graves**: não há necessidade de exames complementares; iniciar ATB VO (**Cefadroxila** ou **Amoxicilina-clavulanato**) e reavaliar em **48–72 horas**. Se melhora clínica → completar **10 dias** (ou 5 dias após resolução dos sintomas).',
                  '**Com sintomas graves ou sem melhora em 48–72h**: solicitar **HMG, PCR, HMC e USG local**; **internar com ATB parenteral** — **Oxacilina (1ª escolha)**, Amoxicilina-clavulanato (suspeita de anaeróbios) ou Clindamicina. Se abscesso, discutir abordagem com equipe cirúrgica.',
                ],
              },
              {
                step: '2',
                label: 'Quadro Agudo (até 7 dias) — Suspeita Viral',
                tone: 'green',
                items: [
                  '**Sem sintomas graves**: alta com sintomáticos e orientações de sinais de alarme.',
                  '**Com sintomas graves**: internação para investigação urgente, coleta de exames (incluindo lise tumoral e disfunção orgânica), USG local (avaliar complicações), RX de tórax (mediastino, TB) e considerar ATB EV se sinais de infecção sistêmica.',
                ],
              },
              {
                step: '3',
                label: 'Quadro Subagudo (ex.: CMV, EBV ou outras causas)',
                tone: 'blue',
                items: [
                  '**Sem sintomas graves**: seguimento ambulatorial; considerar sorologias (**CMV, EBV, HIV, toxoplasmose**) e investigação ambulatorial.',
                  '**Com sintomas graves**: internação para investigação urgente, exames de lise tumoral e disfunção orgânica, USG, RX de tórax (mediastino, TB) e considerar ATB EV se sinais de infecção sistêmica.',
                ],
              },
              {
                step: '4',
                label: 'Quadro Crônico (> 4 semanas) — Pesquisar Suspeita de Neoplasia',
                tone: 'red',
                text: 'Avaliar sinais de alarme oncológicos: **perda de peso, sudorese noturna, progressão rápida do LND, LND endurecido/aderido, LND supraclavicular palpável ou hepatoesplenomegalia**.',
                items: [
                  '**Sem suspeita de neoplasia**: retorno ambulatorial para investigação etiológica e seguimento.',
                  '**Com suspeita de neoplasia**: coletar **exames de lise tumoral, HMG, enzimas hepáticas, função renal e hepática** e solicitar **RX de tórax** (alargamento de mediastino). Se **exames alterados** → internação com programação de biópsia e seguimento com oncologia pediátrica. Se **exames normais** → seguimento ambulatorial precoce com oncologia pediátrica ou internação eletiva.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '3. Exames Complementares e Indicações de Biópsia',
        color: 'blue',
        icon: 'clipboard',
        blocks: [
          {
            type: 'subheading',
            text: 'Investigação etiológica dirigida',
          },
          {
            type: 'list',
            items: [
              {
                label: 'USG de partes moles local',
                text: 'Avalia presença e extensão de abscesso, características de malignidade e diagnóstico diferencial de massas cervicais congênitas.',
              },
              {
                label: 'Exames infecciosos/inflamatórios',
                text: 'Hemograma, hemocultura e PCR (suspeita de infecção bacteriana ou neoplasia); teste rápido para Streptococcus grupo A e cultura de orofaringe se amigdalite; sorologias (CMV, EBV, Herpes 6, toxoplasmose, HIV e Bartonella).',
              },
              {
                label: 'Suspeita de neoplasia / lise tumoral',
                text: 'DHL, ácido úrico, fósforo, cálcio, potássio e creatinina.',
              },
              {
                label: 'Outros exames conforme hipótese',
                text: 'RX de tórax e USG de abdome (outros sítios de linfonodomegalia); PPD se suspeita de tuberculose; RNM para massas cervicais profundas/aderidas de difícil avaliação ao USG.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Indicações de Biópsia de Linfonodo',
            text: 'Indicada quando houver quadro sugestivo de neoplasia ou evolução crônica sem melhora após tratamento inicial:',
            items: [
              'Linfonodo de crescimento constante por **2 a 3 semanas**',
              'Consistência **endurecida** e **aderido**',
              'Linfonodo **indolor**',
              'Linfonodo **supraclavicular palpável**',
              'Duração **maior que 4 a 6 semanas**',
              'Alterações em exames de imagem indicativas de biópsia',
              'RX de tórax com **alargamento de mediastino**',
            ],
          },
        ],
      },
      {
        title: '4. Tratamento e Controle Evolutivo',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'table',
            color: 'green',
            caption: 'Esquemas terapêuticos conforme etiologia',
            headers: ['Etiologia', 'Medicação', 'Posologia', 'Duração / Observações'],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              ['Viral / Reacional', 'Analgésicos', 'Conforme dor local', 'Suporte clínico e observação'],
              ['Bacteriana (VO)', 'Cefadroxila', '30 mg/kg/dia, 12/12h', 'Mínimo de 7 dias (fluxograma: 10 dias ou 5 dias após resolução)'],
              ['Bacteriana (VO)', 'Amoxicilina + Clavulanato', '50 mg/kg/dia, 8/8h', 'Mínimo de 7 dias'],
              ['Bacteriana (VO)', 'Clindamicina', '30 mg/kg/dia, 8/8h', 'Mínimo de 7 dias'],
              ['Bacteriana (Parenteral)', 'Oxacilina (1ª escolha)', '100 mg/kg/dia, 6/6h', 'Mínimo de 7 dias; ajustar conforme antibiograma'],
              ['Bacteriana (Parenteral)', 'Clindamicina', '30 a 40 mg/kg/dia, 8/8h', 'Mínimo de 7 dias (Amox-clav EV se suspeita de anaeróbios)'],
              [
                'Doença da arranhadura do gato',
                'Azitromicina ou Sulfametoxazol + Trimetoprim',
                'Azitro: 10 mg/kg/dia no D1 e 5 mg/kg/dia até D5 (1x/dia)\nSMX-TMP: 40 mg/kg/dia (de SMT)',
                'Tratamento específico para Bartonella',
              ],
              ['Outras causas', 'Tratamento específico', 'Conforme diagnóstico', 'Pode incluir exérese, outros antibióticos ou quimioterapia'],
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Controle durante o tratamento das causas agudas',
            text: 'Sem necessidade de exames laboratoriais na ausência de complicações. Se houver **piora ou persistência após 48 a 72 horas** de antibioticoterapia apropriada, solicitar:',
            items: [
              'Ultrassonografia local (considerar TC ou RNM se USG insuficiente ou indisponível)',
              'Hemograma, hemocultura e PCR de controle',
              'Exames específicos para diagnósticos diferenciais',
            ],
          },
        ],
      },
      {
        title: '5. Internação, UTI e Critérios de Alta',
        color: 'red',
        icon: 'alert',
        blocks: [
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                badge: 'Enfermaria',
                title: 'Critérios de Internação',
                tone: 'amber',
                items: [
                  'Presença de abscesso',
                  'Falha de tratamento com antibiótico VO',
                  'Necessidade de biópsia de linfonodo (pode ser eletiva)',
                  'Diagnóstico oncológico com risco de lise tumoral ou outras complicações',
                ],
              },
              {
                badge: 'Gravidade',
                title: 'Critérios de UTI',
                tone: 'red',
                items: [
                  'Sepse',
                  'Disfunção de órgão ou sistema',
                  'Síndrome da veia cava superior',
                  'Síndrome de lise tumoral',
                  'Insuficiência respiratória',
                ],
              },
              {
                badge: 'Alta',
                title: 'Critérios de Alta',
                tone: 'green',
                items: [
                  'Redução dos sinais flogísticos',
                  'Afebril há 48 horas',
                  'Melhora do estado geral',
                ],
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Weinstock MS, Patel NA, Smith LP. Pediatric Cervical Lymphadenopathy. Pediatr Rev. 2018;39(9):433-443.',
      'Rosenberg TL, Nolder AR. Pediatric cervical lymphadenopathy. Otolaryngol Clin North Am. 2014;47(5):721-731.',
      'Glob Pediatr Health. 2019;6.',
      'Sociedade Brasileira de Pediatria (SBP). Documento Científico sobre Linfonodomegalias na Infância. 2019;3:1-9.',
    ],
  },

  'otite-media-aguda': {
    id: 'otite-media-aguda',
    title: 'Otite Média Aguda em Crianças e Adolescentes',
    subtitle: 'Critérios diagnósticos, observação vigilante, dose alta de amoxicilina e falhas',
    icon: '👂',
    especialidade: 'Infectologia',
    color: 'blue',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 4 · Ago/2025',
    shortcut: {
      label: 'Dose Amoxicilina',
      desc: 'Cálculo rápido de amoxicilina VO',
      path: '/dosagens?drug=amoxicilina',
    },
    intro: [
      'A otite média aguda (OMA) caracteriza-se pela instalação rápida de sinais e sintomas inflamatórios da orelha média, sendo mais prevalente no sexo masculino e com pico de incidência entre **6 e 24 meses de idade**.',
      'A atualização de 2025 reforça o diagnóstico estrito com presença de efusão, o uso de **dose elevada de amoxicilina (80–90 mg/kg/dia)** diante do perfil brasileiro de resistência pneumocócica e a definição clara do tempo de tratamento (7 vs. 10 dias).',
    ],
    sections: [
      {
        title: '1. Diagnóstico Clínico e Epidemiologia',
        color: 'blue',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'callout',
            tone: 'red',
            title: 'Regra fundamental da otoscopia',
            text: '**O diagnóstico de OMA exige a presença de efusão em orelha média.** Hiperemia isolada da membrana timpânica **NÃO** confirma o diagnóstico.',
          },
          {
            type: 'subheading',
            text: 'Critérios diagnósticos (Academia Americana de Pediatria — ao menos 1 critério)',
          },
          {
            type: 'list',
            items: [
              '**Abaulamento moderado ou severo** da membrana timpânica (MT); **OU**',
              '**Otorreia de início recente** não atribuível a otite externa; **OU**',
              '**Abaulamento leve da MT** associado a: início recente (< 48h) de otalgia (em bebês, manipulação excessiva da orelha) **OU** hiperemia importante da MT.',
            ],
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                badge: 'Etiologia',
                title: 'Agentes e Frequências',
                tone: 'blue',
                items: [
                  'Streptococcus pneumoniae: **~40%**',
                  'Haemophilus influenzae: **~25–30%** (frequentemente produtor de beta-lactamase)',
                  'Moraxella catarrhalis: **~10–15%** (alta produção de beta-lactamase)',
                  'Vírus respiratórios: **~20%** (isolados ou em coinfecção)',
                  'Outros: Streptococcus grupo A e Staphylococcus aureus',
                ],
              },
              {
                badge: 'Vigilância Brasil',
                title: 'Perfil de Resistência do Pneumococo',
                tone: 'amber',
                items: [
                  '**Penicilina**: ~20% com resistência intermediária (justifica dose alta de amoxicilina)',
                  '**Macrolídeos**: resistência em aproximadamente **40%** das cepas',
                  '**Cefalosporinas de 3ª geração**: resistência baixa (**< 5%**)',
                ],
              },
            ],
          },
          {
            type: 'text',
            content:
              '**Exames complementares:** indicados apenas na suspeita de complicações — mastoidite (TC de mastoide), meningite (LCR), abscesso cerebral (TC ou RM de crânio), labirintite, paralisia facial ou trombose.',
          },
        ],
      },
      {
        title: '2. Sinais de Gravidade e Algoritmo de Manejo',
        color: 'indigo',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'callout',
            tone: 'amber',
            title: 'Sinais de Gravidade na OMA',
            items: [
              'Otalgia intensa (sem melhora com analgésicos simples)',
              'Otalgia persistente (**> 48 horas**)',
              'Febre **≥ 39 °C**',
              'Otorreia recente (indicando possível ruptura da membrana timpânica)',
              'Toxemia ou prostração significativa',
            ],
          },
          {
            type: 'steps',
            title: 'Fluxograma de decisão terapêutica (prescrever analgesia em TODOS os casos)',
            steps: [
              {
                step: '1',
                label: 'Otoscopia sugestiva de OMA?',
                tone: 'slate',
                items: [
                  '**NÃO**: alta com analgesia, orientações e seguimento.',
                  '**SIM**: prescrever analgesia e estratificar por gravidade, idade e lateralidade.',
                ],
              },
              {
                step: '2',
                label: 'Indicação imediata de antibioticoterapia',
                tone: 'red',
                items: [
                  '**Qualquer idade COM sinais de gravidade**',
                  '**Crianças < 6 meses** (independentemente de gravidade ou lateralidade)',
                  '**Crianças de 6 meses a 2 anos com OMA BILATERAL** (mesmo sem sinais de gravidade)',
                ],
              },
              {
                step: '3',
                label: 'Decisão compartilhada com a família (Observação vs. Antibiótico)',
                tone: 'amber',
                text: 'Aplicável a **6 meses a 2 anos com OMA UNILATERAL sem sinais de gravidade** e a **≥ 2 anos sem sinais de gravidade** (uni ou bilateral):',
                items: [
                  '**Opção 1**: observação vigilante por **48–72 horas** com analgesia e seguimento garantido (pediatra titular ou reavaliação).',
                  '**Opção 2**: início imediato de tratamento antimicrobiano.',
                  'Se não houver melhora após conduta conservadora → iniciar tratamento antimicrobiano.',
                ],
              },
              {
                step: '4',
                label: 'Falha terapêutica ou intolerância oral (48–72 horas)',
                tone: 'purple',
                text: 'Reavaliação clínica após **48–72 horas** é obrigatória. Na ausência de melhora, piora ou recusa à medicação VO:',
                items: [
                  'Se terapia inicial com amoxicilina → trocar para **Amoxicilina + Clavulanato** (ou **Axetilcefuroxima**).',
                  'Considerar **Ceftriaxona 50 mg/kg/dia EV ou IM por 3 dias**.',
                  'Avaliar necessidade de timpanocentese em casos recorrentes ou resistentes.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '3. Manejo da Dor e Condutas a Evitar',
        color: 'teal',
        icon: 'heart',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Prioridade clínica',
                text: 'O controle da dor é essencial independentemente da prescrição de antibióticos, sendo a medida central durante a observação por 48h.',
              },
              {
                label: 'Analgésicos',
                text: '**Dipirona**, **Ibuprofeno** ou **Paracetamol**.',
              },
              {
                label: 'Medidas de conforto',
                text: 'Compressas mornas locais e elevação da cabeceira/posição elevada.',
              },
              {
                label: 'Gotas otológicas',
                text: '**Evitar gotas tópicas na suspeita de perfuração timpânica**.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Terapias NÃO recomendadas na OMA',
            text: '**Não prescrever** anti-histamínicos, corticoides, descongestionantes ou antibióticos tópicos para o tratamento de otite média aguda.',
          },
        ],
      },
      {
        title: '4. Terapia Antimicrobiana e Tempo de Tratamento',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'table',
            color: 'blue',
            caption: 'Duração recomendada do tratamento via oral',
            headers: ['Faixa etária', 'Gravidade', 'Duração recomendada'],
            alignments: ['left', 'left', 'center'],
            rows: [
              ['< 2 anos', 'Qualquer gravidade', '10 dias'],
              ['> 2 anos', 'Leve a moderada (sem sinais de gravidade)', '7 dias'],
              ['Qualquer idade', 'Grave (com sinais de gravidade)', '10 dias'],
            ],
          },
          {
            type: 'table',
            color: 'green',
            caption: 'Antimicrobianos, posologias e doses máximas',
            headers: ['Antimicrobiano', 'Dose pediátrica', 'Dose máxima', 'Indicações e observações'],
            alignments: ['left', 'left', 'center', 'left'],
            rows: [
              [
                'Amoxicilina',
                '80–90 mg/kg/dia VO, em 2 doses',
                '4 g/dia',
                '1ª linha (terapia inicial); cobertura para pneumococo com resistência intermediária',
              ],
              [
                'Amoxicilina + Clavulanato',
                '80–90 mg/kg/dia VO (amoxicilina), em 2 doses',
                '4 g/dia (amoxicilina)',
                '2ª opção: casos refratários, uso de beta-lactâmico/amoxicilina nos últimos 30 dias, conjuntivite purulenta associada (H. influenzae) ou OMA recorrente sem resposta à amoxicilina',
              ],
              [
                'Axetilcefuroxima (Cefalosporina 2ª gen.)',
                '30 mg/kg/dia VO, em 2 doses',
                '1 g/dia',
                'Alternativa para alergia leve não mediada por IgE às penicilinas (sem anafilaxia, broncoespasmo ou angioedema)',
              ],
              [
                'Cefdinir (Cefalosporina 3ª gen.)',
                '14 mg/kg/dia VO, em 1 ou 2 doses',
                '600 mg/dia',
                'Alternativa para alergia leve não mediada por IgE às penicilinas (sem anafilaxia, broncoespasmo ou angioedema)',
              ],
              [
                'Ceftriaxona (Cefalosporina 3ª gen.)',
                '50 mg/kg/dia EV ou IM por 3 dias',
                '1 g/dia',
                'Falha de tratamento ou dificuldade para aceitação via oral',
              ],
              [
                'Azitromicina',
                '10 mg/kg VO 1x/dia no D1; após, 5 mg/kg VO 1x/dia do D2 ao D5',
                '500 mg/dia (D1)\n250 mg/dia (D2–D5)',
                'Última opção devido à alta resistência pneumocócica (~40%). Apenas em alergia grave IgE-mediada (anafilaxia, urticária, angioedema) a BLs incluindo cefalosporinas. Não usar em casos de refratariedade',
              ],
            ],
          },
        ],
      },
      {
        title: '5. Avaliação Otorrinolaringológica, Internação e Alta',
        color: 'amber',
        icon: 'alert',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                badge: 'Otorrinolaringologia',
                title: 'Quando acionar / encaminhar ao ORL',
                tone: 'blue',
                items: [
                  '**Urgência / PS (se disponível)**: impossibilidade ou dificuldade na otoscopia por cerume impactado; suspeita de complicações (mastoidite, abscesso intracraniano, paralisia facial); falha terapêutica repetida após tratamento adequado.',
                  '**Encaminhamento ambulatorial**: OMA recorrente (**≥ 3 episódios em 6 meses** ou **≥ 4 episódios em 1 ano**, com pelo menos 1 episódio recente) ou persistência de efusão por **> 3 meses** após episódio agudo.',
                ],
              },
              {
                badge: 'Alocação',
                title: 'Internação, UTI e Alta',
                tone: 'red',
                items: [
                  '**Internação hospitalar**: presença de complicações como mastoidite, meningite ou abscesso cerebral.',
                  '**Internação em UTI**: sepse ou instabilidade hemodinâmica.',
                  '**Critérios de alta**: ausência de complicações.',
                ],
              },
            ],
          },
        ],
      },
    ],
    references: [
      'American Academy of Pediatrics. Clinical practice guideline: The diagnosis and management of acute otitis media. Pediatrics. 2023;151(3):e2023064689.',
      'Ministério da Saúde, Organização Pan-Americana da Saúde (OPAS). Informe Regional SIREVA II: Vigilância por laboratório do Streptococcus pneumoniae. Brasília: Ministério da Saúde; 2022–2023.',
      'Sociedade Brasileira de Pediatria (SBP). Otite Média Aguda: Protocolos Clínicos Atualizados. São Paulo: SBP; 2023.',
      'Agência Nacional de Vigilância Sanitária (ANVISA). Relatório Anual de Resistência Antimicrobiana e Consumo de Antimicrobianos no Brasil. Brasília: ANVISA; 2023.',
      'Instituto Adolfo Lutz. Boletim Epidemiológico sobre Resistência Antimicrobiana: Vigilância de Patógenos Respiratórios. São Paulo: Secretaria da Saúde do Estado de São Paulo; 2023.',
      'Lieberthal AS, Carroll AE, Chonmaitree T, Ganiats TG, Hoberman A, Jackson MA, et al. The diagnosis and management of acute otitis media. Pediatrics. 2013;131(3):e964-e999.',
      'Venekamp RP, Sanders SL, Glasziou PP, Del Mar CB, Rovers MM. Antibiotics for acute otitis media in children. Cochrane Database Syst Rev. 2023;(2):CD000219.',
    ],
  },
};

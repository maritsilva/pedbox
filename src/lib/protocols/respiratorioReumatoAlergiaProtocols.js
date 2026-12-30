export const PROTOCOLS_DATA = {
  'suporte-ventilatorio-nao-invasivo': {
    id: 'suporte-ventilatorio-nao-invasivo',
    title: 'Suporte Ventilatório Não Invasivo em Pediatria',
    subtitle: 'Indicação, escalonamento de oxigenoterapia, CAF, VNI e sedação no departamento de emergência',
    icon: '💨',
    especialidade: 'Respiratório',
    color: 'blue',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Jul/2024',
    shortcut: {
      label: 'Sinais Vitais Pediátricos',
      desc: 'FR e FC de referência por idade',
      path: '/sinais-vitais',
    },
    intro: [
      'Durante o atendimento de pacientes com insuficiência respiratória no Pronto Socorro Pediátrico, a indicação da necessidade e a seleção da estratégia de suporte respiratório são definidas considerando o grau de desconforto do paciente. O **Escore Clínico Respiratório** auxilia nessa classificação, embora o julgamento clínico seja também um parâmetro essencial.',
      'É necessário escalonar o suporte ventilatório de maneira proporcional ao grau de insuficiência respiratória, garantindo segurança e evolução adequadas até a transferência para a Unidade de Terapia Intensiva (UTI).',
    ],
    sections: [
      {
        title: '1. Estratégias de Suporte e Alocação',
        color: 'blue',
        icon: 'wind',
        blocks: [
          {
            type: 'subheading',
            text: 'Modalidades de suporte ventilatório disponíveis',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'Cateter nasal convencional',
              'Máscara Venturi',
              'Máscara simples',
              'Máscara não reinalante (MNR)',
              'Cateter Nasal de Alto Fluxo (CAF)',
              'Ventilação Não Invasiva (VNI — CPAP/BiPAP)',
              'Ventilação invasiva',
            ],
          },
          {
            type: 'callout',
            tone: 'blue',
            title: 'Alocação no Departamento de Emergência',
            items: [
              'Todos os pacientes com insuficiência respiratória que preencham critérios de admissão na Observação devem ser atendidos nesse local ou na sala/leito de emergência.',
              'O atendimento inicial deve ocorrer preferencialmente em **Sala de Emergência**; após estabilização e definição do suporte ventilatório, alocar nos leitos de observação (priorizando leitos designados especificamente para esse fim, quando disponíveis).',
            ],
          },
        ],
      },
      {
        title: '2. Escore Clínico Respiratório (Tabela 1)',
        color: 'cyan',
        icon: 'activity',
        blocks: [
          {
            type: 'table',
            color: 'cyan',
            caption: 'Tabela 1 — Escore Clínico Respiratório',
            headers: ['Parâmetro', '0 pontos', '1 ponto', '2 pontos'],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              [
                'Frequência respiratória (ipm)',
                '< 2 meses: < 50\n2–12 meses: < 40\n1–5 anos: < 30\n> 5 anos: < 20',
                '< 2 meses: 50–60\n2–12 meses: 40–50\n1–5 anos: 30–40\n> 5 anos: 20–30',
                '< 2 meses: > 60\n2–12 meses: > 50\n1–5 anos: > 40\n> 5 anos: > 30',
              ],
              [
                'Ausculta pulmonar',
                'Murmúrio vesicular presente, raros sibilos expiratórios ou estertores',
                'Murmúrio vesicular diminuído, estertores ou sibilos inspiratórios e expiratórios',
                'Murmúrio vesicular diminuído ou ausente, estertores ou sibilos importantes ou tempo expiratório prolongado',
              ],
              [
                'Uso de musculatura acessória',
                'Ausência ou discreto uso de musculatura acessória. Sem batimento de asa nasal',
                'Retração intercostal moderada, uso de musculatura acessória leve a moderada, batimento de asa nasal',
                'Retração intercostal e subesternal grave e batimento de asa nasal',
              ],
              [
                'Estado mental',
                'Normal ou levemente irritado',
                'Irritado, agitado, inquieto',
                'Letárgico',
              ],
              [
                'Saturação de oxigênio',
                '> 95%',
                '90–95%',
                '< 90%',
              ],
              [
                'Cor',
                'Normal',
                'Normal a pálido',
                'Cianótico',
              ],
            ],
            note: 'Classificação do escore: **< 3 pontos = Leve** | **4 a 7 pontos = Moderado** | **8 a 12 pontos = Grave**.',
          },
        ],
      },
      {
        title: '3. Escalonamento do Suporte Ventilatório',
        color: 'teal',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Seleção da modalidade conforme a gravidade',
            steps: [
              {
                step: 'Leve',
                label: 'Desconforto Leve (Escore < 3)',
                tone: 'green',
                text: 'Otimizar medidas de higiene de via aérea, medidas farmacológicas compatíveis com o quadro clínico e suportes convencionais com incremento da fração inspirada de O₂, como cateter nasal, máscara de Venturi e máscara não reinalante (MNR).',
              },
              {
                step: 'Mod',
                label: 'Desconforto Moderado (Escore 4–7)',
                tone: 'amber',
                text: 'Se não houver melhora após otimização das medidas de higiene de via aérea e farmacológicas, considerar **Cateter Nasal de Alto Fluxo (CAF)**, quando disponível. Parâmetros iniciais:',
                items: [
                  {
                    label: 'Fluxo alvo inicial',
                    text: '**2 L/kg/min** (se peso < 10 kg) ou **2 L/kg/min + 0,5 L/kg/min** para cada kg acima de 10 kg, com fluxo máximo indicado de **25 L/min** ou o limitado pela pronga utilizada.',
                  },
                  {
                    label: 'FiO₂',
                    text: 'Suficiente para atingir a saturação alvo.',
                  },
                  {
                    label: 'Temperatura',
                    text: '**35–37 °C** (estabelecida automaticamente pelo aparelho).',
                  },
                  {
                    label: 'Indisponibilidade ou transferência',
                    text: 'Quando o CAF não estiver disponível ou houver transferência prevista para serviço que não dispõe de CAF, considerar **VNI na modalidade CPAP** para suporte até a transferência, privilegiando a gestão adequada do recurso.',
                  },
                ],
              },
              {
                step: 'Grave',
                label: 'Desconforto Grave (Escore ≥ 8)',
                tone: 'red',
                text: 'Após otimização de medidas farmacológicas e fisioterapêuticas, considerar suporte com **Ventilação Não Invasiva (VNI)**, desde que não haja indicação de intubação orotraqueal (IOT) nem contraindicações ao método.',
              },
            ],
          },
        ],
      },
      {
        title: '4. Contraindicações da VNI',
        color: 'red',
        icon: 'alert',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Contraindicações Absolutas',
                badge: 'Absolutas',
                tone: 'red',
                items: [
                  'Parada Cardiorrespiratória (PCR)',
                  'Rebaixamento do nível de consciência',
                  'Necessidade de proteção de via aérea',
                ],
              },
              {
                title: 'Contraindicações Relativas',
                badge: 'Relativas',
                tone: 'amber',
                items: [
                  'Sangramento no trato gastrointestinal (TGI) alto',
                  'Instabilidade hemodinâmica',
                  'Traumas faciais com alteração na anatomia',
                  'Pneumotórax não drenado',
                  'Risco de broncoaspiração',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '5. Sedação Pediátrica, Segurança e Escala RASS',
        color: 'purple',
        icon: 'shield',
        blocks: [
          {
            type: 'text',
            content: 'No suporte ventilatório, a sedação tem o objetivo fundamental de promover a tolerância à modalidade fornecida, permitindo acoplamento adequado e benefício clínico da estratégia indicada. O paciente deve permanecer monitorizado, com dispositivos de ventilação e manejo de via aérea (material de IOT, bolsa-valva-máscara, fonte de O₂ e maleta de via aérea difícil, se detectada necessidade) prontamente disponíveis.',
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Complicações Graves da Sedação',
            text: 'As complicações graves mais comuns envolvem comprometimento das vias aéreas ou depressão respiratória, resultando em obstrução das vias aéreas, hipoventilação, laringoespasmo, hipoxemia e apneia. Hipotensão e parada cardiorrespiratória podem ocorrer, geralmente por reconhecimento e tratamento inadequados do comprometimento respiratório. Complicações raras incluem convulsões, vômitos e reações alérgicas.',
          },
          {
            type: 'subheading',
            text: 'Requisitos do local de sedação pediátrica (Tabela 2)',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'Fonte de oxigênio adequada para a duração do procedimento',
              'Fonte de sucção adequada',
              'Iluminação adequada (considerar necessidade de foco de luz)',
              'Monitor multiparamétrico (ECG, saturação, pressão arterial e frequência respiratória)',
              'Carrinho de emergência com desfibrilador acessível',
              'Maleta de via aérea difícil (quando disponível no serviço)',
              'Mesa de apoio para o material de procedimento e sedação',
              'Espaço suficiente para acomodar equipamento e pessoal necessários e permitir acesso rápido ao paciente',
              'Maca',
            ],
          },
          {
            type: 'text',
            content: 'Sugere-se fortemente o uso da **escala RASS** para quantificar e acompanhar o nível de sedação durante a terapêutica.',
          },
          {
            type: 'table',
            color: 'purple',
            caption: 'Richmond Agitation Sedation Scale (RASS)',
            headers: ['Escore', 'Termos', 'Descrição'],
            alignments: ['center', 'left', 'left'],
            rows: [
              ['+4', 'Combativo', 'Francamente combativo, violento, levando a perigo imediato da equipe de saúde'],
              ['+3', 'Muito agitado', 'Agressivo, pode puxar tubos e cateteres'],
              ['+2', 'Agitado', 'Movimentos não-intencionais frequentes, briga com o respirador (se estiver em ventilação mecânica)'],
              ['+1', 'Inquieto', 'Ansioso, inquieto, mas não agressivo'],
              ['0', 'Alerta e calmo', '—'],
              ['-1', 'Torporoso', 'Não completamente alerta, mas mantém olhos abertos e contato ocular ao estímulo verbal por ≥ 10 seg'],
              ['-2', 'Sedado leve', 'Acorda rapidamente e mantém contato ocular ao estímulo verbal por < 10 seg'],
              ['-3', 'Sedado moderado', 'Movimento ou abertura dos olhos, mas sem contato ocular com o examinador'],
              ['-4', 'Sedado profundamente', 'Sem resposta ao estímulo verbal, mas tem movimentos ou abertura ocular ao estímulo tátil/físico'],
              ['-5', 'Coma', 'Sem resposta aos estímulos verbais ou exame físico'],
            ],
          },
        ],
      },
      {
        title: '6. Medicações e Fluxograma de Sedação',
        color: 'indigo',
        icon: 'pill',
        blocks: [
          {
            type: 'steps',
            title: 'Fluxograma de sedação no paciente em suporte respiratório',
            steps: [
              {
                step: '1',
                label: '1ª Escolha — Dexmedetomidina EV',
                tone: 'blue',
                text: 'Em paciente em suporte respiratório com indicação de sedação após otimização de medidas não farmacológicas de conforto:',
                items: [
                  '**Ataque (bolus)**: 0,5–1 mcg/kg EV em 10 minutos.',
                  '**Infusão contínua**: 0,2–1 mcg/kg/hora (dose inicial sugerida no fluxograma: **0,6 mcg/kg/hora**).',
                ],
              },
              {
                step: '2',
                label: 'Se mantiver desconforto e intolerância ao dispositivo',
                tone: 'amber',
                text: 'Associar medicação conforme a via de administração disponível:',
                items: [
                  {
                    label: 'Via enteral (SNG ou SOG)',
                    text: '**Lorazepam** 0,05 mg/kg/dose a cada 4–8 horas.',
                  },
                  {
                    label: 'Via parenteral',
                    text: '**Cetamina** EV bolus 1–2 mg/kg/dose a cada 4 horas (fluxograma sugere bolus 1 mg/kg/dose a cada 4 h) ou IM 3–7 mg/kg/dose.',
                  },
                ],
              },
              {
                step: '3',
                label: 'Se mantiver agitação/irritabilidade — Sedação difícil',
                tone: 'red',
                text: 'Rever inicialmente todas as etapas realizadas e considerar falha do método. Em casos de **sedação difícil** (ex.: internação recente com uso prolongado de sedação e possível tolerância), iniciar sedação EV contínua da medicação previamente utilizada ou considerar:',
                items: [
                  '**Cetamina EV contínua**: 0,5–1 mg/kg/hora',
                  '**OU Midazolam EV intermitente**: 0,1–0,2 mg/kg/dose a cada 2–4 horas',
                  '**Alternativa à cetamina**: Fentanil EV contínuo 1–2 mcg/kg/hora (uso menos habitual no Pronto Socorro; manter vigilância para **rigidez torácica**).',
                ],
              },
            ],
          },
          {
            type: 'table',
            color: 'indigo',
            caption: 'Tabela 3 — Medicações Indicadas, Doses e Principais Efeitos Colaterais',
            headers: ['Medicamento', 'Via e Dose', 'Dose (> 50 kg)', 'Efeitos Colaterais', 'Comentários'],
            alignments: ['left', 'left', 'left', 'left', 'left'],
            rows: [
              [
                'Dexmedetomidina',
                'IV bolus: 0,5–1 mcg/kg em 10 min\nIV contínuo: 0,2–1 mcg/kg/hora',
                'IV contínuo: 0,2–1 mcg/kg/hora',
                'Bradicardia e/ou hipotensão em altas doses',
                'Pouca depressão respiratória',
              ],
              [
                'Lorazepam',
                'Via SNG ou SOG:\n0,05 mg/kg/dose a cada 4–8 horas',
                '0,5 a 2 mg a cada 4–6 horas',
                'Hipotensão\nDepressão respiratória',
                'Depende da absorção do TGI',
              ],
              [
                'Midazolam',
                'EV bolus: 0,1–0,2 mg/kg/dose a cada 2–4 horas',
                'EV bolus: 2–5 mg/dose a cada 2–4 horas',
                'Depressão respiratória\nInstabilidade hemodinâmica',
                'Sedação\nAnticonvulsivante',
              ],
              [
                'Cetamina',
                'EV bolus: 1–2 mg/kg/dose a cada 4 horas\nIM: 3–7 mg/kg/dose\nEV contínuo: 1–3 mg/kg/hora',
                'EV bolus: 1–4 mg/kg/dose a cada 4 horas\nIM: 3–8 mg/kg/dose\nEV contínuo: 0,15–2,5 mg/kg/hora',
                'Alucinógeno\nNistagmo\nHipersalivação',
                'Sedação/amnésia\nMaior estabilidade hemodinâmica\nBroncodilatador\nAção anticonvulsivante em infusão contínua',
              ],
              [
                'Fentanil',
                'EV contínuo: 1 a 2 mcg/kg/hora',
                '1 a 2 mcg/kg/hora ou 25 a 200 mcg/hora',
                'Rigidez torácica',
                'Uso menos habitual no Pronto Socorro; vigiar rigidez torácica',
              ],
            ],
            note: 'Nota: no texto e fluxograma do protocolo, a cetamina contínua em sedação difícil é indicada na faixa de 0,5–1 mg/kg/hora, enquanto a Tabela 3 referencia 1–3 mg/kg/hora (< 50 kg) e 0,15–2,5 mg/kg/hora (> 50 kg).',
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Antídoto para Benzodiazepínicos (Depressão Respiratória)',
            text: '**Flumazenil**: 0,01 mg/kg IV a cada 15 segundos, repetindo 0,01 mg/kg a cada minuto até o paciente acordar.\n**Dose máxima**: 1 mg IV ou 0,05 mg/kg (total) ou 0,2 mg/dose.',
          },
        ],
      },
    ],
    references: [
      'Coté CJ, Wilson S. Guidelines for Monitoring and Management of Pediatric Patients Before, During, and After Sedation for Diagnostic and Therapeutic Procedures. Pediatrics. 2019; 143(6):e20191000.',
      'Schvartsman C, Farhat SCL, Reis AG, Couto TB. Pediatria – Instituto da Criança Hospital das Clínicas: Pronto Socorro. 4ª ed. São Paulo: Manole, 2023. Cap. 78.',
      'Kanwal N, et al. The clinical respiratory score predicts paediatric critical care disposition in children with respiratory distress presenting to the emergency department. BMC Pediatrics. 2018; 18:335. doi: 10.1186/s12887-018-1317-2.',
    ],
  },

  'sdra-pediatrica': {
    id: 'sdra-pediatrica',
    title: 'Síndrome do Desconforto Respiratório Agudo (SDRA) em Pediatria',
    subtitle: 'Critérios PALICC-2, estratificação de gravidade, ventilação protetora e terapias adjuvantes',
    icon: '🫁',
    especialidade: 'Respiratório',
    color: 'indigo',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Out/2024',
    shortcut: {
      label: 'PEWS — Alerta Precoce',
      desc: 'Pontuação de deterioração clínica pediátrica',
      path: '/pews',
    },
    intro: 'A **Síndrome do Desconforto Respiratório Agudo (SDRA)** é uma doença heterogênea, desencadeada por diversas etiologias pulmonares e extrapulmonares. Trata-se de uma lesão da membrana alvéolo-capilar que provoca dano alveolar difuso, com quadro clínico de taquipneia, hipoxemia e insuficiência respiratória.',
    sections: [
      {
        title: '1. Etiologia',
        color: 'indigo',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'text',
            content: 'Principais etiologias desencadeantes de SDRA na faixa etária pediátrica:',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Causas Pulmonares',
                tone: 'blue',
                items: [
                  'Pneumonia',
                  'Broncoaspiração',
                  'Lesão inalatória por agente químico ou fumaça',
                  'Afogamento',
                  'Contusão pulmonar',
                ],
              },
              {
                title: 'Causas Extrapulmonares / Sistêmicas',
                tone: 'indigo',
                items: [
                  'Sepse',
                  'Transfusão de hemoderivados',
                  'Êmbolo de ar ou gorduroso',
                  'Intoxicações e pancreatite',
                  'Injúria grave (queimadura extensa, trauma, cirurgias de grande porte, cirurgias cardíacas com bypass)',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '2. Manifestações Clínicas, Diagnóstico e Gravidade (PALICC-2)',
        color: 'blue',
        icon: 'clipboard',
        blocks: [
          {
            type: 'text',
            content: 'Deve-se suspeitar de SDRA em pacientes com hipoxemia e alterações radiográficas iniciadas dentro de **7 dias** após um insulto conhecido, sendo que o novo infiltrado radiográfico pode ser unilateral ou bilateral. A insuficiência respiratória não pode ser relacionada à falência cardíaca ou sobrecarga hídrica.',
          },
          {
            type: 'table',
            color: 'blue',
            caption: 'Critérios Diagnósticos Gerais',
            headers: ['Critério', 'Definição'],
            alignments: ['left', 'left'],
            rows: [
              ['Idade', 'Excluir pacientes com doença pulmonar perinatal'],
              ['Tempo', 'Até 7 dias após insulto conhecido'],
              ['Origem do edema', 'Insuficiência respiratória não totalmente explicada por insuficiência cardíaca ou sobrecarga hídrica'],
              ['Raio X', 'Imagem de novo infiltrado pulmonar (uni ou bilateral) consistente com doença parenquimatosa aguda, não explicada por derrame pleural ou atelectasia'],
            ],
          },
          {
            type: 'table',
            color: 'indigo',
            caption: 'Oxigenação — Definições e Estratificação de Gravidade (após 4 h do diagnóstico inicial)',
            headers: ['Modalidade', 'Definição de SDRA', 'SDRA Leve / Moderada', 'SDRA Grave'],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              [
                'Ventilação Mecânica Invasiva (VMI)',
                'IO ≥ 4 ou ISO ≥ 5',
                'IO < 16 ou ISO < 12',
                'IO ≥ 16 ou ISO ≥ 12',
              ],
              [
                'Ventilação Não Invasiva (VNI)*',
                'PaO₂/FiO₂ ≤ 300 ou SpO₂/FiO₂ ≤ 250',
                'PaO₂/FiO₂ > 100 ou SpO₂/FiO₂ > 150',
                'PaO₂/FiO₂ ≤ 100 ou SpO₂/FiO₂ ≤ 150',
              ],
            ],
            note: '*A VNI deve ser utilizada em interface fullface ou oronasal com ao menos 5 cmH₂O de pressão expiratória final. A estratificação de gravidade deve ser reavaliada após 4 horas do diagnóstico inicial.',
          },
          {
            type: 'callout',
            tone: 'cyan',
            title: 'Cálculo do Índice de Oxigenação (IO) e Índice de Saturação (ISO)',
            items: [
              '**IO** = (FiO₂ × MAP × 100) / PaO₂',
              '**ISO** = (FiO₂ × MAP × 100) / SpO₂',
              'Onde **MAP** é a pressão média nas vias aéreas.',
            ],
          },
        ],
      },
      {
        title: '3. Princípios do Tratamento e Alvos Protetores',
        color: 'teal',
        icon: 'wind',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Ventilação Não Invasiva (VNI)',
                tone: 'teal',
                text: 'Pode ser considerada em fases iniciais da doença para melhorar a troca gasosa e reduzir o trabalho respiratório. Deve-se atentar rigorosamente para **não postergar uma intubação** quando necessária.',
              },
              {
                title: 'Ventilação Mecânica Invasiva Protetora',
                tone: 'blue',
                text: 'O acometimento pulmonar na SDRA é heterogêneo (áreas preservadas ao lado de consolidação, atelectasia e edema intersticial), favorecendo **volutrauma** e **atelectrauma**. A ventilação protetora busca minimizar a lesão pulmonar usando **hipoxemia permissiva** e **hipercapnia permissiva** em pacientes sem contraindicações.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Alvos na Ventilação Protetora',
            items: [
              '**Hipercapnia permissiva**: tolerar valores elevados de pCO₂, contanto que **pH > 7,2**.',
              '**Hipoxemia permissiva**: tolerar saturação de oxigênio entre **88–92%** na SDRA grave.',
            ],
          },
        ],
      },
      {
        title: '4. Recomendações de Ventilação Mecânica',
        color: 'blue',
        icon: 'activity',
        blocks: [
          {
            type: 'table',
            color: 'blue',
            caption: 'Parâmetros Ventilatórios Recomendados na SDRA Pediátrica',
            headers: ['Parâmetro', 'Recomendação Clínica'],
            alignments: ['left', 'left'],
            rows: [
              [
                'Modos ventilatórios',
                'Não há consenso sobre o modo de escolha. Sugere-se **Pressão Controlada (PCV)** ou **Pressão Regulada Volume Controlado (PRVC)**.',
              ],
              [
                'PEEP (Pressão Expiratória Final Positiva)',
                'Titular individualmente. O valor de PEEP não deve ser inferior ao sugerido na tabela **PEEP menor / FiO₂ alta** do protocolo da ARDS Network.',
              ],
              [
                'Pressão inspiratória (Pinsp) / Pressão de platô',
                'Limitar a **pressão de platô a ≤ 28 cmH₂O**. Em casos com diminuição da complacência da caixa torácica, pode-se tolerar pressão de platô até **32 cmH₂O**.',
              ],
              [
                'Volume corrente',
                'Próximo ao volume fisiológico: **6–8 mL/kg** de peso ideal para a idade. Em casos de SDRA mais graves, o uso de **4 mL/kg ou menos** pode ser ponderado com cautela.',
              ],
              [
                'Tempo inspiratório (Tinsp) e FR',
                'Devem ser individualizados a cada paciente, dependendo da idade.',
              ],
              [
                'Fração inspirada de O₂ (FiO₂)',
                'Titular conforme SatO₂ e PaO₂, com o objetivo de manter a **menor FiO₂ necessária**, segundo o conceito de hipoxemia permissiva.',
              ],
              [
                'Driving Pressure (DP)',
                'Manter **< 15 cmH₂O** em crianças com PARDS. Aferir em condições estáticas, utilizando pausa inspiratória para mensurar a Pplatô e pausa expiratória para mensurar o PEEP.',
              ],
            ],
          },
        ],
      },
      {
        title: '5. Outras Estratégias Ventilatórias (Resgate)',
        color: 'orange',
        icon: 'zap',
        blocks: [
          {
            type: 'cards',
            cols: 1,
            items: [
              {
                title: 'Posição Prona',
                tone: 'amber',
                text: 'Sugerida em pacientes hipoxêmicos que não responderam a outras intervenções. Não existe recomendação consensual de duração, mas sugere-se permanecer em prona por **16–18 horas**.',
              },
              {
                title: 'Recrutamento Alveolar',
                tone: 'orange',
                text: 'Estratégia de resgate para melhorar a oxigenação (não há estudos que evidenciem melhora de desfecho). Se realizada, visar a incrementação da PEEP sem alterar o delta pressórico entre Pinsp e PEEP, sob vigilância hemodinâmica rigorosa e preferencialmente nas **primeiras 72 horas**.',
              },
              {
                title: 'Ventilação Oscilatória de Alta Frequência (VAFO) e ECMO',
                tone: 'red',
                text: 'Podem ser utilizadas em pacientes com **hipoxemia refratária** ou impossibilidade de manter **pH > 7,2** com os parâmetros protetores da ventilação convencional, nos serviços onde houver disponibilidade.',
              },
            ],
          },
        ],
      },
      {
        title: '6. Terapias e Suporte Adjuvante',
        color: 'purple',
        icon: 'droplets',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              {
                label: 'Sedação e Bloqueio Neuromuscular (BNM)',
                text: 'Deve ser guiada por escalas de avaliação de sedoanalgesia, buscando a menor dose possível capaz de otimizar troca gasosa, consumo de O₂ e trabalho cardiorrespiratório. O BNM pode ser benéfico caso a sedação não garanta ventilação eficaz e segura; reavaliar diariamente a possibilidade de suspensão e monitorizar com **BIS** quando disponível.',
              },
              {
                label: 'Transfusão de Concentrado de Hemácias',
                text: 'Em pacientes hemodinamicamente estáveis, é recomendada de forma **obrigatória se hemoglobina < 5,0 g/dL** e deve ser **considerada se hemoglobina entre 5,0 e 7,0 g/dL**.',
              },
              {
                label: 'Manejo de Fluidos',
                text: 'A sobrecarga hídrica desencadeia edema intersticial, sobretudo em topografia pulmonar, prejudicando oxigenação e perfusão. Portanto, **estratégias restritivas** devem ser adotadas.',
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Emeriaud G, López-Fernández Y, et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023. doi: 10.1097/PCC.0000000000003147.',
      'Jouvet P, Thomas NJ, Wilson DF, Erickson S, Khemani R, et al. Pediatric Acute Respiratory Distress Syndrome: Consensus Recommendations From the Pediatric Acute Lung Injury Consensus Conference. Pediatr Crit Care Med. 2015 Jun; 16(5):428-39. doi: 10.1097/PCC.0000000000000350.',
      'Khemani RG, Smith L, Lopez-Fernandez YM, et al. Paediatric acute respiratory distress syndrome incidence and epidemiology (PARDIE): an international observational study. Lancet Respir Med. 2019 Feb; 7(2):115-128.',
      'Matthay MA, Zemans RL, Zimmerman GA, et al. Acute respiratory distress syndrome. Nat Rev Dis Primers. 2019; 5:18. doi: 10.1038/s41572-019-0069-0.',
    ],
  },

  'doenca-de-kawasaki': {
    id: 'doenca-de-kawasaki',
    title: 'Doença de Kawasaki',
    subtitle: 'Critérios clássicos e incompletos, investigação ecocardiográfica, IGIV, AAS e estratificação de alto risco',
    icon: '🍓',
    especialidade: 'Cardiologia',
    color: 'rose',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Jan/2024',
    shortcut: {
      label: 'Guia de Medicamentos',
      desc: 'AAS, imunoglobulina e corticoides',
      path: '/guia',
    },
    intro: 'Vasculite sistêmica aguda autolimitada, de etiologia desconhecida, que acomete principalmente lactentes e pré-escolares — **75% a 85% dos casos ocorrem em menores de 5 anos**.',
    sections: [
      {
        title: '1. Critérios Diagnósticos (Forma Clássica)',
        color: 'rose',
        icon: 'clipboard',
        blocks: [
          {
            type: 'text',
            content: 'Presença de **febre sem outra explicação plausível** com duração mínima de **5 dias**, acompanhada de pelo menos **4 dos 5 critérios clínicos** abaixo:',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              {
                label: 'Hiperemia conjuntival',
                text: 'Bilateral, bulbar e não purulenta.',
              },
              {
                label: 'Alterações na mucosa oral',
                text: 'Lábios com hiperemia e/ou fissuras, eritema difuso em orofaringe ou língua em framboesa.',
              },
              {
                label: 'Alterações de extremidades',
                text: 'Eritema em palmas ou plantas, edema de mãos ou pés (na fase aguda) e descamação periungueal (na fase convalescente).',
              },
              {
                label: 'Rash polimorfo',
                text: 'Maculopapular ou com eritroderma difuso.',
              },
              {
                label: 'Linfadenopatia cervical',
                text: 'Pelo menos 1 linfonodo com diâmetro **> 1,5 cm**, geralmente unilateral.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Ressalvas Importantes para o Diagnóstico Clínico',
            items: [
              {
                label: 'Infecção concomitante',
                text: 'Uma proporção significante de crianças apresenta infecção associada, sendo importante o julgamento clínico ao atribuir a febre à infecção ou à Doença de Kawasaki.',
              },
              {
                label: 'Contagem dos dias de febre',
                text: 'O primeiro dia de febre conta como dia 1 de doença; assim, no 5º dia já se pode fechar o diagnóstico. Se **≥ 4 dos 5 critérios** estiverem presentes, o diagnóstico pode ser feito já no **4º dia de doença febril**.',
              },
              {
                label: 'Forma incompleta',
                text: 'Crianças com suspeita que não preenchem 4 critérios podem ter Kawasaki incompleto (com relevância prognóstica distinta). Pelo menos um dos critérios pode ter surgido durante o curso da doença e desaparecido no momento da apresentação.',
              },
            ],
          },
        ],
      },
      {
        title: '2. Exames Complementares e Diagnóstico Diferencial',
        color: 'blue',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'text',
            content: 'Nenhum dado laboratorial faz parte dos critérios diagnósticos clássicos, mas os exames auxiliam na suspeita clínica e são fundamentais no diagnóstico de Kawasaki incompleto.',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Exames Laboratoriais',
                tone: 'blue',
                items: [
                  'Hemograma completo',
                  'Provas hepáticas: AST (TGO), ALT (TGP) e albumina',
                  'Proteína C reativa (PCR) e velocidade de hemossedimentação (VHS)',
                  'Urina tipo I',
                  'Conforme diagnósticos diferenciais: testes virais (painel de patógenos respiratórios, testagem para COVID-19), hemocultura e sorologias',
                ],
              },
              {
                title: 'Exame de Imagem — Ecocardiograma',
                tone: 'rose',
                text: 'Deve ser realizado em **todos os pacientes** para controle do tratamento, seguimento e investigação de doença incompleta (conforme algoritmo). Se forem detectadas **anormalidades da artéria coronária**, o diagnóstico é considerado **confirmado**.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Diagnósticos diferenciais',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'Sarampo',
              'Outras infecções virais (ex.: adenovírus e enterovírus)',
              'Doenças mediadas por toxina estafilocócica e estreptocócica (ex.: escarlatina e choque tóxico)',
              'Reações de hipersensibilidade a medicamentos (ex.: síndrome de Stevens-Johnson)',
              'Artrite idiopática juvenil na forma sistêmica',
              'MIS-C / SIM-P',
              'A depender da epidemiologia: Febre Maculosa (ou outras riquetsioses) e Leptospirose',
            ],
          },
        ],
      },
      {
        title: '3. Algoritmo — Avaliação de Doença de Kawasaki Incompleta',
        color: 'amber',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Fluxograma diagnóstico de Kawasaki incompleto',
            steps: [
              {
                step: '1',
                label: 'Critério de Entrada',
                tone: 'amber',
                items: [
                  '**Criança**: febre ≥ 5 dias e 2 ou 3 critérios clínicos compatíveis.',
                  '**Lactente**: febre ≥ 7 dias sem outra explicação.',
                ],
              },
              {
                step: '2A',
                label: 'PCR < 3 mg/dL (30 mg/L) E VHS < 40 mm/h',
                tone: 'slate',
                items: [
                  'Realizar reavaliação clínica e laboratorial seriadas se a febre persistir.',
                  'Solicitar ecocardiograma se descamação típica surgir.',
                ],
              },
              {
                step: '2B',
                label: 'PCR ≥ 3 mg/dL (30 mg/L) E/OU VHS ≥ 40 mm/h',
                tone: 'orange',
                text: 'Investigar **ecocardiograma alterado** OU presença de **3 ou mais dos 6 achados laboratoriais**:',
                items: [
                  '1) Anemia para a idade',
                  '2) Plaquetas ≥ 450.000/mm³ depois do 7º dia',
                  '3) Albumina ≤ 3 g/dL',
                  '4) Aumento de ALT/TGP',
                  '5) Leucócitos ≥ 15.000/mm³',
                  '6) Urina com leucocitúria',
                ],
              },
              {
                step: '3',
                label: 'Conduta Final',
                tone: 'rose',
                items: [
                  {
                    label: 'SIM (ecocardiograma alterado ou ≥ 3 achados laboratoriais)',
                    text: '**TRATAR** com IGIV + AAS.',
                  },
                  {
                    label: 'NÃO',
                    text: '**REAVALIAÇÃO SERIADA**.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        title: '4. Alocação e Tratamento Inicial',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'callout',
            tone: 'blue',
            title: 'Alocação Hospitalar',
            text: 'Internação inicialmente em **leito de cuidados intensivos ou semi-intensivos**.',
          },
          {
            type: 'text',
            content: 'Todas as crianças diagnosticadas com a forma clássica ou incompleta devem ser tratadas com **imunoglobulina intravenosa (IGIV)** e **aspirina (AAS)** no momento do diagnóstico, a menos que contraindicado.',
          },
          {
            type: 'table',
            color: 'green',
            caption: 'Esquema Terapêutico de Primeira Linha',
            headers: ['Medicamento', 'Dose e Via', 'Cuidados e Ajuste'],
            alignments: ['left', 'left', 'left'],
            rows: [
              [
                'Imunoglobulina Intravenosa (IGIV)',
                '2 g/kg em dose única IV, administrada em 8 a 12 horas',
                'Hidratar bem o paciente antes da administração. Ajustar taxa de infusão conforme tolerabilidade. Paracetamol e/ou anti-histamínico H1 podem ser usados antes ou durante a infusão para prevenir ou atenuar reações.',
              ],
              [
                'Ácido Acetilsalicílico (AAS)',
                'Dose inicial: 30 a 50 mg/kg/dia VO dividido em 4 doses (máximo de 4 g/dia)',
                'Manter até 48 horas após a resolução da febre; então reduzir para **3–5 mg/kg/dia**.',
              ],
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Situações Especiais — Diagnóstico Tardio e Influenza',
            items: [
              {
                label: 'Diagnóstico após o 10º dia de doença',
                text: 'A IGIV só deve ser administrada se houver **febre persistente sem outra explicação** ou **anormalidades da artéria coronária associadas a inflamação sistêmica** (elevação de VHS ou PCR).',
              },
              {
                label: 'Doença de Kawasaki associada à Influenza',
                text: 'Considerar **não administrar aspirina** devido ao risco de Síndrome de Reye. Um agente antiplaquetário alternativo deve ser considerado por no mínimo **2 semanas**.',
              },
            ],
          },
        ],
      },
      {
        title: '5. Corticoterapia em Alto Risco de Resistência à IGIV',
        color: 'purple',
        icon: 'shield',
        blocks: [
          {
            type: 'text',
            content: 'A corticoterapia pode ser acrescentada ao tratamento inicial em pacientes com **alto risco de resistência à IGIV**, segundo critérios que variam de acordo com a etnia do paciente:',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Pacientes Japoneses — Critérios de Kobayashi',
                badge: 'Alto risco ≥ 5 pts',
                tone: 'purple',
                items: [
                  'Sódio ≤ 133 mmol/L (2 pontos)',
                  'AST/TGO ≥ 100 UI/L (2 pontos)',
                  'PCR ≥ 10 mg/dL (1 ponto)',
                  'Neutrófilos ≥ 80% no diferencial (2 pontos)',
                  'Contagem plaquetária ≤ 300.000/mm³ (1 ponto)',
                  'Dias de doença no tratamento inicial ≤ 4 (2 pontos)',
                  'Idade ≤ 12 meses (1 ponto)',
                ],
              },
              {
                title: 'Pacientes Não Japoneses',
                badge: 'Alto risco > 3 pts',
                tone: 'indigo',
                items: [
                  'Aumento de artérias coronárias no ecocardiograma com Z-score > 2 (2 pontos)',
                  'Idade < 6 meses no início do quadro (1 ponto)',
                  'Etnia asiática',
                  'PCR > 13 mg/dL (1 ponto)',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'purple',
            title: 'Esquema de Corticoterapia Recomendado',
            items: [
              {
                label: 'Fase inicial IV (5 dias)',
                text: '**Metilprednisolona 2 mg/kg/dia** (até 60 mg/dia) IV em 2 doses diárias por 5 dias.',
              },
              {
                label: 'Transição VO (5 dias)',
                text: 'Modificar para **prednisolona VO** na mesma dose por mais 5 dias.',
              },
              {
                label: 'Desmame',
                text: 'Após 10 dias com a dose inicial, manter **1 mg/kg/dia** por 5 dias, reduzindo para **0,5 mg/kg/dia** por 5 dias ou até ficar afebril.',
              },
            ],
          },
        ],
      },
      {
        title: '6. Alta Hospitalar',
        color: 'teal',
        icon: 'logout',
        blocks: [
          {
            type: 'text',
            content: 'Pacientes com diagnóstico de Doença de Kawasaki necessitam de **internação obrigatória inicial** para investigação ecocardiográfica e tratamento. A alta só deve ser realizada após instituído o tratamento adequado tanto para a Doença de Kawasaki quanto para possíveis alterações coronarianas.',
          },
        ],
      },
    ],
    references: [
      'McCrindle BW, Rowley AH, Newburger JW, et al. Diagnosis, Treatment, and Long-Term Management of Kawasaki Disease: A Scientific Statement for Health Professionals From the American Heart Association. Circulation. 2017 Apr 25; 135(17):e927-e999. Erratum in: Circulation. 2019 Jul 30; 140(5):e181-e184.',
      'Burns JC, Glodé MP. Kawasaki syndrome. Lancet. 2004 Aug 7-13; 364(9433):533-44.',
      'Sundel R. Kawasaki disease: Initial treatment and prognosis. In: Post TW. UpToDate. Waltham, MA; 2023.',
      'Sundel R. Incomplete (atypical) Kawasaki disease. In: Post TW. UpToDate. Waltham, MA; 2023.',
      'Sundel R. Kawasaki disease: Clinical features and diagnosis. In: Post TW. UpToDate. Waltham, MA; 2023.',
      'Kobayashi T, Inoue Y, Takeuchi K, et al. Prediction of intravenous immunoglobulin unresponsiveness in patients with Kawasaki disease. Circulation. 2006; 113:2606.',
      'Son MBF, Gauvreau K, Tremoulet AH, et al. Risk model development and validation for prediction of coronary artery aneurysms in Kawasaki disease in a North American population. J Am Heart Assoc. 2019; 8:e011319.',
    ],
  },

  sincope: {
    id: 'sincope',
    title: 'Síncope no Paciente Pediátrico',
    subtitle: 'Estratificação de risco no pronto atendimento, algoritmo diagnóstico e exames complementares',
    icon: '💫',
    especialidade: 'Cardiologia',
    color: 'purple',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 2 · Nov/2023',
    shortcut: {
      label: 'Sinais Vitais Pediátricos',
      desc: 'Referências de FC e PA por idade',
      path: '/sinais-vitais',
    },
    intro: [
      'A perda repentina da consciência em crianças é um acontecimento inesperado que gera preocupação em pais, pacientes, professores e médicos. Embora a maioria dos casos seja benigna, algumas condições que oferecem risco de vida podem manifestar-se inicialmente como síncope.',
      '**Definição**: perda repentina da consciência e do tônus postural resultante de disfunção cerebral difusa devido à má perfusão encefálica, de caráter transitório e seguida de recuperação espontânea da consciência.',
    ],
    sections: [
      {
        title: '1. Epidemiologia e Classificação das Causas',
        color: 'purple',
        icon: 'info',
        blocks: [
          {
            type: 'kv',
            items: [
              {
                key: 'Prevalência (8 a 18 anos)',
                value: '15% a 25% apresentam pelo menos um episódio de síncope.',
              },
              {
                key: 'Grupo de maior prevalência',
                value: 'Adolescentes entre 15 e 19 anos (20% a 50%) e sexo feminino.',
              },
              {
                key: 'Menores de 6 anos',
                value: 'Incomum, exceto em convulsão, perda de fôlego e arritmias cardíacas primárias.',
              },
              {
                key: 'Impacto na emergência',
                value: 'Responde por cerca de 2% das consultas em emergência pediátrica e 1% das internações.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'purple',
            title: 'Classificação Fisiopatológica das Causas',
            text: 'As causas de síncope dividem-se em três grandes grupos:',
            items: [
              {
                label: 'Autonômica (Neurocardiogênica)',
                text: 'Forma mais benigna; deve ser caracterizada com segurança e diferenciada dos quadros com risco de vida.',
              },
              {
                label: 'Cardiogênica',
                text: 'Arritmias sintomáticas, canalopatias, cardiopatias estruturais ou isquemia miocárdica.',
              },
              {
                label: 'Não cardiogênica',
                text: 'Etiologias neurológicas, metabólicas ou toxicológicas.',
              },
            ],
          },
        ],
      },
      {
        title: '2. Algoritmo de Avaliação e Conduta no Pronto Atendimento',
        color: 'blue',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'text',
            content: 'A causa do evento sincopal determina o tratamento adequado. A história clínica detalhada e o exame físico definem a causa em até **77% dos casos**, devem ser complementados com **ECG** para detecção de arritmias sintomáticas e, em geral, dispensam avaliação diagnóstica extensa e invasiva.',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Suspeita Cardiogênica',
                badge: 'Internar · SEMI',
                tone: 'red',
                text: '**Sinais de alerta**: história familiar de morte súbita ou doença cardíaca, palpitação, dor torácica, síncope durante exercício físico, ausência de pródromo.',
                items: [
                  'Internar em unidade semi-intensiva (SEMI)',
                  'ECG',
                  'Holter',
                  'Ecocardiograma (ECO)',
                  'Avaliação cardiológica',
                ],
              },
              {
                title: 'Suspeita Neurológica',
                badge: 'Internar · SEMI/UTI',
                tone: 'orange',
                text: '**Sinais de alerta**: perda prolongada da consciência, convulsão, letargia ou déficit neurológico.',
                items: [
                  'Internar em unidade semi-intensiva (SEMI) ou UTI',
                  'ECG e EEG',
                  'TC de crânio e RNM',
                  'Perfil metabólico',
                  'Avaliação neurológica',
                ],
              },
              {
                title: 'Suspeita Metabólica ou Tóxica',
                badge: 'Internar',
                tone: 'amber',
                text: '**Sinais clínicos**: fome, sudorese, hiperventilação, ingestão de medicações, coma, diabetes ou doença metabólica na família.',
                items: [
                  'Internar',
                  'ECG',
                  'Glicemia e eletrólitos',
                  'Análise toxicológica',
                ],
              },
              {
                title: 'Suspeita Autonômica / Vagal',
                badge: 'Ambulatorial',
                tone: 'green',
                text: '**Sinais típicos**: postura ortostática prolongada, reflexo vagal exacerbado, desencadeantes de resposta vagal (tosse, perda de fôlego, etc.).',
                items: [
                  'ECG',
                  'Investigação ambulatorial',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '3. Exames Complementares',
        color: 'indigo',
        icon: 'heart',
        blocks: [
          {
            type: 'table',
            color: 'indigo',
            caption: 'Indicações dos Principais Exames Cardiológicos',
            headers: ['Exame', 'Indicação e Papel Diagnóstico'],
            alignments: ['left', 'left'],
            rows: [
              [
                'Eletrocardiograma (ECG)',
                'Obrigatório em **todos os pacientes** com síncope (útil, barato e de fácil realização). Permite diagnosticar síndrome de Wolff-Parkinson-White, síndrome do QT longo, bloqueio cardíaco, isquemia miocárdica e outras doenças cardíacas congênitas.',
              ],
              [
                'Holter 24 horas',
                'Indicado em pacientes com história de palpitações associadas à síncope, sintomas intermitentes, suspeita de arritmia ou cirurgia cardíaca prévia.',
              ],
              [
                'Teste de esforço',
                'Indicado sob supervisão médica em pacientes com história de **síncope aos exercícios**.',
              ],
              [
                'Ecocardiograma (ECO)',
                'Indicado quando há suspeita de **doença cardíaca estrutural** pela história clínica e exame físico.',
              ],
            ],
          },
        ],
      },
    ],
    references: [
      'Europace. 2004; 6:467-537.',
      'Pediatr Emerg Med Report. 2010; 15:13-24.',
      'J Pediatr. 2004; 145.',
      'Pediatr Emerg Care. 1989; 5:80-2.',
      'Curr Probl Pediatr. 1993; 23:358-384.',
      'Advances Pediatr. 1996; 43:469-493.',
      'Am J Med. 1991; 90:91-106.',
      'Arch Dis Child. 2003; 88:350-353.',
      'Cardiol Clin. 1997; 15:277-94.',
      'Pediatr Drugs. 2003; 5:327-34.',
      'Pediatr Cardiol. 2000; 21:522-31.',
      'Am J Emerg Med. 2008; 26:66-70.',
      'Pediatr Clin North Am. 1999; 46:205-19.',
      'Am Family Physician. 2006; 74(1):179-184.',
      'J Pediatr. 2005; 146:355-358.',
      'Am J Emerg Med. 2007; 25:688-701.',
      'Pediatrics. 2000; 105(5):1-3.',
    ],
  },

  'urticaria-angioedema': {
    id: 'urticaria-angioedema',
    title: 'Urticária Aguda e Angioedema em Crianças e Adolescentes',
    subtitle: 'Diagnóstico clínico, anti-histamínicos por faixa etária, uso criterioso de corticoides e alta segura',
    icon: '🫧',
    especialidade: 'Alergia / Dermatologia',
    color: 'rose',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 3 · Jun/2025',
    shortcut: {
      label: 'Dosagens — Cálculo Rápido',
      desc: 'Anti-histamínicos e corticoides por peso',
      path: '/dosagens',
    },
    intro: 'A **urticária aguda** é uma condição comum caracterizada pela formação de placas eritematosas e pruriginosas com duração de no máximo **6 semanas**, podendo ser acompanhada de **angioedema** (inchaço na derme profunda). Um gatilho presumido — como medicamentos, alimentos, picadas de inseto ou infecção — pode ser identificado, embora nenhuma causa específica seja encontrada em muitos casos.',
    sections: [
      {
        title: '1. Critérios Diagnósticos',
        color: 'rose',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'text',
            content: 'O diagnóstico é eminentemente **clínico**:',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Urticária',
                tone: 'rose',
                text: 'Placas eritematosas, elevadas e circunscritas, frequentemente com palidez central. As lesões são altamente pruriginosas, variam em forma ou tamanho, são **migratórias** (desaparecendo individualmente em até **24 horas**), não são dolorosas e resolvem sem deixar cicatrizes.',
              },
              {
                title: 'Angioedema',
                tone: 'amber',
                text: 'Inchaço profundo da pele com bordas mal definidas e graus variados de eritema. Comumente afeta a face, os lábios, as extremidades e/ou a região genital. Está presente em até **1/3 dos casos de urticária**.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Alertas Essenciais na Emergência',
            items: [
              '**Sempre afastar a possibilidade de anafilaxia** ao avaliar qualquer paciente com urticária ou angioedema.',
              '**Não existe indicação de investigação laboratorial** na emergência.',
            ],
          },
        ],
      },
      {
        title: '2. Tratamento Farmacológico',
        color: 'blue',
        icon: 'pill',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              {
                label: 'Anti-histamínicos de 2ª geração (escolha inicial)',
                text: 'Cetirizina, levocetirizina, fexofenadina, bilastina, desloratadina, loratadina, entre outros.',
              },
              {
                label: 'Menores de 6 meses de idade (1ª geração)',
                text: '**Hidroxizine**: 0,5 mg/kg/dose VO até de 6/6h.',
              },
              {
                label: 'Duração do tratamento',
                text: 'Manter até o desaparecimento completo das lesões (variável conforme cada paciente). Se persistirem por **> 6 semanas** (urticária crônica), recomenda-se avaliação com especialista.',
              },
              {
                label: 'Uso de corticoide (criterioso)',
                text: 'Indicado em **angioedema** (principalmente de face) — **prednisolona ou prednisona 1 mg/kg/dia por 3 a 5 dias** — ou em pacientes sem melhora clínica após **2 dias** de uso de anti-histamínicos H1. Evitar uso inadequado na urticária aguda simples.',
              },
            ],
          },
          {
            type: 'table',
            color: 'blue',
            caption: 'Anti-histamínicos de 2ª Geração Utilizados no Tratamento da Urticária',
            headers: ['Medicamento e Apresentações', 'Dose por Faixa Etária'],
            alignments: ['left', 'left'],
            rows: [
              [
                'Desloratadina (Desalex®)\nSolução 0,5 mg/mL · Comprimido 5 mg',
                '6–11 meses: 1 mg 1x/dia\n1–5 anos: 1,25 mg 1x/dia\n6–11 anos: 2,5 mg 1x/dia\nA partir de 12 anos: 5 mg 1x/dia',
              ],
              [
                'Cetirizina (Zyrtec®)\nSolução 1 mg/mL · Comprimido 10 mg',
                '6 meses–2 anos: 2,5 mg 1x/dia\n2–5 anos: 2,5 a 5 mg 1x/dia\n6–11 anos: 5 a 10 mg 1x/dia\nA partir de 12 anos: 10 mg 1x/dia',
              ],
              [
                'Levocetirizina (Zyxem®)\nSolução gotas 5 mg/mL · Comprimido 5 mg',
                '6 meses–5 anos: 1,25 mg (5 gotas) 1x/dia\n6–11 anos: 2,5 mg (10 gotas) 1x/dia\nA partir de 12 anos: 5 mg (20 gotas) 1x/dia',
              ],
              [
                'Fexofenadina (Allegra®)\nSolução 6 mg/mL · Comprimido 60, 120 e 180 mg',
                '6 meses–2 anos (< 10,5 kg): 15 mg 2x/dia\n6 meses–2 anos (> 10,5 kg): 30 mg 2x/dia\n2–11 anos: 30 mg 2x/dia\nA partir de 12 anos: 180 mg 1x/dia',
              ],
              [
                'Loratadina (Claritin®)\nSolução 1 mg/mL · Comprimido 10 mg',
                '2–5 anos: 5 mg 1x/dia\nA partir de 6 anos: 10 mg 1x/dia',
              ],
              [
                'Bilastina (Alektos®)\nSolução 2,5 mg/mL · Comprimido 20 mg',
                '4–11 anos e > 16 kg: 10 mg 1x/dia\nA partir de 12 anos: 20 mg 1x/dia',
              ],
            ],
          },
        ],
      },
      {
        title: '3. Fluxograma de Manejo da Urticária',
        color: 'amber',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Conduta escalonada',
            steps: [
              {
                step: '1',
                label: 'Diagnóstico Clínico',
                tone: 'blue',
                text: 'Erupção de início agudo caracterizada por pápulas ou placas eritemato-edematosas pruriginosas na pele (após afastar anafilaxia).',
              },
              {
                step: '2',
                label: 'Tratamento Inicial',
                tone: 'teal',
                text: 'Iniciar **anti-histamínico H1 em dose padrão** (conforme tabela acima; em < 6 meses, hidroxizine).',
              },
              {
                step: '3A',
                label: 'Lesões Muito Sintomáticas ou Resposta Insatisfatória após 2 Dias',
                tone: 'amber',
                items: [
                  '**Dobrar a dose de anti-H1**.',
                  'Avaliar associar corticoide (prednisolona ou prednisona 1 mg/kg/dia por 3–5 dias).',
                ],
              },
              {
                step: '3B',
                label: 'Angioedema Associado',
                tone: 'rose',
                items: [
                  '**Associar corticoide** (prednisolona ou prednisona 1 mg/kg/dia por 3–5 dias), principalmente em angioedema de face.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '4. Internação, Alta Hospitalar e Orientações',
        color: 'green',
        icon: 'logout',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Indicação de Internação',
                tone: 'amber',
                items: [
                  {
                    label: 'Internação hospitalar',
                    text: 'Pacientes com urticária que não melhorou ou que piorou, mesmo após tratamento otimizado.',
                  },
                  {
                    label: 'Internação em UTI',
                    text: 'Não se aplica.',
                  },
                ],
              },
              {
                title: 'Alta Hospitalar e Especialista',
                tone: 'green',
                items: [
                  {
                    label: 'Critério de alta',
                    text: 'Redução do prurido e remissão parcial das lesões urticariformes.',
                  },
                  {
                    label: 'Avaliação com especialista',
                    text: 'Urticária com duração **> 6 semanas** OU suspeita de alergia não diagnosticada a alimentos ou medicamentos.',
                  },
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'teal',
            title: 'Orientações de Alta aos Familiares',
            items: [
              'A urticária é uma condição extremamente comum e, isoladamente, não traz riscos.',
              'Muitas vezes não se encontra uma causa específica. Em crianças, cerca de **80% das urticárias** são causadas por infecções virais, não tendo relação com alergia a alimentos ou medicamentos.',
              'Evolução esperada: aproximadamente **metade** dos pacientes melhora em 1 semana, **75%** em 2 semanas e **90%** em 3 semanas.',
            ],
          },
        ],
      },
    ],
    references: [
      'Zuberbier T, Abdul Latiff AH, Abuzakouk M, et al. The international EAACI/GA²LEN/EuroGuiDerm/APAAACI guideline for the definition, classification, diagnosis, and management of urticaria. Allergy. 2022; 77:734.',
      'Alcântara CT, et al. Guia prático de urticária aguda. Arquivos de Asma, Alergia e Imunologia (São Paulo). 2022; 6(2):214-224.',
      'UpToDate. New-onset urticaria (hives). Acesso em: 14 abr. 2025.',
    ],
  },
};

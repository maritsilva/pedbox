export const PROTOCOLS_DATA = {
  analgosedacao: {
    id: 'analgosedacao',
    title: 'Analgosedação em Pediatria',
    subtitle: 'Escalas FLACC e RASS, analgesia multimodal, sedativos e fluxogramas em VM e VNI',
    icon: '💉',
    especialidade: 'Emergência / UTI',
    color: 'indigo',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Out/2024',
    shortcut: {
      label: 'Drogas na Emergência',
      desc: 'Bolus, infusão contínua e Broselow',
      path: '/drogas-emergencia',
    },
    intro: [
      'A analgosedação é um dos pilares no cuidado do paciente pediátrico crítico, visando conforto físico e psicológico (manejo da dor, ansiedade, agitação e promoção de amnésia), segurança na manutenção de dispositivos invasivos, otimização da sincronia com a ventilação mecânica (VM) e redução do metabolismo celular.',
      'O ajuste adequado é desafiador em pediatria: subdoses ocasionam dor e hiperestimulação simpática com repercussões a longo prazo, enquanto a sedação excessiva prolonga o tempo de VM e de internação, eleva o risco de infecções relacionadas aos cuidados de saúde, instabilidade hemodinâmica, tolerância, dependência, delirium e abstinência.',
    ],
    sections: [
      {
        title: '1. Avaliação da Dor e da Sedação',
        color: 'indigo',
        icon: 'clipboard',
        blocks: [
          { type: 'subheading', text: 'Escalas de Avaliação da Dor por Faixa Etária' },
          {
            type: 'kv',
            items: [
              { key: '> 8 anos', value: 'Escala Numérica (0–10)' },
              { key: '6 a 8 anos', value: 'Escala Visual FACES' },
              {
                key: '< 6 anos (sem disfunção neurológica / fora de VM)',
                value: 'Escala FLACC',
              },
              {
                key: '< 6 anos (com disfunção neurológica / em VM)',
                value: 'Escala FLACC (aplicar a cada 4h e a cada avaliação médica)',
              },
            ],
          },
          { type: 'subheading', text: 'Avaliação da Sedação' },
          {
            type: 'list',
            ordered: false,
            items: [
              { label: 'Escala', text: 'Richmond Agitation-Sedation Scale (RASS).' },
              { label: 'Alvo habitual', text: '**RASS -2 a 0** (paciente calmo e responsivo).' },
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Indicações de Sedação Profunda',
            items: [
              'Pressão intracraniana (PIC) aumentada',
              'Insuficiência respiratória grave',
              'Necessidade de bloqueador neuromuscular',
              'Hipotermia terapêutica',
              'Estado de mal convulsivo',
              'Hipertensão pulmonar em ventilação mecânica com SatO2 lábil',
            ],
          },
        ],
      },
      {
        title: '2. Tratamento da Dor e Analgesia Multimodal',
        color: 'blue',
        icon: 'shield',
        blocks: [
          { type: 'subheading', text: 'Medidas Não Farmacológicas' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Minimizar o ruído na unidade.',
              'Adequar a luminosidade para promover o ciclo sono-vigília.',
              'Garantir momentos de descanso (sono) e agrupar procedimentos e manipulações.',
              'Manter posições confortáveis.',
              'Estimular a presença de acompanhantes.',
              'Remoção precoce de dispositivos.',
              'Dieta enteral precoce e sucção não nutritiva.',
              'Terapias de distração (games, massagem, óculos de realidade virtual).',
            ],
          },
          { type: 'subheading', text: 'Escalonamento Farmacológico conforme Intensidade da Dor' },
          {
            type: 'table',
            color: 'blue',
            caption: 'Conduta analgésica conforme pontuação nas escalas FLACC e Numérica/FACES',
            headers: ['Classificação', 'Escala FLACC', 'Numérica / FACES', 'Conduta Analgésica'],
            alignments: ['left', 'center', 'center', 'left'],
            rows: [
              [
                'Dor Leve',
                '1–3',
                '1–3',
                'Medidas não farmacológicas + analgésicos não opioides (ex.: paracetamol, dipirona ou AINEs)',
              ],
              [
                'Dor Moderada',
                '4–6',
                '4–6',
                'Analgésicos não opioides (AINE como alternativa) + morfina em dose baixa (0,05 mg/kg/dose) — opções: tramadol / cetorolaco',
              ],
              [
                'Dor Intensa',
                '7–10',
                '7–10',
                'Analgésicos não opioides (AINE como alternativa) + opioides fortes (ex.: cetorolaco / morfina, fentanil ou metadona)',
              ],
            ],
          },
        ],
      },
      {
        title: '3. Principais Medicações Sedativas',
        color: 'purple',
        icon: 'pill',
        blocks: [
          {
            type: 'table',
            color: 'purple',
            caption: 'Posologia, efeitos adversos e particularidades dos sedativos em pediatria',
            headers: [
              'Medicamento',
              'Via e Dose (< 50 kg)',
              'Dose (> 50 kg)',
              'Efeitos Colaterais',
              'Comentários',
            ],
            alignments: ['left', 'left', 'left', 'left', 'left'],
            rows: [
              [
                'Midazolam',
                'IV bolus: 0,1–0,2 mg/kg/dose (4/4h a 2/2h); IV contínuo: 0,1–0,4 mg/kg/h',
                'IV bolus: 2–5 mg/dose (4/4h a 2/2h); IV contínuo: 0,02–0,6 mg/kg/h',
                'Depressão respiratória; instabilidade hemodinâmica',
                'Sedação; ação anticonvulsivante',
              ],
              [
                'Cetamina',
                'IV: 1–2 mg/kg/dose (4/4h); IM: 3–7 mg/kg/dose; IV contínuo: 1–3 mg/kg/h',
                'IV: 1–4 mg/kg; IM: 3–8 mg/kg; IV contínuo: 0,3–2,5 mg/kg/h',
                'Alucinógeno; nistagmo; hipersalivação',
                'Sedação/amnésia; maior estabilidade hemodinâmica; broncodilatador; ação anticonvulsivante em infusão contínua',
              ],
              [
                'Dexmedetomidina',
                'IV contínuo: 0,2–1,0 mcg/kg/h',
                'IV bolus: 1–2 mcg/kg; IV contínuo: 0,2–1,0 mcg/kg/h',
                'Bradicardia e hipotensão em altas doses',
                'Pouca depressão respiratória',
              ],
              [
                'Propofol',
                'IV bolus: 1–2 mg/kg/dose; IV contínuo: 0,3–4 mg/kg/h (até 48h)',
                'IV bolus: 0,3–3 mg/kg; IV contínuo: 0,3–4 mg/kg/h',
                'Depressão respiratória; instabilidade hemodinâmica (cardiodepressor)',
                'Sedação',
              ],
            ],
          },
        ],
      },
      {
        title: '4. Fluxogramas de Analgosedação em VM e VNI',
        color: 'teal',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Paciente em VM SEM Necessidade de Sedação Profunda',
            steps: [
              {
                step: '1',
                label: 'Conduta Inicial e Monitorização',
                tone: 'blue',
                items: [
                  '1º) Medidas não farmacológicas.',
                  '2º) Fentanil ou Morfina de 4/4h.',
                  '3º) Aplicação de escalas de RASS e FLACC de 4/4h e a cada avaliação médica.',
                ],
              },
              {
                step: '2',
                label: 'RASS e FLACC Adequados',
                tone: 'green',
                text: 'Manter medicação atual e reavaliação periódica das escalas.',
              },
              {
                step: '3',
                label: 'Alteração do FLACC',
                tone: 'amber',
                items: [
                  '**FLACC 1–3**: associar analgésico não opioide ou AINE.',
                  '**FLACC 4–6**: iniciar fentanil ou morfina contínuos.',
                  '**FLACC > 7**: aumentar dose do opioide contínuo e considerar associar outra droga analgésica (não associar outro opioide).',
                ],
              },
              {
                step: '4',
                label: 'Alteração do RASS',
                tone: 'orange',
                items: [
                  'Inicialmente associar **dexmedetomidina contínua** e titular a dose conforme necessário.',
                  'Após reavaliação, se RASS permanecer inadequado, iniciar **Midazolam contínuo**.',
                ],
              },
              {
                step: '5',
                label: 'Analgosedação Difícil',
                tone: 'red',
                text: 'Iniciar adjuvantes. Para uso contínuo, considerar **Cetamina** como primeira escolha, seguida de **Propofol**, **Tiopental** e **sedação inalatória**.',
              },
            ],
          },
          {
            type: 'steps',
            title: 'Paciente em VM COM Necessidade de Sedação Profunda',
            steps: [
              {
                step: '1',
                label: 'Conduta Inicial e Monitorização',
                tone: 'indigo',
                items: [
                  '1º) Medidas não farmacológicas.',
                  '2º) **Fentanil ou Morfina contínuos + Dexmedetomidina**.',
                  '3º) Aplicação de escalas de RASS e FLACC de 4/4h e a cada avaliação médica.',
                ],
              },
              {
                step: '2',
                label: 'RASS e FLACC Adequados',
                tone: 'green',
                text: 'Manter medicação atual e reavaliação periódica das escalas.',
              },
              {
                step: '3',
                label: 'Alteração do FLACC',
                tone: 'amber',
                text: 'Aumentar dose do opioide contínuo e considerar o uso de outra droga analgésica em associação (não utilizar outro opioide).',
              },
              {
                step: '4',
                label: 'Alteração do RASS',
                tone: 'orange',
                items: [
                  'Associar **Midazolam contínuo**.',
                  'Após reavaliação, se RASS permanecer inadequado, iniciar **Cetamina** e considerar **Propofol** ou **Tiopental**.',
                ],
              },
              {
                step: '5',
                label: 'Analgosedação Difícil',
                tone: 'red',
                text: 'Iniciar adjuvantes e considerar **sedação inalatória**.',
              },
            ],
          },
          {
            type: 'steps',
            title: 'Paciente em Ventilação Mecânica Não Invasiva (VNI)',
            steps: [
              {
                step: '1',
                label: 'Medidas Iniciais',
                tone: 'teal',
                text: 'Iniciar medidas não farmacológicas. Avaliar presença de agitação com dificuldade para ventilação, risco de lesão ou perda de dispositivos.',
              },
              {
                step: '2',
                label: 'Sedação na Agitação em VNI',
                tone: 'blue',
                items: [
                  '**Dexmedetomidina contínua**, OU',
                  '**Lorazepam** 0,05 a 0,1 mg/kg/dose 6/6h, OU',
                  '**Clonidina** 0,1 mcg/kg/dose 6/6h.',
                  'Iniciar avaliação de **RASS e FLACC de 8/8h**.',
                ],
              },
              {
                step: '3',
                label: 'Se RASS Alterado',
                tone: 'amber',
                text: 'Após reavaliar medidas não farmacológicas, considerar aumento do Lorazepam (até 0,2 mg/kg/dose) ou da dexmedetomidina.',
              },
              {
                step: '4',
                label: 'Se FLACC Alterado',
                tone: 'orange',
                items: [
                  '**FLACC 1–3**: associar analgésico não opioide ou AINE.',
                  '**FLACC 4–6**: considerar morfina intermitente (0,05–0,1 mg/kg/dose).',
                  '**FLACC > 7**: considerar aumento da dose da morfina observando sinais de intoxicação.',
                ],
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Devlin JW, et al. Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU. Crit Care Med. 2018;46(9):e825–e873.',
      'Johansson M, Kokinsky E. The COMFORT behavioural scale and the modified FLACC scale in paediatric intensive care. Nurs Crit Care. 2009;14(3):122–130.',
      'Keogh SJ, Long DA, Horn DV. Practice guidelines for sedation and analgesia management of critically ill children: a pilot study evaluating guideline impact and feasibility in the PICU. BMJ Open. 2015;5(3):e006428.',
      'Motta E, Luglio M, Delgado AF, Carvalho WB. Importance of the use of protocols for the management of analgesia and sedation in pediatric intensive care unit. Rev Assoc Med Bras. 2016;62(6):602–609.',
      'Shehabi Y, Howe BD, Bellomo R, et al. Early Sedation with Dexmedetomidine in Critically Ill Patients (SPICE III). N Engl J Med. 2019;380(26):2506–2517.',
      'Walker T, Kudchadkar SR. Pain and Sedation Management: 2018 Update for the Rogers Textbook of Pediatric Intensive Care. Pediatr Crit Care Med. 2019;20(1):54–61.',
      'Smith HAB, et al. 2022 Society of Critical Care Medicine Clinical Practice Guidelines on Prevention and Management of Pain, Agitation, Neuromuscular Blockade, and Delirium in Critically Ill Pediatric Patients. Pediatr Crit Care Med. 2022;23(2):e74–e110.',
    ],
  },

  'choque-pediatrico': {
    id: 'choque-pediatrico',
    title: 'Choque Pediátrico',
    subtitle: 'Classificação, ressuscitação inicial, protocolo RUSH, drogas vasoativas e FC por idade',
    icon: '🚨',
    especialidade: 'Emergência / UTI',
    color: 'red',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 2 · Ago/2024',
    shortcut: {
      label: 'Drogas na Emergência',
      desc: 'Drogas vasoativas e ressuscitação',
      path: '/drogas-emergencia',
    },
    intro:
      'Choque é a situação clínica resultante do desequilíbrio entre a oferta de oxigênio e nutrientes e a demanda metabólica dos tecidos. A American Heart Association (AHA) define choque como um estado fisiológico caracterizado por perfusão tecidual inadequada para atender às necessidades metabólicas e de oxigenação.',
    sections: [
      {
        title: '1. Reconhecimento Clínico e Mecanismos Compensatórios',
        color: 'red',
        icon: 'alert',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Sinais de Má Perfusão Tecidual',
                tone: 'red',
                items: [
                  'Alteração do nível de consciência',
                  'Alteração da perfusão periférica e dos pulsos',
                  'Oligoanúria (< 1 mL/kg/h)',
                  'Taquicardia',
                  'Hipotensão (PA sistólica < 70 + [2 × idade em anos])',
                ],
              },
              {
                title: 'Mecanismos Compensatórios',
                tone: 'amber',
                items: [
                  'Taquicardia',
                  'Aumento da resistência vascular periférica',
                  'Aumento na força de contração cardíaca',
                  'Aumento do tônus do músculo liso venoso',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Hipotensão é Sinal Tardio em Pediatria',
            text: 'A hipotensão arterial (PA < percentil 5) indica falência dos mecanismos compensatórios e sinaliza risco de **parada cardiorrespiratória iminente**.',
          },
          {
            type: 'table',
            color: 'red',
            caption: 'Referência de Frequência Cardíaca (FC) para a Idade',
            headers: ['Idade', 'FC Acordado (bpm)', 'Média (bpm)', 'FC Dormindo (bpm)'],
            alignments: ['left', 'center', 'center', 'center'],
            rows: [
              ['Recém-nascido a 3 meses', '85 a 205', '140', '80 a 160'],
              ['3 meses a 2 anos', '100 a 190', '130', '75 a 160'],
              ['2 anos a 10 anos', '60 a 140', '80', '60 a 90'],
              ['> 10 anos', '60 a 100', '75', '50 a 90'],
            ],
          },
        ],
      },
      {
        title: '2. Estabilização Inicial e Manejo por Tipo de Choque',
        color: 'orange',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Conduta Imediata em Sala de Emergência',
            steps: [
              {
                step: '1',
                label: 'Alocação, Oxigenação e Monitorização',
                tone: 'red',
                text: 'Alocar em sala de emergência, fornecer O2 (máscara não reinalante; considerar suporte invasivo conforme apresentação clínica), instalar monitorização cardíaca, oximetria de pulso e PA.',
              },
              {
                step: '2',
                label: 'Acesso Vascular e Coleta de Exames',
                tone: 'orange',
                text: 'Estabelecer preferencialmente **2 acessos venosos calibrosos** (ou acesso intraósseo na ausência destes). Coletar glicemia capilar, hemograma, gasometria, eletrólitos, função renal, enzimas hepáticas e culturas direcionadas ao foco (se suspeita de sepse); realizar USG à beira-leito se disponível.',
              },
              {
                step: '3',
                label: 'Otimização da Relação Oferta / Demanda de O2',
                tone: 'amber',
                items: [
                  '**Aumentar oferta de O2**: oxigenoterapia e hemotransfusão se hemoglobina baixa ou suspeita de sangramento.',
                  '**Reduzir demanda de O2**: medicar febre, tratar dor e minimizar esforço respiratório.',
                  '**Volume e drogas vasoativas**: bolus de cristaloides e início precoce de drogas vasoativas mais diluídas em acesso periférico, providenciando acesso venoso central assim que possível.',
                  '**Correções metabólicas**: hipoglicemia (**Glicose 25% 2 a 4 mL/kg**) e hipocalcemia (**Cloreto de cálcio 0,2 mL/kg**).',
                ],
              },
            ],
          },
          { type: 'subheading', text: 'Classificação do Choque e Conduta Específica' },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Choque Hipovolêmico',
                badge: '20 mL/kg em 5–20 min',
                tone: 'blue',
                items: [
                  'Bolus de cristaloide **20 mL/kg em 5 a 20 min** (reavaliar após cada expansão).',
                  'Repetir bolus até restauração da volemia.',
                  'Considerar **hemotransfusão precoce** e controle de sangramento se evidência de hemorragia.',
                ],
              },
              {
                title: 'Choque Distributivo',
                badge: '20 mL/kg em 5–20 min',
                tone: 'rose',
                items: [
                  'Bolus de cristaloide **20 mL/kg em 5 a 20 min** e tratamento da causa base.',
                  '**Anafilático**: Adrenalina **0,01 mg/kg IM**; 2ª linha: corticoide e anti-histamínico (consultar protocolo específico).',
                  '**Séptico**: ATB de amplo espectro na 1ª hora (ex.: **Ceftriaxona 100 mg/kg**).',
                  'Iniciar droga vasoativa se sem resposta após **40–60 mL/kg**: epinefrina em choque quente ou com hipotensão, associada a dobutamina se PA normal.',
                ],
              },
              {
                title: 'Choque Obstrutivo',
                badge: '20 mL/kg em 5–20 min',
                tone: 'amber',
                items: [
                  'Bolus de cristaloide **20 mL/kg em 5 a 20 min** (reavaliar após cada expansão).',
                  'Tratar causa base imediatamente: **toracocentese** ou **pericardiocentese**.',
                ],
              },
              {
                title: 'Choque Cardiogênico',
                badge: '5–10 mL/kg em 10–20 min',
                tone: 'purple',
                items: [
                  'Atenção para histórico de cardiopatia prévia.',
                  'Bolus de cristaloide cauteloso: **5 a 10 mL/kg em 10 a 20 min**.',
                  'Considerar diuréticos, drogas vasoativas (**dobutamina**, **milrinone**) e tratamento da causa base.',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Reavaliação, Choque Refratário e Sinais de Melhora',
            items: [
              '**Sobrecarga volêmica**: reavaliar após cada expansão buscando estertoração pulmonar, hepatomegalia e surgimento de bulhas acessórias.',
              '**Choque refratário a catecolamina**: considerar **Hidrocortisona 1 a 2 mg/kg**.',
              '**Sinais de melhora**: presença de diurese, normalização de FC e PA para a idade, normalização da perfusão periférica e pulsos, recuperação do nível de consciência e correção dos distúrbios metabólicos.',
            ],
          },
        ],
      },
      {
        title: '3. Exames Complementares e Protocolo RUSH',
        color: 'cyan',
        icon: 'stethoscope',
        blocks: [
          { type: 'subheading', text: 'Ultrassom à Beira-Leito' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Avaliação de veia cava (hipo ou hipervolemia).',
              'Contratilidade cardíaca, dimensão das câmaras cardíacas e congestão pulmonar.',
              'Presença de derrame pericárdico, derrame pleural ou pneumotórax.',
              'Acometimento do parênquima pulmonar (linhas B, hepatização, sinal do retalho).',
              'Avaliação de líquido livre em cavidade abdominal.',
            ],
          },
          { type: 'subheading', text: 'Sistematização do Protocolo RUSH (3 Passos)' },
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                title: '1. Tanque',
                tone: 'cyan',
                text: 'Avaliação de colapso ou dilatação da veia cava inferior e veia jugular, inferindo retenção ou perda de fluido intravascular.',
              },
              {
                title: '2. Tubulação',
                tone: 'blue',
                text: 'Avaliação de artérias abdominais e aorta (aneurismas) e sistema venoso das extremidades (trombose venosa profunda).',
              },
              {
                title: '3. Bomba',
                tone: 'indigo',
                text: 'Avaliação da anatomia das câmaras cardíacas, contratilidade e obstrução ao débito cardíaco (tamponamento cardíaco, TEP maciço).',
              },
            ],
          },
        ],
      },
      {
        title: '4. Medicações Endovenosas (Drogas Vasoativas)',
        color: 'indigo',
        icon: 'pill',
        blocks: [
          {
            type: 'table',
            color: 'indigo',
            caption: 'Drogas vasoativas e inotrópicas no manejo do choque pediátrico',
            headers: ['Medicação', 'Dosagem e Titulação', 'Efeitos Adversos Potenciais', 'Contraindicações'],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              [
                'Epinefrina (plano padrão: 16 mg/250 mL)',
                'Inicial: 0,1 a 1 mcg/kg/min; titular conforme efeito. Doses > 0,3 mcg/kg/min: atividade vasopressora (alfa-adrenérgica); < 0,3 mcg/kg/min: efeitos beta-adrenérgicos',
                'Angina, arritmias, dor torácica, flush, hipertensão, palidez, palpitação, morte súbita, taquicardia, fibrilação ventricular, dispneia, edema pulmonar, ansiedade, hemorragia cerebral, tontura, cefaleia, insônia, inapetência, náuseas, vômitos, xerostomia',
                'Não há contraindicações em situações que ameacem a vida. Considerar hipersensibilidade a aminas simpaticomiméticas, anestesia geral com halotano, glaucoma de ângulo fechado e choque não anafilático',
              ],
              [
                'Dobutamina',
                'Inicial: 0,5 a 1 mcg/kg/min; titular conforme efeito. Variação usual: 2 a 20 mcg/kg/min',
                'Taquicardia, hipertensão, contração ventricular prematura, angina, dor torácica, palpitações, cefaleia, náusea, dispneia',
                'Hipersensibilidade à dobutamina ou sulfitos; estenose subaórtica hipertrófica idiopática',
              ],
              [
                'Milrinone',
                'Inicial (ataque): 50 mcg/kg em 10 a 60 min; manutenção: 0,25 a 0,75 mcg/kg/min; titular conforme efeito',
                'Arritmia ventricular, arritmia supraventricular, hipotensão, angina, dor torácica, cefaleia',
                'Hipersensibilidade ao milrinone',
              ],
            ],
          },
        ],
      },
      {
        title: '5. Critérios de Internação',
        color: 'slate',
        icon: 'logout',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Choque refratário a volume.',
              'Choque refratário à catecolamina.',
              'Presença de sinais de hipoperfusão tecidual a despeito da reposição volêmica inicial.',
            ],
          },
        ],
      },
    ],
    references: [
      'Topjian AA, Raymond TT, Atkins D, et al. Part 4: Pediatric Basic and Advanced Life Support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(suppl 2):S469–S523.',
      'Keikha M, Salehi-Marzijarani M, Soldoozi Nejat R, Sheikh Motahar Vahedi H, Mirrezaie SM. Diagnostic Accuracy of Rapid Ultrasound in Shock (RUSH) Exam: A Systematic Review and Meta-analysis. Bull Emerg Trauma. 2018;6(4):271–278.',
    ],
  },

  'choque-septico': {
    id: 'choque-septico',
    title: 'Choque Séptico Pediátrico',
    subtitle: 'Protocolo gerenciado: triagem, pacote de 1ª hora, ressuscitação e suporte hemodinâmico em UTI',
    icon: '🩺',
    especialidade: 'Emergência / UTI',
    color: 'rose',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 3 · Jan/2023',
    shortcut: {
      label: 'SIPA — Shock Index Pediátrico',
      desc: 'Índice de choque ajustado por idade',
      path: '/sipa',
    },
    intro:
      'Sepse é a disfunção orgânica ameaçadora à vida causada por uma resposta exacerbada do hospedeiro à infecção. No choque séptico, alterações circulatórias e celulares/metabólicas profundas aumentam substancialmente a mortalidade — grande parte dos óbitos ocorre nas primeiras 48–72 horas, tornando essenciais o reconhecimento precoce e o manejo sem atrasos.',
    sections: [
      {
        title: '1. Triagem e Reconhecimento Precoce',
        color: 'rose',
        icon: 'alert',
        blocks: [
          {
            type: 'callout',
            tone: 'rose',
            title: 'Critérios de Triagem para Choque Séptico',
            text: '**Suspeita de infecção** manifesta por **hipertermia OU hipotermia** associada a **pelo menos um** sinal clínico de perfusão tecidual inadequada:',
            items: [
              'Alteração do estado mental',
              'Tempo de enchimento capilar (TEC) > 2 s, pulsos finos, extremidades frias ou pele rendilhada',
              'TEC rápido, pulsos amplos e pressão de pulso alargada',
              'Oligúria (< 1 mL/kg/h)',
              'Hipotensão (não é necessária para o diagnóstico, mas quando presente associada a quadro infeccioso confirma o diagnóstico)',
            ],
          },
        ],
      },
      {
        title: '2. Exames Laboratoriais, Imagem e Monitorização',
        color: 'blue',
        icon: 'activity',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Pacote da 1ª Hora',
                tone: 'rose',
                items: [
                  'POCT: gasometria e lactato (arterial ou venoso), glicemia, cálcio iônico, Na, K e hemograma completo',
                  'Hemocultura (HMC) e culturas direcionadas ao foco infeccioso (com cateter: HMC central e periférica)',
                  'Recém-nascidos: LCR e Urina I / urocultura por sondagem vesical',
                  'Unidades ambulatoriais: glicemia capilar, hemocultura, triagem de urina e urocultura',
                ],
              },
              {
                title: 'Pacote da 6ª Hora (UTI) e Adicionais',
                tone: 'blue',
                items: [
                  '6ª hora: gasometria e lactato (arterial ou venoso), glicemia, cálcio iônico, creatinina, Na e K',
                  'Ureia, creatinina, TGO, TGP e coagulograma (se não colhidos anteriormente); outros exames individualizados',
                  'Exames adicionais: ecocardiografia funcional, radiografia de tórax e ultrassom point-of-care de pulmão',
                ],
              },
            ],
          },
          { type: 'subheading', text: 'Monitorização Obrigatória' },
          {
            type: 'list',
            ordered: false,
            items: [
              'Oximetria de pulso e ECG contínuos.',
              'Controle de pressão arterial de **15/15 minutos**.',
              'Controle de débito urinário de **1/1 hora**.',
              'Ecocardiografia funcional para avaliação do débito cardíaco e complacência da veia cava inferior.',
            ],
          },
        ],
      },
      {
        title: '3. Fluxo de Tratamento — Pronto Atendimento à UTI',
        color: 'red',
        icon: 'clock',
        blocks: [
          {
            type: 'steps',
            title: 'Linha do Tempo do Manejo Inicial (0 a 60 minutos)',
            steps: [
              {
                step: '0 min',
                label: 'Reconhecimento e Pacote Sepse de 1ª Hora',
                tone: 'rose',
                items: [
                  'Reconhecer alteração do estado mental ou da perfusão.',
                  'Instalar monitorização cardíaca, oximetria, PA 15/15 min e controle de diurese.',
                  'Ofertar **O2 de alto fluxo** (máscara não reinalante ou CNAF; manter **SatO2 94–97%**); VNI ou IOT se necessário.',
                  'Estabelecer **2 acessos venosos (EV ou IO)** e coletar exames.',
                ],
              },
              {
                step: '5 min',
                label: 'Ressuscitação Volêmica e Antibioticoterapia',
                tone: 'orange',
                items: [
                  'Iniciar preferencialmente bolus de **cristaloide balanceado** (Ringer Lactato ou Plasma-Lyte) **10–20 mL/kg**, reavaliando após cada alíquota.',
                  'Na ausência de hepatomegalia e estertoração, progredir até **40–60 mL/kg** até melhora da perfusão. Interromper se sinais de sobrecarga de volume.',
                  '**RN ou cardiopata**: bolus de **10 mL/kg**. **Adolescente**: alíquotas de **500 mL**.',
                  'Corrigir **hipoglicemia** e/ou **hipocalcemia**.',
                  'Iniciar **antibioticoterapia de amplo espectro** conforme foco infeccioso.',
                ],
              },
              {
                step: '15 min',
                label: 'Choque Refratário a Volume',
                tone: 'red',
                items: [
                  'Solicitar vaga de UTI e realizar ecocardiograma funcional se possível.',
                  'Iniciar **adrenalina ou noradrenalina periférica (EV/IO)**; na ausência de monitorização avançada, iniciar **adrenalina 0,05 a 0,3 mcg/kg/min**.',
                  'Repetir glicemia capilar.',
                  'Considerar IOT utilizando preferencialmente **cetamina e rocurônio**.',
                ],
              },
              {
                step: '60 min',
                label: 'Choque Resistente a Catecolaminas',
                tone: 'purple',
                items: [
                  'Iniciar **Hidrocortisona EV dose de ataque 10 mg/kg (máx. 200 mg)** se fator de risco para insuficiência adrenal e/ou adrenalina/noradrenalina em doses crescentes.',
                  'Avaliar perfil hemodinâmico (ecocardiograma funcional e monitorização avançada) e titular volume e drogas para **SvcO2 > 70%**.',
                ],
              },
            ],
          },
          { type: 'subheading', text: 'Manejo Hemodinâmico Guiado por Perfil na Terapia Intensiva' },
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                title: 'PA Normal + Perfusão Lentificada',
                badge: 'SvcO2 < 70% / Hb > 10 (adrenalina)',
                tone: 'blue',
                text: 'Iniciar **milrinona**; considerar **nitroprussiato** ou **levosimendan**.',
              },
              {
                title: 'Hipotensão + Perfusão Lentificada',
                badge: 'SvcO2 > 70% / Hb > 10 (adrenalina)',
                tone: 'amber',
                text: 'Acrescentar **noradrenalina** se mantiver hipotensão. Se índice cardíaco (IC) baixo, associar **dobutamina** ou **milrinona**.',
              },
              {
                title: 'Hipotensão + Perfusão em "Flush"',
                badge: 'SvcO2 > 70% (noradrenalina)',
                tone: 'rose',
                text: 'Se euvolêmico, acrescentar **vasopressina**. Se IC baixo, associar **adrenalina**, **dobutamina** ou **levosimendan**.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'purple',
            title: 'Choque Resistente Persistente e Tratamento Adicional',
            items: [
              'Descartar e corrigir **pneumotórax**, **derrame pericárdico** e **pressão intra-abdominal > 12 mmHg**.',
              'Monitorizar resistência vascular sistêmica (RVS) e índice cardíaco (alvo **IC 3,3 a 6 L/min/m²**).',
              'Infusão de **hemoderivados** (concentrado de hemácias, plasma, fibrinogênio, plaquetas) quando necessário.',
              '**Albumina humana 1 g/kg** em casos restritos quando indicada.',
              '**Imunoglobulina endovenosa**: considerar no choque tóxico.',
              '**ECMO**: considerar em choque séptico refratário e insuficiência respiratória.',
            ],
          },
        ],
      },
      {
        title: '4. Critérios de Internação, UTI e Alta',
        color: 'green',
        icon: 'logout',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Critérios de Internação e UTI',
                tone: 'red',
                items: [
                  '**Internação**: todos os sinais presentes na triagem de risco (unidades ambulatoriais devem seguir fluxo de transferência para unidades avançadas).',
                  '**UTI — Grupos de risco**: recém-nascidos, imunossuprimidos e cardiopatas.',
                  '**UTI — Suporte orgânico**: necessidade de suporte ventilatório (CNAF, VNI, VM), diurese < 1 mL/kg ou persistência de alteração hemodinâmica após 40 mL/kg, uso de drogas vasoativas, necessidade de cateter venoso central, sinais de disfunção cardíaca ou necessidade de hemoderivados.',
                ],
              },
              {
                title: 'Critérios de Alta',
                tone: 'green',
                items: [
                  'TEC ≤ 2 segundos',
                  'Frequência cardíaca dentro dos valores adequados para a idade',
                  'Pressão arterial normal para a idade',
                  'Diurese presente',
                  'Nível de consciência restabelecido (contactuante, orientado e ativo)',
                ],
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Weiss SL, Peters MJ, Alhazzani W, et al. Surviving Sepsis Campaign International Guidelines for the Management of Septic Shock and Sepsis-Associated Organ Dysfunction in Children. Pediatr Crit Care Med. 2020;21(2):e52–e106.',
      'Weiss SL, Keele L, Balamuth F, et al. Crystalloid Fluid Choice and Clinical Outcomes in Pediatric Sepsis: A Matched Retrospective Cohort Study. J Pediatr. 2017;182:304–310.',
      'Emrath ET, Fortenberry JD, Travers C, et al. Resuscitation With Balanced Fluids Is Associated With Improved Survival in Pediatric Severe Sepsis. Crit Care Med. 2017;45(7):1177–1183.',
      'Souza DC, Shieh HH, Barreira ER, et al. Epidemiology of Sepsis in Children Admitted to PICUs in South America. Pediatr Crit Care Med. 2016;17(8):727–734.',
      'Oliveira CF, Oliveira DSF, Gottschald AFC, et al. ACCM/PALS haemodynamic support guidelines for paediatric septic shock: an outcomes comparison with and without monitoring central venous oxygen saturation. Intensive Care Med. 2008;34(6):1065–1075.',
      'Davis AL, Carcillo JA, Aneja RK, et al. American College of Critical Care Medicine Clinical Practice Parameters for Hemodynamic Support of Pediatric and Neonatal Septic Shock. Crit Care Med. 2017;45(6):1061–1093.',
      'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.',
      'Ventura AMC, Shieh HH, Bousso A, et al. Double-Blind Prospective Randomized Controlled Trial of Dopamine Versus Epinephrine as First-Line Vasoactive Drugs in Pediatric Septic Shock. Crit Care Med. 2015;43(11):2292–2302.',
      'Rivers EP, Ahrens T. Improving outcomes for severe sepsis and septic shock: tools for early identification of at-risk patients and treatment protocol implementation. Crit Care Clin. 2008;24(3 Suppl):S1–S47.',
      'Malbrain MLN, Cheatham ML, Kirkpatrick A, et al. Results from the International Conference of Experts on Intra-abdominal Hypertension and Abdominal Compartment Syndrome. I. Definitions. Intensive Care Med. 2006;32:1722–1732.',
      'Lacroix J, Hébert PC, Hutchison JS, et al. Transfusion strategies for patients in pediatric intensive care units. N Engl J Med. 2007;356:1609–1619.',
      'Marik PE, Pastores SM, Annane D, et al. Recommendations for the diagnosis and management of corticosteroid insufficiency in critically ill adult patients. Crit Care Med. 2008;36(6):1937–1949.',
      'Pizarro CF, Troster EJ, Damiani D, et al. Absolute and relative adrenal insufficiency in children with septic shock. Crit Care Med. 2005;33(4):855–859.',
      'Weiss SL, Fitzgerald JC, Balamuth F, et al. Delayed antimicrobial therapy increases mortality and organ dysfunction duration in pediatric sepsis. Crit Care Med. 2014;42(11):2409–2417.',
      'Chen L, Li T, Fang F, et al. Tight glycemic control in critically ill pediatric patients: a systematic review and meta-analysis. Crit Care. 2018;22(1):57.',
      'Semler MW, Self WH, Wanderer JP, et al. Balanced Crystalloids versus Saline in Critically Ill Adults. N Engl J Med. 2018;378:829–839.',
    ],
  },

  'sequencia-rapida-intubacao': {
    id: 'sequencia-rapida-intubacao',
    title: 'Sequência Rápida de Intubação (SRI)',
    subtitle: '5 passos sequenciais, drogas de pré-medicação, sedação, bloqueio neuromuscular e checklist',
    icon: '🫁',
    especialidade: 'Emergência / UTI',
    color: 'red',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Jul/2025',
    shortcut: {
      label: 'Drogas na Emergência',
      desc: 'Sedativos, bloqueadores e IOT por peso',
      path: '/drogas-emergencia',
    },
    intro:
      'A Sequência Rápida de Intubação (SRI) é um processo sequencial que envolve preparação, sedação e paralisia neuromuscular com o objetivo de facilitar e tornar mais rápida e segura a intubação orotraqueal realizada na emergência em pacientes pediátricos presumidamente sem jejum.',
    sections: [
      {
        title: '1. Indicações e Contraindicações',
        color: 'red',
        icon: 'alert',
        blocks: [
          {
            type: 'callout',
            tone: 'red',
            title: 'Quando Indicar e Quando Ponderar Alternativas',
            items: [
              '**Indicação**: todo paciente pediátrico com necessidade de intubação orotraqueal na emergência.',
              '**Exceções**: pacientes em **parada cardiorrespiratória** e pacientes com previsão de **intubação e/ou ventilação com bolsa-válvula-máscara difícil**.',
              '**Via aérea difícil prevista**: recomenda-se ponderar tentativa de intubação **sem paralisia** e elaborar plano específico de via aérea difícil.',
            ],
          },
        ],
      },
      {
        title: '2. Os 5 Passos Sequenciais da SRI',
        color: 'orange',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Fluxo Operacional da SRI',
            steps: [
              {
                step: '1',
                label: 'Preparação',
                tone: 'blue',
                text: 'Separar materiais necessários, posicionar adequadamente o paciente e instalar monitorização não invasiva (oximetria, cardioscopia, pressão arterial e capnografia). Antecipar potenciais dificuldades e elaborar plano de via aérea difícil.',
              },
              {
                step: '2',
                label: 'Pré-oxigenação',
                tone: 'cyan',
                text: 'Realizar com **máscara não reinalante por 3 a 5 minutos**. Evitar ventilar paciente com drive respiratório para prevenir distensão abdominal e broncoaspiração. Pacientes em VNI com pronga nasal ou CNAF podem permanecer nos dispositivos desde que a **FiO2 seja elevada para 100%**.',
              },
              {
                step: '3',
                label: 'Pré-medicação',
                tone: 'amber',
                text: 'Geralmente composta por analgésico (fentanil) e agentes específicos conforme cenário clínico (lidocaína na suspeita de HIC; atropina apenas se bradicardia vagal).',
              },
              {
                step: '4',
                label: 'Sedação',
                tone: 'purple',
                text: 'Selecionar o sedativo conforme estado hemodinâmico, condição respiratória e risco neurológico (cetamina, midazolam, etomidato ou propofol).',
              },
              {
                step: '5',
                label: 'Bloqueio Neuromuscular',
                tone: 'red',
                text: 'Administrar bloqueador neuromuscular (rocurônio como opção mais segura em pediatria ou succinilcolina) para otimizar as condições de laringoscopia e intubação.',
              },
            ],
          },
        ],
      },
      {
        title: '3. Principais Drogas Utilizadas na SRI',
        color: 'indigo',
        icon: 'pill',
        blocks: [
          {
            type: 'table',
            color: 'indigo',
            caption: 'Doses e particularidades clínicas das drogas por etapa da SRI',
            headers: ['Passo da SRI', 'Droga', 'Dose', 'Particularidades'],
            alignments: ['left', 'left', 'center', 'left'],
            rows: [
              [
                'Pré-medicação',
                'Fentanil',
                '1–2 mcg/kg',
                'Opioide de ação rápida e alta potência; pode promover certo grau de sedação. Infusão deve ser lenta pelo risco de rigidez torácica e depressão respiratória',
              ],
              [
                'Pré-medicação',
                'Lidocaína',
                '1–2 mg/kg',
                'Propriedades neuroprotetoras; indicada quando há suspeita de hipertensão intracraniana',
              ],
              [
                'Pré-medicação',
                'Atropina',
                '0,02 mg/kg',
                'Não utilizada mais como rotina na SRI; respaldo apenas na ocorrência de bradicardia associada a estímulo vagal (ex.: laringoscopia)',
              ],
              [
                'Sedação',
                'Cetamina',
                '1–2 mg/kg',
                'Efeito dissociativo, sedativo e analgésico (eventualmente usada como pré-medicação). Pouca influência hemodinâmica (escolha em quadros de choque) e benefício no broncoespasmo. Apesar do efeito anticonvulsivante, não é escolha em aumentos da PIC. Atentar para agitação psicomotora após administração',
              ],
              [
                'Sedação',
                'Midazolam',
                '0,1–0,2 mg/kg',
                'Benzodiazepínico de ação sedativa rápida e anticonvulsivante; sedativo mais usado em pediatria',
              ],
              [
                'Sedação',
                'Etomidato',
                '0,3 mg/kg',
                'Ação muito rápida, sem repercussão hemodinâmica e pode reduzir a PIC. Muito utilizado em trauma; não recomendado em quadros sépticos devido à possibilidade de supressão adrenal',
              ],
              [
                'Sedação',
                'Propofol',
                '1–1,5 mg/kg',
                'Sedativo de ação rápida e anticonvulsivante; pode ser utilizado na hipertensão intracraniana. Uso cauteloso na instabilidade hemodinâmica pelo efeito cardiodepressor',
              ],
              [
                'Bloqueio neuromuscular',
                'Rocurônio',
                '0,6–1 mg/kg',
                'Agente não despolarizante; opção mais segura em pediatria, inclusive por possuir antídoto (sugamadex). Pode ter início de ação mais lento e duração prolongada',
              ],
              [
                'Bloqueio neuromuscular',
                'Succinilcolina',
                '1–1,5 mg/kg',
                'Agente despolarizante, com rápido início de ação e duração curta. Relacionada a efeitos adversos graves: hipertermia maligna, rabdomiólise e hipercalemia',
              ],
            ],
          },
        ],
      },
      {
        title: '4. Checklist de Materiais',
        color: 'teal',
        icon: 'check',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Monitorização multiparamétrica, incluindo **capnografia** (a intubação deverá ser confirmada por capnografia).',
              'Fonte de oxigênio e bolsa-válvula-máscara testada.',
              'Tubos orotraqueais com cuff do tamanho adequado para o paciente.',
              'Laringoscópio com lâmina reta ou curva testado.',
              'Fio-guia de tamanho adequado.',
              'Sonda de aspiração de tamanho adequado conectada ao aspirador já testado.',
              'Seringa de 5 ou 10 mL e cuffômetro.',
              'Material para fixação do tubo.',
              'Coxim.',
              'Acesso venoso periférico e medicações da SRI.',
              'Material alternativo à via aérea em caso de falha de intubação (maleta de via aérea difícil).',
            ],
          },
        ],
      },
    ],
    references: [
      'Carvalho WB. Terapia Intensiva Pediátrica. Coleção Pediatria. 2ª ed.',
      'Traldi PC. Urgências e Emergências Pediátricas. Série Pediatria SOPERJ.',
      'Bousso A, et al. Guia Prático de Terapia Intensiva Pediátrica. Hospital Israelita Albert Einstein.',
      'American Heart Association. Pediatric Advanced Life Support (PALS), 2020.',
    ],
  },

  'intoxicacao-exogena': {
    id: 'intoxicacao-exogena',
    title: 'Intoxicação Exógena Pediátrica',
    subtitle: 'Toxíndromes, avaliação MOVED/ABCDE, descontaminação, antídotos e fluxo de atendimento',
    icon: '☣️',
    especialidade: 'Emergência / UTI',
    color: 'amber',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 2 · Mai/2025',
    shortcut: {
      label: 'Glasgow Pediátrico',
      desc: 'Avaliação neurológica na intoxicação',
      path: '/glasgow-pediatrico',
    },
    intro: [
      'As intoxicações exógenas agudas correspondem às consequências clínicas e/ou bioquímicas da exposição aguda a substâncias ambientais ou isoladas (como medicamentos, pesticidas e produtos domiciliares). O quadro varia desde crianças assintomáticas até disfunção de múltiplos órgãos.',
      'Deve-se suspeitar de intoxicação diante de acidose metabólica não explicada, alteração do nível de consciência sem causa definida ou bradicardia/taquicardia inexplicadas.',
    ],
    sections: [
      {
        title: '1. Epidemiologia, Alocação e Anamnese',
        color: 'amber',
        icon: 'users',
        blocks: [
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                title: 'Menores de 1 ano',
                tone: 'red',
                text: 'Intoxicações são muito raras; a possibilidade de **intoxicação provocada** deve sempre ser considerada.',
              },
              {
                title: '1 a 6 anos',
                tone: 'amber',
                text: 'Maior risco de exposições acidentais (não intencionais), sobretudo por ingestão (76%) em domicílio (93%). Medicamentos são a causa principal, seguidos de acidentes com animais e produtos domiciliares.',
              },
              {
                title: 'Adolescentes',
                tone: 'purple',
                text: 'Maior incidência de intoxicações intencionais com objetivo de autoprejuízo, além de abuso de álcool e/ou substâncias ilícitas.',
              },
            ],
          },
          { type: 'subheading', text: 'Alocação Inicial e Anamnese Direcionada (SAMPLE)' },
          {
            type: 'list',
            ordered: false,
            items: [
              {
                label: 'Pacientes estáveis (assintomáticos e sinais vitais normais)',
                text: 'Encaminhar para **Observação**, identificar toxíndrome, contatar Centro de Intoxicações (CCI) e avaliar descontaminação, antídoto e eliminação.',
              },
              {
                label: 'Pacientes instáveis (sintomáticos ou alteração de sinais vitais)',
                text: 'Encaminhar para **Sala de Emergência** (4 etapas: Estabilização, Descontaminação, Antídoto e Eliminação). Se inconsciente, seguir fluxograma PALS (responsividade, pulso, respiração; iniciar RCP na ausência de pulso central palpável).',
              },
              {
                label: 'Anamnese completa (SAMPLE)',
                text: '**S**inais e sintomas, **A**lergias, **M**edicação, **P**assado médico, **L**íquidos e alimentos, **E**vento desencadeante. Identificar substância, quantidade ingerida, tempo de exposição e solicitar frasco/embalagem; se exposição incerta, investigar medicações existentes em casa.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Notificação Compulsória e Contatos de Referência (SP)',
            items: [
              'Em caso de **tentativa de autoagressão** ou **intoxicação intencionalmente provocada por terceiros**, realizar notificação compulsória e seguir protocolo específico.',
              '**CCI Jabaquara**: (11) 5012-5311 · **CEATOX**: 0800-014-8110.',
            ],
          },
        ],
      },
      {
        title: '2. Principais Toxíndromes e Agentes Específicos',
        color: 'orange',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'table',
            color: 'orange',
            caption: 'Tabela 1 — Reconhecimento das principais toxíndromes e antídotos',
            headers: [
              'Toxíndrome / Agente',
              'Substâncias',
              'Quadro Clínico',
              'Antídoto / Tratamento Específico',
            ],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              [
                'Anticolinérgica',
                'Atropina, anti-histamínicos, antiparkinsonianos, tricíclicos, antiespasmódicos, midriáticos, plantas da família Solanaceae',
                'Estado mental: hipervigilância, agitação, alucinações, coma. Pupilas: midríase. Outros: rubor, mucosas secas, hipertermia, hiperreflexia, taquicardia, retenção urinária',
                'Sem antídoto específico',
              ],
              [
                'Anticolinesterásica (Colinérgica)',
                'Inseticidas organofosforados e carbamatos, fisostigmina, alguns cogumelos',
                'Estado mental: confusão mental, coma. Pupilas: mióticas. Outros: sudorese, lacrimejamento, salivação, aumento das secreções brônquicas, bradicardia, fibrilações e fasciculações musculares',
                'Atropina; Pralidoxima (organofosforados com manifestações nicotínicas)',
              ],
              [
                'Simpatomimética',
                'Anfetamínicos, cocaína, descongestionantes nasais, cafeína, teofilina',
                'Estado mental: agitação, alucinações, despersonalização. Pupilas: geralmente midriáticas. Outros: hiperreflexia, hipertensão, piloereção, hipertermia, sudorese',
                'Sem antídoto específico',
              ],
              [
                'Sedativa-hipnótica (Depressiva)',
                'Barbitúricos, benzodiazepínicos, etanol',
                'Estado mental: depressão do SNC, torpor, coma. Pupilas: variável. Outros: depressão respiratória, hiporreflexia, hipotensão, cianose',
                'Flumazenil (benzodiazepínicos): 0,2–0,3 mg/kg EV em 15 min, seguido de 0,1 mg a cada 1 min até melhora (máx. 1 mg). Pode diminuir limiar convulsivo — utilizar APENAS na certeza de intoxicação exclusiva por benzodiazepínico',
              ],
              [
                'Narcótica (Opioide)',
                'Opioides, heroína, elixir paregórico, loperamida',
                'Estado mental: depressão do SNC, coma. Pupilas: miose. Outros: depressão respiratória, bradicardia, hipotermia, hipotensão, hiporreflexia',
                'Naloxona: 0,1 mg/kg EV (< 5 anos); 2 mg EV (> 5 anos)',
              ],
              [
                'Serotoninérgica',
                'IMAO com ou sem ISRS, meperidina, dextrometorfano',
                'Estado mental: confusão, agitação, coma. Pupilas: midríase. Outros: tremor, mioclonia, hiperreflexia, trismo, rigidez, diarreia, diaforese, rubor',
                'Sem antídoto específico',
              ],
              [
                'Extrapiramidal',
                'Fenotiazínicos, butirofenonas (antipsicóticos), fenciclidina, lítio',
                'Estado mental: pode haver agitação, acatisia. Pupilas: sem alteração específica. Outros: distúrbios do equilíbrio e movimentação, hipertonia, distonia orofacial, mioclonia, trismo, opistótono, parkinsonismo',
                'Difenidramina; Biperideno',
              ],
              [
                'Metemoglobinêmica',
                'Derivados da anilina, dapsona, anestésicos locais, nitratos, nitritos, óxidos de nitrogênio, hidrocarbonetos, fenazopiridina, primaquina, sulfonamidas',
                'Estado mental: inicialmente agitação, confusão mental, depressão do SNC. Pupilas: sem alteração específica. Outros: taquipneia, dispneia, vômitos, cianose e palidez de pele/mucosas com SatO2 normal',
                'Azul de metileno (casos graves)',
              ],
              [
                'Intoxicação por Paracetamol',
                'Paracetamol',
                'Dor abdominal, náuseas, vômitos, aumento de transaminases, icterícia, confusão mental, sonolência, coma, desorientação',
                'N-acetilcisteína',
              ],
              [
                'Intoxicação por Nafazolina',
                'Nafazolina',
                'Leves: náuseas, vômitos, cefaleia, rubor, sudorese, irritabilidade, inquietude, hipertensão, arritmias. Graves: depressão do SNC, hipotermia, bradicardia, dilatação pupilar, sonolência, coma, respiração irregular, bradipneia com apneia',
                'Sem antídoto específico',
              ],
              [
                'Intoxicação Cumarínica',
                'Anticoagulantes, raticidas',
                'Equimoses, sangramento prolongado, alargamento de tempos de protrombina e sangramento',
                'Vitamina K',
              ],
              [
                'Medicações Cardíacas',
                'Bloqueadores dos canais de cálcio, betabloqueadores, digoxina',
                'Bradicardia, arritmias, hipotensão, tonturas, bloqueio de ritmo, náusea, vômito',
                'Cloreto de cálcio; Glucagon; Anticorpo específico para digoxina',
              ],
            ],
          },
        ],
      },
      {
        title: '3. Estabilização — MOVED e Avaliação Primária (ABCDE)',
        color: 'red',
        icon: 'activity',
        blocks: [
          { type: 'subheading', text: 'Protocolo MOVED na Sala de Emergência' },
          {
            type: 'kv',
            items: [
              { key: 'M — Monitorização', value: 'FC, FR, PA, temperatura, ECG e contato com o CCI' },
              {
                key: 'O — Oxigênio',
                value: 'Garantir via aérea (IOT se necessário); manter SatO2 entre 94% e 98%',
              },
              { key: 'V — Acesso Venoso', value: 'Garantir acesso venoso periférico' },
              {
                key: 'E — Exames',
                value:
                  'ECG (12 derivações), eletrólitos, função renal, enzimas/função hepática, glicemia, urina I, hemograma; considerar toxicológico e nível sérico do agente tóxico; RX de tórax se suspeita de aspiração',
              },
              {
                key: 'D — Glicemia Capilar (Dextro)',
                value: 'Corrigir se < 60 mg/dL: Glicose 25% **2 mL/kg** ou Glicose 10% **4 mL/kg**',
              },
            ],
          },
          { type: 'subheading', text: 'Avaliação Primária (ABCDE)' },
          {
            type: 'table',
            color: 'red',
            caption: 'Tabela 2 — Condutas sistemáticas na avaliação primária',
            headers: ['Etapa', 'Avaliação', 'Condutas e Alertas'],
            alignments: ['center', 'left', 'left'],
            rows: [
              [
                'A — Via Aérea',
                'Garantir via aérea patente',
                'Posicionar via aérea, coxim adequado, considerar cânula de Guedel. Indicar IOT se paciente inconsciente, Glasgow < 8 ou sinais de insuficiência respiratória',
              ],
              [
                'B — Respiração',
                'FR, ausculta, sinais de desconforto e saturação',
                'Oferecer suporte adequado para manter SatO2 entre 94% e 98%. Avaliar risco de pneumonia aspirativa e considerar RX de tórax',
              ],
              [
                'C — Circulação',
                'FC, perfusão (normal TEC < 3 s), pulsos, PA, ritmo cardíaco e sinais de desidratação (olhos, mucosas, pele, diurese)',
                'Expansão com cristaloide se choque ou desidratação; droga vasoativa se hipotensão refratária. Vômitos: Ondansetrona 0,15 mg/kg (NÃO administrar se alargamento de QT ou agente que cause alargamento de QT). Hipertensão em agitados: benzodiazepínico (se necessário, nitroprussiato). Betabloqueadores são contraindicados na síndrome simpatomimética',
              ],
              [
                'D — Neurológico',
                'Escala AVDI (A: acordado, V: estímulo verbal, D: dor, I: inconsciente), pupilas e glicemia capilar',
                'Push de glicose se < 60 mg/dL. Garantir via aérea conforme avaliação. Convulsão: benzodiazepínico e considerar fenobarbital se estado de mal epiléptico (fenitoína é contraindicada em diversas intoxicações). Reações extrapiramidais: Difenidramina 1 mg/kg EV ou IM',
              ],
              [
                'E — Exposição',
                'Lesões de pele e temperatura',
                'Antitérmico se T > 37,8 °C. Retirar roupas contaminadas e lavar pele com água corrente (inseticidas). Reações urticariformes: Difenidramina 1 mg/kg EV ou IM. Atentar para anafilaxia: Epinefrina 0,01 mg/kg IM (pura, 1:1000)',
              ],
            ],
          },
        ],
      },
      {
        title: '4. Descontaminação, Antídotos e Eliminação',
        color: 'teal',
        icon: 'shield',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Carvão Ativado',
                badge: 'Até 1h · 1 g/kg (máx. 100 g)',
                tone: 'teal',
                items: [
                  'Considerar até **1 hora** da exposição: **1 g/kg VO (máx. 100 g)**; pode ser misturado em suco, leite ou bebidas açucaradas, ou administrado por SNG.',
                  '**Contraindicações**: risco de aspiração, rebaixamento do nível de consciência, obstrução intestinal, necessidade de endoscopia (ex.: ingestão de grande quantidade de cáusticos), materiais pouco adsorvidos (álcool, metais) e tempo > 1 hora.',
                ],
              },
              {
                title: 'Outras Medidas e Exposições Não Orais',
                tone: 'amber',
                items: [
                  '**Lavagem gástrica e irrigação intestinal (PEG)**: NÃO indicadas de rotina; apenas com indicação específica discutida com o CCI.',
                  '**Indutores de vômito e catárticos** (xarope de ipeca, manitol): contraindicados na pediatria.',
                  '**Contato cutâneo** (ex.: inseticidas): retirar roupas e lavar pele com água corrente.',
                  '**Intoxicação transcutânea**: NÃO realizar incisão, NÃO garrotear e NÃO fazer sucção.',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Atenção — Via Aérea e Carvão Ativado',
            text: 'A intubação orotraqueal **NÃO deve ser realizada** se o propósito for apenas proteger a via aérea para administrar carvão ativado.',
          },
          {
            type: 'list',
            ordered: false,
            items: [
              {
                label: 'Antídotos',
                text: 'Considerar após anamnese, exame físico e laboratório compatíveis com toxíndrome, sempre discutindo com o CCI (pode exigir múltiplas doses conforme a meia-vida).',
              },
              {
                label: 'Medidas de eliminação do tóxico',
                text: 'Múltiplas doses de carvão ativado, diurese medicamentosa, alcalinização da urina ou hemodiálise podem ser indicadas conforme o agente — discutir com o CCI.',
              },
            ],
          },
        ],
      },
      {
        title: '5. Fluxograma de Atendimento e Plano de Cuidado',
        color: 'green',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Fluxo da Triagem ao Destino',
            steps: [
              {
                step: '1',
                label: 'Triagem',
                tone: 'amber',
                text: 'Aferir sinais vitais e sintomatologia.',
              },
              {
                step: '2',
                label: 'Paciente Assintomático e Estável → Observação',
                tone: 'blue',
                text: 'Monitorização, priorizar avaliação médica, anamnese completa (SAMPLE), exame físico direcionado à toxíndrome, contato com CCI, exames conforme intoxicação e considerar carvão ativado/antídoto s/n.',
              },
              {
                step: '3',
                label: 'Paciente Sintomático ou Instável → Sala de Emergência',
                tone: 'red',
                text: 'Estabilização (MOVED + ABCDE), exames completos, anamnese completa (SAMPLE), contato com CCI e considerar antídoto/carvão ativado se indicado.',
              },
              {
                step: '4',
                label: 'Plano de Cuidado e Alta',
                tone: 'green',
                text: 'Discutir com o CCI e médico titular a necessidade de internação em UTI ou exames laboratoriais seriados. **Alta médica** apenas quando paciente estável, sem necessidade de seguimento em observação e com conduta discutida com o CCI.',
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Schvartsman C, Schvartsman S. Intoxicações exógenas agudas. J Pediatr (Rio J). 1999;75(Suppl 2):S244–S250.',
      'McGregor T, Parkar M, Rao S. Evaluation and management of common childhood poisonings. Am Fam Physician. 2009;79(5):397–403.',
      'Riordan M, Rylance G, Berry K. Poisoning in children 1: general management. Arch Dis Child. 2002;87(5):392–396.',
      'UpToDate. Gastrointestinal decontamination of the poisoned patient (Activated charcoal).',
      'UpToDate. Approach to the child with occult toxic exposure.',
    ],
  },

  'intoxicacao-alcoolica': {
    id: 'intoxicacao-alcoolica',
    title: 'Intoxicação Alcoólica em Pediatria',
    subtitle: 'Estratificação por nível sérico de etanol, suporte clínico, hipoglicemia e critérios de alta',
    icon: '🍷',
    especialidade: 'Emergência / UTI',
    color: 'orange',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Mai/2023',
    shortcut: {
      label: 'Glasgow Pediátrico',
      desc: 'Avaliação do nível de consciência',
      path: '/glasgow-pediatrico',
    },
    intro: [
      'O consumo de bebidas alcoólicas por adolescentes está aumentando em todo o mundo; além disso, crianças menores podem apresentar intoxicação alcoólica por ingestão não intencional de perfumes, medicamentos e produtos de higiene (álcool em gel para mãos ou produtos de ambiente).',
      'A intoxicação alcoólica caracteriza-se pelo conjunto de sinais e sintomas decorrentes de alterações neurológicas (nível de consciência, cognição, percepção, afeto ou comportamento) e metabólicas causadas pela ingestão de níveis tóxicos de álcool.',
    ],
    sections: [
      {
        title: '1. Diagnóstico e Classificação de Gravidade',
        color: 'orange',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'table',
            color: 'orange',
            caption: 'Correlação entre níveis séricos de álcool (NSE), gravidade e manifestações clínicas',
            headers: ['NSE (mg/dL)', 'Gravidade', 'Manifestações Clínicas'],
            alignments: ['center', 'center', 'left'],
            rows: [
              ['0 – 50', 'Leve', 'Diminuição da coordenação motora fina, relaxamento, verborragia'],
              ['50 – 100', 'Moderada', 'Comprometimento do julgamento e coordenação motora'],
              ['100 – 200', 'Grave', 'Ataxia, fala arrastada, alteração de humor'],
              ['200 – 400', 'Grave', 'Amnésia, nistagmo, hipotermia, náuseas e vômitos'],
              ['> 400', 'Grave', 'Depressão respiratória, coma, óbito'],
            ],
            note: 'NSE: Níveis séricos de álcool (etanol).',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Avaliação Inicial e História Clínica',
                tone: 'orange',
                items: [
                  'Checar sinais vitais, nível de consciência (Escala de Coma de Glasgow e pupilas), gravidade dos sintomas e necessidade de sala de emergência com proteção de via aérea.',
                  '**Adolescente desacompanhado**: convocar pais ou responsável legal para acompanhar o atendimento.',
                  'Investigar tipo, quantidade, horários possíveis de ingestão e associação com outras drogas ou álcoois tóxicos (**metanol**, **etilenoglicol**).',
                  'Avaliar local de consumo, uso de medicamentos, doenças prévias e **trauma (ex.: TCE) ou abuso associados**.',
                ],
              },
              {
                title: 'Exames Laboratoriais',
                tone: 'blue',
                items: [
                  '**Glicemia capilar imediata (para todos os pacientes)**',
                  'Níveis séricos de etanol (se disponível)',
                  'Glicemia sérica se hipoglicemia',
                  'Pesquisa de drogas de abuso na urina (se disponível e indicado)',
                  'Outros exames conforme indicação clínica e gravidade',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '2. Tratamento e Suporte Clínico',
        color: 'red',
        icon: 'pill',
        blocks: [
          {
            type: 'callout',
            tone: 'amber',
            title: 'Suporte Geral',
            items: [
              '**Dieta**: manter jejum enquanto houver sintomas neurológicos e/ou gástricos.',
              '**Hipotermia**: realizar reaquecimento com base na temperatura corporal central.',
            ],
          },
          {
            type: 'table',
            color: 'red',
            caption: 'Manejo farmacológico e reposição volêmica na intoxicação alcoólica',
            headers: ['Condição', 'Medicação / Solução', 'Posologia e Monitorização'],
            alignments: ['left', 'left', 'left'],
            rows: [
              [
                'Hipoglicemia (< 70 mg/dL)',
                'Glicose EV + manutenção basal',
                'Até 15 anos e 50 kg: Glicose 25% 2 mL/kg (máx. 50 mL/dose). Acima de 15 anos: Glicose 50% 1–2 mL/kg/dose (máx. 50 mL/dose). Reavaliar em 10–15 min; após normalização, manter infusão basal (Glicose 5% ou 10%)',
              ],
              [
                'Desidratação',
                'NaCl 0,9% EV',
                '20 mL/kg, podendo ser repetido conforme necessidade (dose máxima: 1.000 mL em 20 minutos). Tratar choque se necessário',
              ],
              [
                'Vômitos',
                'Ondansetrona EV',
                'Até 40 kg: 0,15 mg/kg/dose EV a cada 4–8h (máx. 8 mg/dose e 32 mg/dia). Acima de 40 kg: 6 a 8 mg/dose EV a cada 4–8h',
              ],
              [
                'Epigastralgia',
                'Pantoprazol EV',
                'Até 40 kg: 1 mg/kg/dose EV 1×/dia. Acima de 40 kg: 40–80 mg EV, podendo repetir a cada 8–12h (máx. 240 mg/dia)',
              ],
            ],
          },
        ],
      },
      {
        title: '3. Internação, Alta Hospitalar e Orientações',
        color: 'green',
        icon: 'logout',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Indicações de Internação',
                tone: 'red',
                items: [
                  '**Intoxicações graves** (necessidade de suporte ventilatório e/ou comprometimento de órgãos e sistemas): **internação em UTI**.',
                  '**Pacientes estáveis**: observação na Unidade de Pronto Atendimento até melhora clínica ou internação em enfermaria/apartamento.',
                ],
              },
              {
                title: 'Critérios e Orientações de Alta',
                tone: 'green',
                items: [
                  '**Critérios de alta**: ausência de sintomas neurológicos, boa aceitação de dieta, diurese presente e níveis normalizados de etanol (habitualmente por avaliação clínica).',
                  '**Orientações**: atenção a sinais de alarme, retorno se piora clínica ou neurológica, orientação familiar sobre riscos da intoxicação alcoólica e prescrição conforme necessidade clínica.',
                ],
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Thornton PS, Stanley CA, De Leon DD, et al.; Pediatric Endocrine Society. Recommendations from the Pediatric Endocrine Society for Evaluation and Management of Persistent Hypoglycemia in Neonates, Infants, and Children. J Pediatr. 2015;167(2):238–245.',
      'Morgan DL, Durso MH, Rich BK, Kurt TL. Severe ethanol intoxication in an adolescent. Am J Emerg Med. 1995;13(4):416–418.',
      'Mirijello A, Sestito L, Antonelli M, Gasbarrini A, Addolorato G. Identification and management of acute alcohol intoxication. Eur J Intern Med. 2023;108:1–8.',
    ],
  },
};

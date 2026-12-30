// Protocolos Clínicos Pediátricos — Endocrinologia, Gastroenterologia e Nefrologia
// Fonte: Hospital Israelita Albert Einstein (SBIBAE) — Guias do Episódio de Cuidado

export const PROTOCOLS_DATA = {
  'cetoacidose-diabetica': {
    id: 'cetoacidose-diabetica',
    title: 'Cetoacidose Diabética em Pediatria',
    subtitle: 'Diagnóstico, fluidoterapia, insulinoterapia, manejo eletrolítico e transição para esquema basal-bolus',
    icon: '🩸',
    especialidade: 'Endocrinologia',
    color: 'red',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Out/2024',
    shortcut: {
      label: 'Hidratação Venosa',
      desc: 'Cálculo de manutenção e volumes',
      path: '/hidratacao',
    },
    intro: [
      'A cetoacidose diabética (CAD) é um distúrbio metabólico agudo grave que leva frequentemente a readmissões nos serviços de emergência pediátricos. Decorre da deficiência absoluta ou relativa de insulina associada ao aumento de hormônios contrarreguladores (catecolaminas, glucagon, cortisol e GH), gerando catabolismo com glicogenólise, proteólise, lipólise e gliconeogênese, redução da captação periférica de glicose, hiperglicemia, glicosúria, diurese osmótica, desidratação com perda de eletrólitos, hiperosmolalidade, cetogênese e acidose metabólica.',
      'Ocorre principalmente em portadores de **DM1** (destruição autoimune das células β das ilhotas de Langerhans) sem tratamento, mas também pode ocorrer na **DM2** (secreção ou ação prejudicada da insulina) mal controlada, ou em ambas diante de estresse metabólico. O desencadeante mais frequente é **infecção**, principalmente urinária ou gastrointestinal.',
    ],
    sections: [
      {
        title: '1. Manifestações Clínicas, Diagnóstico e Diferenciais',
        color: 'red',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Sinais Iniciais',
                tone: 'amber',
                items: [
                  'Náuseas e vômitos',
                  'Anorexia',
                  'Dor abdominal',
                  'Adinamia',
                  'Desidratação',
                ],
              },
              {
                title: 'Evolução e Gravidade',
                tone: 'red',
                items: [
                  'Taquipneia ou respiração de Kussmaul',
                  'Dor abdominal persistente',
                  'Confusão mental e sonolência',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Critérios Diagnósticos Laboratoriais de CAD',
            items: [
              { label: 'Hiperglicemia', text: 'Glicemia > 200 mg/dL (ou 11 mmol/L)' },
              { label: 'Acidose metabólica', text: 'pH < 7,3 **ou** bicarbonato (HCO₃⁻) < 18 mmol/L' },
              { label: 'Cetose', text: 'Cetonemia ≥ 3,0 mmol/L **ou** cetonúria ≥ 2+' },
            ],
          },
          {
            type: 'subheading',
            text: 'Diagnósticos Diferenciais',
          },
          {
            type: 'list',
            items: [
              'Coma hiperosmolar hiperglicêmico não cetótico',
              'Acidose lática',
              'Intoxicação por salicilato, metanol, etanol, ferro e cianetos',
              'Erro inato do metabolismo',
            ],
          },
        ],
      },
      {
        title: '2. Suporte Inicial e Monitorização Laboratorial',
        color: 'amber',
        icon: 'activity',
        blocks: [
          {
            type: 'list',
            items: [
              'Seguir as diretrizes do **PALS (AHA)**: monitorização contínua, oxigenioterapia se necessária e obtenção de acesso venoso.',
              'Realizar avaliação neurológica (**Escala de Coma de Glasgow**) e avaliação cuidadosa dos sinais de desidratação.',
              'Visar **transferência para a UTI**.',
            ],
          },
          {
            type: 'table',
            color: 'amber',
            caption: 'Coleta e Frequência de Exames Laboratoriais',
            headers: ['Exame', 'Frequência'],
            rows: [
              ['Glicemia capilar', 'De 1/1h'],
              [
                'Glicemia sérica, gasometria venosa e eletrólitos (Na, K, P, Cl, Ca iônico, Mg)',
                'Admissão e de 3/3h (considerar de 2/2h conforme gravidade, distúrbios eletrolíticos e fluxograma)',
              ],
              ['Hemograma completo (HMG)', 'Admissão'],
              ['Ureia, creatinina e hematócrito', 'Admissão e de 6/6h'],
              ['Cetonúria', 'Admissão e 1 vez ao dia'],
              ['Rastreio infeccioso', 'Admissão, conforme sintomas'],
            ],
          },
        ],
      },
      {
        title: '3. Fluidoterapia',
        color: 'blue',
        icon: 'droplets',
        blocks: [
          {
            type: 'steps',
            title: 'Fases da Hidratação na CAD',
            steps: [
              {
                step: '1ª Fase',
                label: 'Ressuscitação Volêmica (SF 0,9% ou Ringer Lactato)',
                tone: 'red',
                items: [
                  {
                    label: 'Choque hipovolêmico / instabilidade hemodinâmica',
                    text: 'Solução cristaloide **20 mL/kg em 15–20 minutos**.',
                  },
                  {
                    label: 'Desidratação sem choque',
                    text: 'Solução cristaloide **10–20 mL/kg em 20–30 minutos**.',
                  },
                  {
                    label: 'Sem instabilidade e sem sinais de desidratação',
                    text: 'Prosseguir diretamente para a 2ª fase (manutenção + reposição de perdas).',
                  },
                ],
              },
              {
                step: '2ª Fase',
                label: 'Manutenção + Reposição de Déficits (em 24 horas)',
                tone: 'blue',
                items: [
                  'Após a ressuscitação volêmica, repor o déficit hídrico gerado na CAD ao longo de **24 horas**.',
                  {
                    label: 'Oferta hídrica (OH) inicial',
                    text: 'Sugestão de **120 mL/kcal** com sódio a **100 mEq/L** (fluxograma: Holliday + 7% do peso corporal; Na **75–145 mEq/L**; K **30–40 mEq/L**).',
                  },
                  {
                    label: 'Adição de glicose',
                    text: 'Quando a glicemia atingir **≤ 250 mg/dL**, adicionar **SG 5%** à hidratação venosa para evitar queda muito rápida da glicemia.',
                  },
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'blue',
            title: 'Solução Isotônica vs. Hipotônica e Osmolaridade Plasmática',
            text: 'A escolha entre solução isotônica e hipotônica depende do julgamento clínico, do estado de hidratação, do sódio sérico e da osmolaridade plasmática: **Osm = 2 × Na + (glicose / 18)** (na CAD, geralmente aumentada entre **300 e 350 mOsm/L**). O esquema inicial deve ser individualizado conforme a evolução laboratorial.',
          },
        ],
      },
      {
        title: '4. Insulinoterapia Endovenosa Contínua',
        color: 'purple',
        icon: 'pill',
        blocks: [
          {
            type: 'steps',
            title: 'Protocolo de Infusão Contínua de Insulina Regular',
            steps: [
              {
                step: '1',
                label: 'Momento de Início',
                tone: 'purple',
                text: 'Iniciar na **2ª hora de atendimento** (após ressuscitação volêmica inicial e verificação do potássio sérico).',
              },
              {
                step: '2',
                label: 'Diluição Padrão e Preparo da Via',
                tone: 'indigo',
                items: [
                  'Diluição padrão: **100 UI de insulina regular em 100 mL de SF 0,9%** (1 UI/mL).',
                  'Administrar idealmente em **via venosa exclusiva**.',
                  '**Saturar o equipo** antes de iniciar a infusão.',
                ],
              },
              {
                step: '3',
                label: 'Dose e Titulação',
                tone: 'blue',
                items: [
                  'Dose padrão: **0,1 UI/kg/h EV em BIC** (fluxograma contempla faixa de **0,1–0,15 UI/kg/h**), titulada conforme a velocidade de queda da glicemia.',
                  'Quando a glicemia atingir **≤ 250 mg/dL**, adicionar **SG 5%** na hidratação venosa para evitar queda muito rápida da glicemia.',
                ],
              },
              {
                step: '4',
                label: 'Duração',
                tone: 'green',
                text: 'Manter a infusão contínua até a resolução da CAD (**pH > 7,30 E bicarbonato sérico > 18 mmol/L**).',
              },
            ],
          },
        ],
      },
      {
        title: '5. Reposição de Eletrólitos e Bicarbonato',
        color: 'orange',
        icon: 'zap',
        blocks: [
          {
            type: 'table',
            color: 'orange',
            caption: 'Manejo do Potássio Sérico (K⁺)',
            headers: ['Potássio Sérico (mEq/L)', 'Conduta'],
            rows: [
              ['K < 3,5', 'Reposição de potássio **antes do início da insulina**'],
              ['3,5 ≤ K ≤ 5,5', 'Reposição de K no soro a **40 mEq/L** juntamente com o início da insulina'],
              ['5,5 ≤ K ≤ 6,5', 'Reposição de K no soro **após a primeira diurese**'],
              ['K > 6,5', '**Não realizar reposição** até a próxima coleta de exames'],
            ],
          },
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                title: 'Potássio',
                tone: 'amber',
                text: 'Recomenda-se a reposição na forma de **fosfato de potássio** (faixa de 30–40 mEq/L na solução de manutenção).',
              },
              {
                title: 'Fósforo',
                tone: 'blue',
                text: 'Idealmente deve ser reposto juntamente com o potássio, na forma de **fosfato de potássio**.',
              },
              {
                title: 'Bicarbonato',
                tone: 'red',
                text: '**Não recomendado**, a menos que **pH < 6,9 com comprometimento hemodinâmico**.',
              },
            ],
          },
        ],
      },
      {
        title: '6. Resolução da CAD e Transição para Esquema Basal-Bolus',
        color: 'green',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Fluxo de Transição da Insulina EV para Subcutânea',
            steps: [
              {
                step: '1',
                label: 'Critério para Pausar o Protocolo EV',
                tone: 'green',
                text: 'Confirmar resolução da acidose: **pH > 7,30 E HCO₃⁻ > 18 mmol/L**.',
              },
              {
                step: '2',
                label: 'Sobreposição com Insulina Subcutânea',
                tone: 'teal',
                text: 'Administrar **insulina regular SC (0,1 UI/kg) 1 hora antes** de interromper a infusão contínua de insulina endovenosa.',
              },
              {
                step: '3',
                label: 'Iniciar Esquema Basal-Bolus',
                tone: 'blue',
                text: 'Dose total diária de insulina: **0,8 a 1 UI/kg/dia**, dividida em:',
                items: [
                  {
                    label: '60% em insulina de ação longa (basal)',
                    text: 'NPH (2/3 pela manhã + 1/3 à noite), Glargina (Lantus) 1x/dia ou Detemir 1x/dia.',
                  },
                  {
                    label: '40% em insulina de ação rápida ou ultrarrápida (bolus)',
                    text: 'Regular, Lispro, Asparte ou Glulisina.',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Glaser N, Fritsch M, Priyambada L, Rewers A, Cherubini V, Estrada S, Wolfsdorf J, Codner E. ISPAD Clinical Practice Consensus Guidelines 2022: Diabetic ketoacidosis and hyperglycemic hyperosmolar state.',
      'Cashen K, Petersen T. Diabetic Ketoacidosis. Pediatrics in Review. 2019;40(8).',
      'Wolfsdorf JI, Glaser N, Agus M, Fritsch M, Hanas R, Rewers A, et al. Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State: A Consensus Statement from the International Society for Pediatric and Adolescent Diabetes. Pediatric Diabetes. 2018.',
      'Kuppermann N, Ghetti S, Schunk JE, Stoner MJ, Rewers A, McManemy JK, et al. Clinical Trial of Fluid Infusion Rates for Pediatric Diabetic Ketoacidosis. N Engl J Med. 2018;378(24):2275–2287.',
    ],
  },

  'hiperglicemia-criticamente-enfermas': {
    id: 'hiperglicemia-criticamente-enfermas',
    title: 'Hiperglicemia e Controle Glicêmico em Crianças Criticamente Enfermas',
    subtitle: 'Estratificação de risco de disglicemias, monitorização, insulinoterapia intermitente e infusão contínua em UTI Pediátrica',
    icon: '📈',
    especialidade: 'Endocrinologia',
    color: 'amber',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Jun/2025',
    shortcut: {
      label: 'Drogas na Emergência',
      desc: 'Infusão contínua e UTI pediátrica',
      path: '/drogas-emergencia',
    },
    intro:
      'A hiperglicemia em pacientes pediátricos críticos está associada a maior morbimortalidade e gravidade clínica. Fisiopatologicamente, pode desencadear glicosúria, diurese osmótica, prejuízo da função imunológica e da cicatrização, além de poder estar associada à ocorrência de hemorragia intracraniana.',
    sections: [
      {
        title: '1. Critérios Diagnósticos',
        color: 'amber',
        icon: 'clipboard',
        blocks: [
          {
            type: 'kv',
            items: [
              { key: 'Normoglicemia', value: '70 – 125 mg/dL' },
              { key: 'Hiperglicemia', value: 'Glicemia de jejum ≥ 126 mg/dL' },
              {
                key: 'Hiperglicemia com necessidade de intervenção*',
                value: 'Glicemia (jejum ou pós-prandial) **> 180 mg/dL**',
              },
              {
                key: 'Acionamento do protocolo de insulinoterapia',
                value: '**2 medidas consecutivas** de glicemia **> 180 mg/dL** (com intervalo > 30 minutos)',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'slate',
            text: '*Paciente com internação eletiva ou jejum para procedimentos: **individualizar** conduta.',
          },
        ],
      },
      {
        title: '2. Investigação Diagnóstica e Monitorização Glicêmica',
        color: 'blue',
        icon: 'activity',
        blocks: [
          {
            type: 'text',
            content:
              'A padronização da monitorização da glicemia capilar nas primeiras 24 horas baseia-se nos fatores de risco para ocorrência de disglicemias:',
          },
          {
            type: 'table',
            color: 'blue',
            caption: 'Tabela 1 — Orientações para Monitorização de Glicemia Capilar',
            headers: ['Categoria de Risco', 'Fatores de Risco para Disglicemias', 'Monitorização'],
            rows: [
              [
                'Alto risco',
                '• Jejum / soro de manutenção exclusivo*\n• Uso de nutrição parenteral\n• Uso de drogas vasoativas\n• Pós-operatório imediato de cirurgia cardíaca\n• ECMO\n• Hipotermia terapêutica\n• Antecedentes de hipoglicemia ou hiperglicemia\n• Uso de pulsoterapia com corticoide\n• Uso de broncodilatadores endovenosos\n• Outros medicamentos que alterem o metabolismo da glicose',
                'Monitorização glicêmica **a cada 6h** nas primeiras 24h',
              ],
              [
                'Risco intermediário',
                '• Soro de manutenção complementar\n• Restrição do aporte calórico da dieta enteral\n• Diálise peritoneal\n• Uso de quimioterápicos\n• Corticoterapia em doses altas',
                'Monitorização glicêmica **a cada 8h** nas primeiras 24h',
              ],
              [
                'Baixo risco',
                '• Ventilação mecânica invasiva\n• Hemodiálise\n• Uso de diuréticos ou betabloqueadores\n• Outros casos não previstos acima',
                '**Individualizar** necessidade de monitorização glicêmica',
              ],
            ],
            note: '*Paciente com internação eletiva ou jejum para procedimentos: individualizar. Após as primeiras 24 horas, definir a frequência conforme os resultados das glicemias medidas e o julgamento clínico do médico assistente.',
          },
        ],
      },
      {
        title: '3. Fluxograma de Tratamento da Hiperglicemia',
        color: 'orange',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Escalonamento Terapêutico',
            steps: [
              {
                step: '1',
                label: 'Critério de Entrada',
                tone: 'amber',
                text: 'Glicemia **> 180 mg/dL em 2 medidas consecutivas** com intervalo **> 30 minutos**.',
              },
              {
                step: '2',
                label: 'Minimizar Uso de Soluções Contendo Glicose',
                tone: 'blue',
                items: [
                  'Reduzir a velocidade de infusão de glicose (**VIG**) do soro de manutenção basal (SMB).',
                  'Substituir soro glicosado (SG) por soro fisiológico (SF) na diluição de drogas, se possível (consultar compatibilidade com a equipe de farmácia clínica).',
                ],
              },
              {
                step: '3',
                label: 'Insulinoterapia Intermitente (se glicemias > 180 mg/dL por > 12h)',
                tone: 'orange',
                items: [
                  '**Insulina regular 0,1 UI/kg/dose EV** (ou **SC** na ausência de acesso venoso periférico — AVP).',
                  'Realizar **glicemia capilar 2h após a dose**.',
                  'Manter **controle de glicemia a cada 4h**.',
                ],
              },
              {
                step: '4',
                label: 'Insulinoterapia Contínua (se glicemias > 180 mg/dL por 24h após início da intermitente)',
                tone: 'red',
                text: 'Iniciar o protocolo de **Insulinoterapia Contínua em UTI Pediátrica** descrito na seção seguinte.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Manejo de Hipoglicemia Durante a Insulinoterapia Intermitente',
            items: [
              {
                label: 'Paciente assintomático e estável',
                text: 'Oferecer dieta VO ou por sonda (VS) e aumentar a VIG do SMB.',
              },
              {
                label: 'Hipoglicemia grave / sintomas neurológicos agudos',
                text: 'Administrar **5 mL/kg de SG 10%** (se AVP) **ou 2 mL/kg de SG 25%** (se cateter venoso central — CVC).',
              },
            ],
          },
        ],
      },
      {
        title: '4. Insulinoterapia Contínua — UTI Pediátrica',
        color: 'red',
        icon: 'pill',
        blocks: [
          {
            type: 'kv',
            items: [
              {
                key: 'Diluição padrão da solução',
                value: '**99 mL de SF 0,9% + 1 mL de insulina regular** (concentração: **1 UI/mL**)',
              },
              {
                key: 'Controle de glicemia*',
                value: '**A cada 2 horas** (*sérica ou capilar nos pacientes sem distúrbio de perfusão grave)',
              },
              {
                key: 'Velocidade inicial (glicemia 180–300 mg/dL)',
                value: '**0,05 mL/kg/h** (0,05 UI/kg/h)',
              },
              {
                key: 'Velocidade inicial (glicemia > 300 mg/dL)',
                value: '**0,1 mL/kg/h** (0,1 UI/kg/h)',
              },
            ],
          },
          {
            type: 'table',
            color: 'red',
            caption: 'Ajuste de Velocidade da Infusão Contínua de Insulina',
            headers: ['Glicemia Atual', 'Variação / Queda Glicêmica', 'Ajuste da Velocidade de Infusão'],
            rows: [
              ['> 180 mg/dL', 'Queda < 20 mg/dL', 'Aumentar velocidade em **0,1 mL/kg/h**'],
              ['> 180 mg/dL', 'Queda de 20–40 mg/dL', 'Manter infusão'],
              ['> 180 mg/dL', 'Queda > 40 mg/dL', 'Diminuir **25%** da velocidade de infusão'],
              ['140–180 mg/dL', 'Queda < 20 mg/dL', 'Aumentar velocidade em **0,05 mL/kg/h**'],
              ['140–180 mg/dL', 'Queda de 20–40 mg/dL', 'Manter infusão'],
              ['140–180 mg/dL', 'Queda > 40 mg/dL', 'Diminuir **50%** da velocidade de infusão'],
              ['100–140 mg/dL', 'Qualquer variação', 'Reduzir a velocidade de infusão em **50%**'],
              ['< 100 mg/dL', 'Qualquer variação', '**Desligar a bomba imediatamente**'],
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Se Hipoglicemia (dextro < 70 mg/dL) Durante Infusão Contínua',
            items: [
              '**Pausar infusão de insulina** imediatamente.',
              'Administrar **5 mL/kg de SG 10%** (se AVP) **ou 2 mL/kg de SG 25%** (se CVC).',
            ],
          },
        ],
      },
    ],
    references: [
      'Zhang Y, Faramand A. Tight glycemic control in critically ill pediatric patients: A systematic review and meta-analysis. Crit Care. 2018;22.',
      'Irving SY, Krinsley JS, Lanspa MJ, Long MT, Nagpal D, Preiser JC, Srinivasan V, Umpierrez GE, Jacobi J. Society of Critical Care Medicine Guidelines on Glycemic Control for Critically Ill Children and Adults 2024. Crit Care Med. 2024;52(4):e161–e181.',
      'Kandil SB, Miksa M, Faustino EVS. Control of serum glucose concentration in critical illness. Curr Opin Pediatr. 2013;25:297–303.',
    ],
  },

  hipoglicemia: {
    id: 'hipoglicemia',
    title: 'Hipoglicemia em Crianças',
    subtitle: 'Suspeita clínica, amostra crítica, correção oral e endovenosa, manutenção e casos refratários',
    icon: '📉',
    especialidade: 'Endocrinologia',
    color: 'blue',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Set/2024',
    shortcut: {
      label: 'Drogas na Emergência',
      desc: 'Glicose hipertônica e emergência pediátrica',
      path: '/drogas-emergencia',
    },
    intro: [
      'Define-se hipoglicemia após os **3 dias de vida** como glicemia **< 70 mg/dL**. Na faixa etária pediátrica, assume grande relevância por poder desencadear deterioração clínica de outras condições, convulsões e, eventualmente, parada cardiorrespiratória.',
      'Na infância, ocorre principalmente associada a perdas (êmese ou doença diarreica aguda) e doenças infectocontagiosas, merecendo especial atenção na **sepse** devido à elevada demanda metabólica. Outros diagnósticos diferenciais etiológicos incluem deficiência de hormônios hipofisários, insuficiência adrenal, hiperinsulinismo, glicogenoses e causas exógenas (intoxicação por sulfonilureia, insulina etc.).',
    ],
    sections: [
      {
        title: '1. Suspeita Clínica',
        color: 'blue',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'text',
            content:
              'Os sintomas são majoritariamente inespecíficos, sobretudo na faixa neonatal, exigindo elevado índice de suspeição. Investigar hipoglicemia em:\n1) **Qualquer paciente com letargia ou rebaixamento agudo do nível de consciência**;\n2) **Pacientes com redução de ingesta alimentar e/ou perdas** associados a qualquer um dos achados abaixo:',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Neonatos e Lactentes',
                tone: 'blue',
                items: [
                  'Irritabilidade',
                  'Letargia',
                  'Tremores',
                  'Hipotermia',
                  'Hipotonia',
                  'Taquipneia',
                  'Cianose',
                  'Apneia',
                  'Convulsões',
                ],
              },
              {
                title: 'Crianças e Adolescentes',
                tone: 'indigo',
                items: [
                  'Sudorese, taquicardia e palpitações',
                  'Tremores e inquietação',
                  'Fome, parestesia e palidez',
                  'Irritabilidade, confusão mental e comportamento inabitual',
                  'Fraqueza e convulsões',
                  'Ocasionalmente, déficits focais transitórios',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '2. Diagnóstico Etiológico e Amostra Crítica',
        color: 'purple',
        icon: 'clipboard',
        blocks: [
          {
            type: 'text',
            content:
              'Muitas vezes não é necessária investigação adicional além da constatação da hipoglicemia. Contudo, **ampliar investigação etiológica** (suspeita de doença endócrina ou metabólica de base) nas seguintes situações:',
          },
          {
            type: 'list',
            items: [
              'Hipoglicemia sem desencadeante evidente pela história clínica',
              'Refratariedade ao tratamento ou remissão sem motivo aparente',
              'História de retardo do crescimento ou baixo ganho ponderal',
              'História de hipoglicemias prévias recorrentes',
              'Malformações',
              'Hepatomegalia',
              'Hiperpigmentação',
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Atenção a Causas Externas',
            text: 'Considerar sempre a possibilidade de hipoglicemia por causa externa, como **intoxicação por sulfonilureia ou insulina**.',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Exames Obrigatórios (Amostra Crítica)',
                tone: 'purple',
                items: [
                  '**Glicemia sérica** (prioritário)',
                  '**Lactato venoso*** (prioritário — coleta sem garroteamento)',
                  '**Urina I** (prioritário — avaliar cetonúria na 1ª amostra após o episódio)',
                  'Gasometria venosa',
                ],
              },
              {
                title: 'Outros Exames (conforme disponibilidade e suspeita)',
                tone: 'slate',
                items: [
                  '**Insulina** (prioritário) e Peptídeo-C',
                  '**Cortisol** (prioritário) e ACTH',
                  '**GH** (prioritário)',
                  'Amônia** (manter no gelo e minimizar tempo de transporte)',
                  'Betahidroxibutirato e ácidos graxos livres',
                  'Perfil de acilcarnitinas e pesquisa de ácidos orgânicos urinários',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'blue',
            text: 'Coletar os exames séricos idealmente **antes do tratamento**, contanto que **não implique atraso na correção da hipoglicemia**. A coleta urinária deve ser feita na primeira amostra após o episódio.\n*Lactato: sem garroteamento. **Amônia: manter amostra no gelo até chegada ao laboratório.',
          },
        ],
      },
      {
        title: '3. Tratamento Imediato (Correção Oral e Endovenosa)',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'text',
            content:
              'A escolha da via de tratamento imediato depende da capacidade de aceitação por via oral (nível de consciência, controle de êmese e padrão respiratório).',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Correção Via Oral (preferencial se consciente, eupneico e sem contraindicações)',
                badge: '~0,3 g/kg (10–20 g)',
                tone: 'green',
                items: [
                  'Suco de fruta adoçado (~12 g de carboidrato em 120 mL)',
                  'Gli-instan (sachê com 15 g de carboidrato, se disponível)',
                  'Glicose gel 40% (400 mg/mL — dose **0,5 mL/kg**)',
                ],
              },
              {
                title: 'Correção Endovenosa (rebaixamento do sensório, contraindicação ou refratariedade à VO)',
                badge: 'Bolus EV',
                tone: 'red',
                items: [
                  { label: 'Neonatos', text: '**2 mL/kg** de glicose **10%**' },
                  { label: 'Lactentes / crianças', text: '**2 mL/kg** de glicose **25%**' },
                  { label: 'Adolescentes', text: '**1 mL/kg** de glicose **50%** (dose máxima: **50 mL**)' },
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Reavaliação em 15 Minutos',
            text: 'Após qualquer intervenção corretiva, reavaliar a glicemia capilar em **15 minutos**. Caso não haja reversão da hipoglicemia, repetir a correção VO ou realizar correção endovenosa (se houver acesso venoso); se já foi administrado bolus EV, repetir EV.',
          },
        ],
      },
      {
        title: '4. Manutenção Endovenosa e Casos Refratários',
        color: 'amber',
        icon: 'droplets',
        blocks: [
          {
            type: 'text',
            content:
              'Após normalização da glicemia, garantir aporte contínuo de glicose endovenosa, salvo quando a causa tiver sido completamente revertida (ex.: cessação de náuseas com plena aceitação por via oral).',
          },
          {
            type: 'table',
            color: 'blue',
            caption: 'Soro de Manutenção Endovenoso Após Normalização Glicêmica',
            headers: ['Faixa Etária', 'Prescrição de Manutenção'],
            rows: [
              [
                'Neonatos (a partir de 72h de vida)',
                'Soro de manutenção basal (SMB) com VIG de **4 mL/kg/h** (+ 2–3 mmol/kg/dia de NaCl e KCl, conforme fluxograma)',
              ],
              [
                'Lactentes',
                'Soro de manutenção com **glicose 10% (SG 10%)**, visando taxa de infusão de glicose de **5 a 6 mg/kg/min**',
              ],
              [
                'Crianças e adolescentes',
                'Soro de manutenção com **glicose 5% (SG 5%)** — ponderar **SG 10%** se novos episódios durante a infusão — visando taxa de infusão de glicose de **2 a 3 mg/kg/min**',
              ],
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Casos Refratários ou Impossibilidade de Acesso Venoso — Glucagon',
            items: [
              {
                label: 'Indicação',
                text: 'Pacientes refratários à segunda administração de glicose em bolus ou em que não seja possível estabelecer acesso endovenoso.',
              },
              {
                label: 'Dose',
                text: '**0,5 mg** (peso < 25 kg) ou **1 mg** (peso > 25 kg), **SC ou IM**.',
              },
              {
                label: 'Limitação importante',
                text: 'Eficaz apenas em hipoglicemias induzidas por insulina com reserva hepática de glicogênio mobilizável. **Não é eficaz** em glicogenose hepática, insuficiência adrenal ou doença hepática avançada com esgotamento das reservas de glicogênio.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'purple',
            title: 'Suspeita de Insuficiência Adrenal — Hidrocortisona',
            items: [
              'Administrar **Hidrocortisona 50–100 mg/m² em bolus, EV ou IM**.',
              'Cálculo da superfície corpórea: **SC (m²) = [Peso (kg) × 4 + 7] ÷ [90 + Peso (kg)]**.',
            ],
          },
        ],
      },
      {
        title: '5. Fluxograma de Atendimento',
        color: 'teal',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Algoritmo da Hipoglicemia no Departamento de Emergência',
            steps: [
              {
                step: '1',
                label: 'Identificação e Causa',
                tone: 'blue',
                text: 'Glicemia capilar **< 70 mg/dL** (a partir do 3º dia de vida). Avaliar se há causa bem definida: se **NÃO**, coletar **amostra crítica** sem atrasar a correção.',
              },
              {
                step: '2',
                label: 'Definição da Via de Correção',
                tone: 'green',
                text: 'Via oral viável (paciente consciente e eupneico)? Se **SIM**, corrigir VO (~0,3 g/kg; 10–20 g). Se **NÃO**, corrigir EV conforme faixa etária.',
              },
              {
                step: '3',
                label: 'Reavaliação em 15 Minutos',
                tone: 'amber',
                text: 'Checar glicemia capilar após 15 min. Se falha da VO → passar para **correção EV**. Se falha da EV → **repetir bolus EV**.',
              },
              {
                step: '4',
                label: 'Refratariedade ou Suspeita Específica',
                tone: 'red',
                items: [
                  'Refratariedade à 2ª dose EV ou impossibilidade de acesso venoso → **Glucagon 0,5 mg (< 25 kg) ou 1 mg (> 25 kg) SC/IM**.',
                  'Suspeita de insuficiência adrenal → **Hidrocortisona 50–100 mg/m² EV ou IM**.',
                ],
              },
              {
                step: '5',
                label: 'Manutenção Pós-Resolução',
                tone: 'teal',
                text: 'Iniciar soro de manutenção conforme faixa etária (neonatos: SMB VIG 4 mL/kg/h + 2–3 mmol/kg/dia NaCl e KCl; lactentes: SMB com SG 10%; crianças/adolescentes: SMB com SG 5% ou 10%), salvo se causa totalmente revertida com plena aceitação oral.',
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Thornton PS, Stanley CA, De Leon DD, et al.; Pediatric Endocrine Society. Recommendations from the Pediatric Endocrine Society for Evaluation and Management of Persistent Hypoglycemia in Neonates, Infants, and Children. J Pediatr. 2015;167(2):238–245.',
      'Imad H, Zelano J, Kumlien E. Hypoglycemia and risk of seizures: a retrospective cross-sectional study. Seizure. 2015;25:147–149.',
      'American Heart Association. Pediatric Advanced Life Support (PALS) Provider Manual. Dallas, TX: AHA; 2020.',
      'Bennish ML, Azad AK, Rahman O, Phillips RE. Hypoglycemia during diarrhea in childhood. Prevalence, pathophysiology, and outcome. N Engl J Med. 1990;322(19):1357–1363.',
      'UpToDate. Approach to Hypoglycemia in Infants and Children. Acessado em 24/07/2023.',
      'Wackernagel D, Gustafsson A, Edstedt Bonamy AK, et al. Swedish national guideline for prevention and treatment of neonatal hypoglycaemia in newborn infants with gestational age ≥ 35 weeks. Acta Paediatr. 2020;109(1):31–44.',
    ],
  },

  'ingestao-corpo-estranho': {
    id: 'ingestao-corpo-estranho',
    title: 'Ingestão de Corpo Estranho',
    subtitle: 'Avaliação no pronto-socorro, estratificação por tipo e localização, algoritmos para bateria e não-bateria',
    icon: '🧲',
    especialidade: 'Gastroenterologia',
    color: 'orange',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 2 · Mar/2024',
    intro: [
      'A maioria dos casos de ingestão de corpo estranho (CE) ocorre entre **6 meses e 6 anos**, geralmente com objetos domésticos (moedas, brinquedos, joias, ímãs e baterias). Em cerca de **80% dos casos**, não será necessária intervenção maior e o objeto será eliminado espontaneamente.',
      'Os CEs são classificados conforme sua **origem** (verdadeiros ou falsos/alimentares), **conformação** (rombos, pontiagudos, longos, bolo alimentar e outros) e **radiodensidade** (radiopacos ou radiotransparentes). A conduta depende do tipo de CE ingerido, dos sintomas associados e do local de impactação.',
    ],
    sections: [
      {
        title: '1. Avaliação Inicial e Exames no Pronto-Socorro',
        color: 'orange',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'text',
            content:
              '**Anamnese:** detalhar tipo/formato do objeto, horário da ingestão e tempo de jejum. Em crianças menores ou com déficit neurológico (em que o evento pode não ter sido presenciado), atentar para os seguintes sinais e sintomas:',
          },
          {
            type: 'list',
            items: [
              'Engasgo, recusa alimentar e vômitos',
              'Sialorreia e sangue na saliva',
              'Odinofagia, disfagia e sensação de "impactação alimentar"',
              'Dificuldade respiratória e dor torácica',
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Exame Físico Prioritário',
            items: [
              'Avaliar imediatamente a permeabilidade da **via aérea**.',
              'Pesquisar sinais de **perfuração esofágica**: crepitação em região cervical e tórax (**enfisema subcutâneo**).',
            ],
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Radiografia (objetos radiopacos)',
                tone: 'blue',
                items: [
                  'Incidências: **AP e perfil de pescoço**, **AP e perfil de tórax** e **abdome supino**.',
                  '**Sinal do halo:** achado típico de **baterias**, útil na diferenciação em relação às moedas.',
                ],
              },
              {
                title: 'Endoscopia Digestiva Alta (EDA)',
                tone: 'orange',
                items: [
                  'Método diagnóstico e terapêutico.',
                  '**Emergência:** até 6h (preferencialmente **≤ 2h**).',
                  '**Urgência:** até **24h** (indicações conforme Tabela 1).',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '2. Conduta por Tipo de Objeto, Localização e Sintomas',
        color: 'blue',
        icon: 'clipboard',
        blocks: [
          {
            type: 'table',
            color: 'blue',
            caption: 'Tabela 1 — Conduta Conforme Tipo de Corpo Estranho, Localização e Sintomas',
            headers: ['Tipo / Apresentação', 'Esôfago', 'Estômago / Duodeno', 'Abaixo do Duodeno'],
            rows: [
              [
                'Rombos — Sintomáticos',
                'EDA em ≤ 24h',
                'EDA em ≤ 24h se ≥ 2,5 × 6 cm',
                'Expectante, a depender do tamanho',
              ],
              ['Rombos — Assintomáticos', 'EDA em ≤ 24h', 'Expectante', 'Expectante'],
              ['Moedas — Sintomáticos', 'EDA imediata (≤ 2h)', 'EDA em ≤ 24h', 'Expectante'],
              [
                'Moedas — Assintomáticos',
                'EDA em ≤ 24h',
                'Controle radiológico em 2–4 semanas se permanecer no estômago',
                'Expectante',
              ],
              [
                'Baterias — Sintomáticos',
                'EDA imediata',
                'EDA imediata se risco de impactação ou coingestão de ímã',
                'Retirada por colonoscopia ou cirurgia',
              ],
              [
                'Baterias — Assintomáticos',
                'EDA imediata',
                'EDA em ≤ 24h',
                'RX em 48h e em 10–14 dias; avaliar colonoscopia ou cirurgia se não progredir ou surgirem sintomas',
              ],
              ['Pontiagudos — Sintomáticos', 'EDA imediata', 'EDA imediata', 'Avaliação pela cirurgia'],
              [
                'Pontiagudos — Assintomáticos',
                'EDA imediata',
                'EDA imediata',
                'Monitorar internado; RX abdominal diário; solicitar cirurgia se não progredir em 72h ou surgirem sintomas',
              ],
              [
                'Ímãs — 1 único ímã',
                'EDA em ≤ 24h',
                'EDA em ≤ 24h',
                'Alta hospitalar e manter criança longe de objetos metálicos até eliminação nas fezes',
              ],
              [
                'Ímãs — 2 ou mais ímãs',
                'EDA em ≤ 24h',
                'EDA em ≤ 24h',
                'Observação clínica e radiológica; avaliação cirúrgica se não progredir espontaneamente',
              ],
              [
                'Bolo alimentar',
                'Obstrução total: EDA imediata.\nObstrução parcial (deglute saliva): EDA após 24h se sem clareamento espontâneo; biópsias e investigação de doenças esofágicas.',
                '—',
                '—',
              ],
            ],
          },
        ],
      },
      {
        title: '3. Algoritmo — Ingestão de Bateria',
        color: 'red',
        icon: 'alert',
        blocks: [
          {
            type: 'steps',
            title: 'Fluxo de Conduta na Ingestão Suspeita ou Presenciada de Bateria',
            steps: [
              {
                step: '1',
                label: 'Bateria no Esôfago — Paciente Estável vs. Instável',
                tone: 'red',
                items: [
                  {
                    label: 'Paciente estável (enquanto aguarda EDA imediata)',
                    text: '**Mel** 10 mL de 10/10 minutos, máximo 6 doses (**maiores de 1 ano**); **ou Sucralfato** 10 mL de 10/10 minutos, máximo 3 doses (**qualquer idade**).',
                  },
                  {
                    label: 'Paciente instável',
                    text: 'Remoção endoscópica em **centro cirúrgico**.',
                  },
                ],
              },
              {
                step: '2',
                label: 'Avaliação da Lesão Esofágica Durante e Após a EDA',
                tone: 'orange',
                items: [
                  'Se **perfuração esofágica presente**: considerar **broncoscopia** para avaliar lesão de via aérea.',
                  'Se **baixa suspeita de perfuração**: o endoscopista deve irrigar o esôfago com **50–150 mL de ácido acético 0,25% estéril** e aspirar o fluido em seguida.',
                  'Todo paciente com suspeita ou confirmação de perfuração esofágica deve permanecer **internado, em jejum, com protetor gástrico e antibioticoterapia**.',
                ],
              },
              {
                step: '3',
                label: 'Avaliação de Proximidade com Grandes Vasos',
                tone: 'red',
                items: [
                  'Se lesão próxima a grandes vasos: considerar **angio-TC ou RNM** para avaliar risco de lesão vascular.',
                  {
                    label: 'Presença de lesão próxima a vasos',
                    text: 'Solicitar avaliação cirúrgica, manter jejum e antibiótico, e considerar **RNM seriada** até regressão da lesão.',
                  },
                  {
                    label: 'Ausência de lesão próxima a vasos',
                    text: 'Realizar **esofagograma** para excluir perfuração e progredir dieta conforme tolerância.',
                  },
                  'Considerar repetir esofagograma para avaliar estenose esofágica. **Se hematêmese ou sangramento do TGI:** assumir **fístula aorto-entérica** e preparar **toracotomia de emergência**.',
                ],
              },
              {
                step: '4',
                label: 'Bateria Gástrica ou Abaixo do Piloro',
                tone: 'amber',
                items: [
                  {
                    label: 'Sintomático',
                    text: 'Avaliação endoscópica imediata e remoção da bateria do estômago.',
                  },
                  {
                    label: 'Assintomático',
                    text: 'Considerar observação ambulatorial apenas se: bateria **abaixo do duodeno**, sem histórico de doença esofágica, sem risco de coingestão de ímã, **maiores de 5 anos**, bateria **< 20 mm** e possibilidade de reavaliação. Repetir **RX em 2 a 4 dias** e considerar avaliação cirúrgica se não houver progressão.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        title: '4. Algoritmo — Corpo Estranho Não-Bateria',
        color: 'teal',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Conduta Conforme Localização e Características do Objeto',
            steps: [
              {
                step: '1',
                label: 'Localização no Esôfago',
                tone: 'red',
                items: [
                  { label: 'Objeto perfurante ou cortante', text: '**EDA de emergência (< 2h)**.' },
                  {
                    label: 'Objeto pequeno, não perfurocortante, não tóxico ou 1 único ímã (baixo risco)',
                    text: '**EDA de urgência (< 24h)**.',
                  },
                ],
              },
              {
                step: '2',
                label: 'Além do Esôfago — Baixo Risco (pequeno, não perfurocortante, não tóxico ou 1 único ímã)',
                tone: 'green',
                text: 'Observar as fezes. Controle radiológico em **2 a 4 semanas** apenas se permanecer no estômago.',
              },
              {
                step: '3',
                label: 'Além do Esôfago — Objeto Perfurocortante',
                tone: 'red',
                items: [
                  { label: 'Estômago', text: '**EDA de emergência**.' },
                  { label: 'Além do duodeno', text: '**Avaliação da cirurgia**.' },
                ],
              },
              {
                step: '4',
                label: 'Além do Esôfago — Objeto Grande (> 2,5 cm de diâmetro ou > 6 cm de comprimento)',
                tone: 'amber',
                items: [
                  { label: 'Estômago', text: '**EDA de urgência**.' },
                  {
                    label: 'Além do duodeno',
                    text: 'Acompanhamento radiográfico a cada **5–7 dias**. Considerar internação caso complicações ou não progressão do objeto.',
                  },
                ],
              },
              {
                step: '5',
                label: 'Além do Esôfago — Dois ou Mais Ímãs',
                tone: 'orange',
                items: [
                  { label: 'Estômago', text: '**EDA de urgência**.' },
                  {
                    label: 'Além do duodeno (assintomático)',
                    text: 'Seguimento radiológico e clínico a cada **6 horas**. Na ausência de progressão ou início de sintomas, solicitar avaliação do cirurgião.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        title: '5. Seguimento Pós-Atendimento e Pós-Endoscopia',
        color: 'green',
        icon: 'logout',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Pacientes Não Submetidos à EDA',
                tone: 'green',
                items: [
                  'Orientar **sinais de alarme**: sialorreia, dor abdominal, sangramento digestivo, náuseas, vômitos e febre.',
                  'Objetos radiopacos rombos: exame radiológico em **2–4 semanas** se permanecerem no estômago.',
                  'Objetos pequenos com baixo risco de complicação não precisam de seguimento radiográfico.',
                ],
              },
              {
                title: 'Pós-EDA — Objetos Não-Bateria',
                tone: 'teal',
                text: 'Uma vez removido o corpo estranho sem complicações durante o procedimento, orientar e alertar os responsáveis quanto aos **sinais de alarme**.',
              },
            ],
          },
          {
            type: 'table',
            color: 'red',
            caption: 'Seguimento Pós-EDA na Ingestão de Bateria (conforme grau de lesão mucosa)',
            headers: ['Achado Endoscópico', 'Conduta Pós-Procedimento'],
            rows: [
              ['Sem evidência de lesão de mucosa', 'Alta hospitalar.'],
              [
                'Qualquer grau de lesão',
                'Realizar **esofagograma e/ou angio-TC de tórax 1 a 2 dias** após a retirada da bateria.',
              ],
              [
                'Lesão de mucosa leve',
                'Internação, dieta líquida com progressão conforme aceitação, iniciar **IBP** e **EDA de controle em 3–4 semanas**.',
              ],
              [
                'Lesão de mucosa grave',
                'Internação, **dieta exclusiva por sonda**, iniciar antibiótico (**Ceftriaxona**) e **IBP**, e programar **EDA de controle em 3–4 semanas**.',
              ],
              [
                'Lesão com sinais de perfuração',
                'Avaliação pela equipe de cirurgia, **jejum**, antibioticoterapia (**Ceftriaxona**), repetir angio-TC de tórax ou RNM até cessar risco de lesão mais grave; **EDA de controle em 3–4 semanas**.',
              ],
            ],
          },
        ],
      },
    ],
    references: [
      'Kramer RE, et al. Management of Ingested Foreign Bodies in Children: A Clinical Report of the NASPGHAN Endoscopy Committee. J Pediatr Gastroenterol Nutr. 2015;60(4).',
      'Chirica M, et al. Esophageal Emergencies: WSES Guidelines. World J Emerg Surg. 2019;14:26.',
      'Fung BM, Sweetser S, Wong Kee Song LM, Tabibian JH. Foreign object ingestion and esophageal food impaction: An update and review on endoscopic management. World J Gastrointest Endosc. 2019;11(3):174–192.',
      'Gurevich Y, Sahn B, Weinstein T. Foreign body ingestion in pediatric patients. Curr Opin Pediatr. 2018;30:677–682.',
      'Sociedade Brasileira de Pediatria — Departamento Científico de Gastroenterologia. Manual de Ingestão de Corpo Estranho. 2022.',
      'Lerner DG, Brumbaugh D, Lightdale JR, Jatana KR, Jacobs IN, Mamula P. Mitigating Risks of Swallowed Button Batteries: New Strategies Before and After Removal. J Pediatr Gastroenterol Nutr. 2020;70(5):542–546.',
    ],
  },

  'dor-abdominal-aguda': {
    id: 'dor-abdominal-aguda',
    title: 'Dor Abdominal Aguda em Crianças e Adolescentes',
    subtitle: 'Avaliação no pronto-socorro, sinais de alerta, etiologias por idade, escore AIR e classificação APENDIC-RADS',
    icon: '🩺',
    especialidade: 'Gastroenterologia',
    color: 'teal',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 1 · Jan/2025',
    intro:
      'A dor abdominal é uma das queixas mais comuns no departamento de emergência pediátrico. O principal desafio assistencial consiste em identificar precocemente a parcela minoritária de crianças portadoras de condições potencialmente fatais que exigem intervenção cirúrgica ou clínica imediata.',
    sections: [
      {
        title: '1. Anamnese e Exame Físico',
        color: 'teal',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Anamnese (pontos indispensáveis)',
                tone: 'teal',
                items: [
                  'Idade, comorbidades, cirurgias prévias, medicações contínuas, febre, última refeição, hábito intestinal (diarreia ou constipação), náuseas/vômitos, disúria, anorexia, viagem recente e histórico familiar.',
                  'Atividade sexual, corrimento uretral ou vaginal e ciclo menstrual.',
                  'Características da dor: fatores de melhora/piora, tipo (contínua, cólica, aperto, facada), local de início e irradiação, intensidade (escala 0–10), duração e recorrência.',
                ],
              },
              {
                title: 'Exame Físico Completo',
                tone: 'blue',
                items: [
                  'Estado geral, nível de consciência, hidratação, sinais vitais, icterícia, oroscopia, otoscopia, hálito (cetônico/fecaloide), ausculta pulmonar e cardíaca, lesões cutâneas (ex.: púrpuras), hérnias, períneo e toque retal se indicado.',
                  'Abdome: inspeção, ausculta, palpação e percussão (cicatrizes, circulação colateral, massa palpável, distensão).',
                  'Pesquisar sinais de irritação peritoneal / abdome agudo inflamatório (**DB, Rovsing, Obturador, Giordano, Murphy**) e abdome agudo perfurativo (**Jobert**).',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '2. Sinais de Alerta e Diferenciais no Choque',
        color: 'red',
        icon: 'alert',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Tabela 1 — Sinais de Abdome Agudo Potencialmente Cirúrgico',
                tone: 'red',
                items: [
                  'Dor severa (considerar escore de dor, choro e fácies)',
                  'Dor aparente à palpação abdominal ou tentativa de "fuga" do exame físico',
                  'Paciente em posição antálgica',
                  'Dor referida ao movimento, deambulação ou tosse',
                  'Ausência de RHA ou ruídos metálicos',
                  'Defesa abdominal à palpação',
                  'Abdome em tábua',
                ],
              },
              {
                title: 'Tabela 1 — Sempre Investigar Quando Presentes',
                tone: 'amber',
                items: [
                  'Deterioração do estado geral',
                  'Dor de forte intensidade (especialmente se já medicada)',
                  'Vômitos biliosos ou fecaloides',
                  'Perda de eliminação de gases/fezes',
                  'Hematúria',
                  'Melena ou hematoquezia',
                  'Massa abdominal palpável',
                  'Timpanismo difuso e sinais de peritonite',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Pacientes com Choque — Diagnósticos Diferenciais Obrigatórios',
            text: 'Cetoacidose diabética, pneumonia complicada, pancreatite, hemorragia intra-abdominal, peritonite bacteriana espontânea (PBE) ou secundária (apendicite, invaginação, úlcera perfurada), urossepse, hemorragia gastrointestinal grave, gravidez ectópica rota, tromboembolismo pulmonar (TEP), dissecção aórtica, volvo, insuficiência adrenal e abuso.',
          },
        ],
      },
      {
        title: '3. Principais Causas por Faixa Etária (Tabela 2)',
        color: 'blue',
        icon: 'users',
        blocks: [
          {
            type: 'table',
            color: 'blue',
            caption: 'Etiologias Cirúrgicas e Clínicas por Faixa Etária',
            headers: ['Faixa Etária', 'Causas Cirúrgicas', 'Causas Clínicas'],
            rows: [
              [
                'Neonatal',
                'Enterocolite necrotizante, obstrução intestinal, má rotação / volvo',
                'Idiopática ou drogas que induzem perfuração intestinal (ex.: indometacina, esteroide), alergia à proteína do leite de vaca (APLV), abuso, aerofagia',
              ],
              [
                '1 mês – 2 anos',
                'Invaginação, hérnia encarcerada, obstrução intestinal, má rotação / volvo, doença de Hirschsprung',
                'PBE, refluxo gastroesofágico (RGE), abuso, ITU, gastroenterocolite aguda (GECA), pneumonia, constipação, intolerância à lactose',
              ],
              [
                '2 – 11 anos',
                'Apendicite, pancreatite, tumores abdominais, torção testicular, hérnia encarcerada, diverticulite de Meckel, síndrome da artéria mesentérica superior',
                'GECA, adenite mesentérica, PBE, cetoacidose diabética, tiflite, faringite, pielonefrite, pneumonia, púrpura de Henoch-Schönlein, SHU, hepatite, úlcera péptica, anemia falciforme, abuso, constipação, dor funcional, idiopática, fadiga muscular',
              ],
              [
                '12 – 19 anos',
                'Apendicite, pancreatite, gravidez ectópica, torção de omento, abscesso/hemorragia do psoas, torção testicular',
                'Adenite, ITU, cetoacidose diabética, doença inflamatória pélvica aguda (DIPA), gravidez, hepatite, doença de Crohn, cisto ovariano, anemia falciforme, úlcera péptica, abscesso tubo-ovariano, constipação, dismenorreia',
              ],
            ],
          },
        ],
      },
      {
        title: '4. Fluxograma Diagnóstico e Exames Complementares',
        color: 'indigo',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Fluxograma — Abdome Agudo no Departamento de Emergência',
            steps: [
              {
                step: '1',
                label: 'Pesquisar Sinais/Sintomas Sugestivos de Abdome Agudo Cirúrgico',
                tone: 'red',
                text: 'Vômito bilioso ou fétido, diarreia sanguinolenta, trauma abdominal, febre (na ausência de diferenciais não cirúrgicos), ausência de sons intestinais, dor à palpação, rigidez abdominal, sinal de Rovsing, ponto de McBurney positivo, defesa voluntária ou perda de sangue aguda.',
              },
              {
                step: '2',
                label: 'Algum Achado Positivo → SIM',
                tone: 'orange',
                items: [
                  '**Consultar equipe cirúrgica** (considerar apendicite, obstrução/perfuração intestinal, hérnia encarcerada, intussuscepção, má rotação, torção ovariana/testicular e volvo).',
                  '**Solicitar exames conforme suspeita clínica:** laboratoriais (hemograma, PCR, urina 1, urocultura, β-hCG) e imagem (USG, TC).',
                ],
              },
              {
                step: '3',
                label: 'Sem Achados Cirúrgicos → Avaliar Diagnósticos Alternativos',
                tone: 'blue',
                items: [
                  {
                    label: 'Sinais sugestivos de diabetes (polifagia, poliúria, perda de peso, desidratação, náuseas/vômitos)',
                    text: 'Realizar glicemia capilar (> 200 mg/dL?) e considerar Cetoacidose Diabética.',
                  },
                  { label: 'Constipação', text: 'Considerar radiografia abdominal (constipação ou obstrução intestinal).' },
                  {
                    label: 'Diarreia',
                    text: 'Sanguinolenta (disenteria, infecção entérica, colite, doença inflamatória intestinal) vs. não sanguinolenta (gastroenterite viral).',
                  },
                  { label: 'Sintomas urinários', text: 'Urinálise → considerar ITU.' },
                  {
                    label: 'Risco de gravidez ou IST',
                    text: 'Considerar β-hCG, pesquisa de gonorreia/clamídia, USG pélvico/transvaginal (IST, gravidez ectópica, abortamento).',
                  },
                  {
                    label: 'Sintomas respiratórios',
                    text: 'Radiografia de tórax e teste rápido para estreptococo (pneumonia, faringite estreptocócica, IVAS).',
                  },
                ],
              },
            ],
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Exames Laboratoriais',
                tone: 'indigo',
                items: [
                  'Hemograma completo e Proteína C Reativa (PCR)',
                  'Glicemia, eletrólitos, ureia e creatinina',
                  'TGO, TGP, FA, GGT, bilirrubina total e frações, DHL',
                  'Amilase e lipase',
                  'Gasometria e lactato',
                  'β-hCG, urina 1 e urocultura',
                ],
              },
              {
                title: 'Exames de Imagem',
                tone: 'cyan',
                items: [
                  { label: 'RX de abdome', text: 'Suspeita de abdome agudo obstrutivo, perfurativo ou corpo estranho.' },
                  { label: 'RX de tórax', text: 'Suspeita de pneumonia, derrame pleural ou afecções cardíacas.' },
                  {
                    label: 'USG de abdome total',
                    text: 'Processos inflamatórios, coleções intra-abdominais, vísceras/anexos e líquido livre (aplicar APENDIC-RADS).',
                  },
                  { label: 'USG de tórax', text: 'Derrame pleural, pneumonia, hemopneumotórax.' },
                  {
                    label: 'TC de abdome',
                    text: '**Com contraste** na suspeita de pancreatite, apendicite e abscesso intra-abdominal; **sem contraste** na suspeita de ureterolitíase (complementar ao USG).',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        title: '5. Escore AIR e Classificação APENDIC-RADS',
        color: 'amber',
        icon: 'activity',
        blocks: [
          {
            type: 'table',
            color: 'amber',
            caption: 'Escore AIR (Appendicitis Inflammatory Response Score) — Crianças',
            headers: ['Parâmetro', 'Pontuação'],
            alignments: ['left', 'center'],
            rows: [
              ['Vômitos', '1'],
              ['Dor em fossa ilíaca direita (FID)', '1'],
              ['Intensidade da defesa abdominal — Fraca', '1'],
              ['Intensidade da defesa abdominal — Média', '2'],
              ['Intensidade da defesa abdominal — Forte', '3'],
              ['Temperatura ≥ 38,5 °C', '1'],
              ['Segmentados / Neutrófilos: 70–84%', '1'],
              ['Segmentados / Neutrófilos: > 85%', '2'],
              ['Leucócitos: > 10–14,9 × 10⁹/L', '1'],
              ['Leucócitos: > 15 × 10⁹/L', '2'],
              ['PCR: 10–49 g/L', '1'],
              ['PCR: > 50 g/L', '2'],
            ],
          },
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                title: 'AIR 0–4',
                badge: 'Baixa Probabilidade',
                tone: 'green',
                text: 'Não há necessidade de exame de imagem.',
              },
              {
                title: 'AIR 4–8',
                badge: 'Média Probabilidade',
                tone: 'amber',
                text: 'Realizar exame de imagem, preferencialmente **USG de abdome total**. Conduta inicial: **manter jejum, hidratação e analgesia**.',
              },
              {
                title: 'AIR ≥ 9',
                badge: 'Alta Probabilidade',
                tone: 'red',
                text: 'Realizar exame de imagem (preferencialmente USG de abdome total; considerar TC se necessário) e **avaliação em conjunto com a Cirurgia-UPA**. Conduta inicial: **manter jejum, hidratação e analgesia**.',
              },
            ],
          },
          {
            type: 'table',
            color: 'teal',
            caption: 'Interpretação do USG de Abdome — Classificação APENDIC-RADS',
            headers: ['Categoria', 'Achado Ultrassonográfico', 'Conduta'],
            alignments: ['center', 'left', 'left'],
            rows: [
              ['0', 'Apêndice não visualizado', 'Solicitar avaliação do cirurgião da unidade para avaliação em conjunto.'],
              ['1', 'Apêndice normal', 'Correlacionar clinicamente e avaliar diagnósticos diferenciais.'],
              [
                '2',
                'Apêndice possivelmente normal',
                'Avaliação conjunta com cirurgião; considerar TC de abdome a depender do escore AIR (**AIR ≥ 4**).',
              ],
              [
                '3',
                'Não é possível excluir apendicite',
                'Avaliação conjunta com cirurgião; considerar TC de abdome a depender do escore AIR (**AIR ≥ 4**).',
              ],
              [
                '4',
                'Apendicite aguda',
                'Solicitar contato com **Cirurgia Pediátrica** (indicação do pediatra titular ou retaguarda).',
              ],
              [
                '5',
                'Apendicite complicada',
                'Solicitar contato com **Cirurgia Pediátrica** (indicação do pediatra titular ou retaguarda).',
              ],
            ],
          },
        ],
      },
      {
        title: '6. Tratamento, Alocação, Alta e Mensagens-Chave',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'callout',
            tone: 'red',
            text: '**Sinais de choque e/ou sepse** ou **patologias extra-abdominais**: conduzir conforme protocolos institucionais específicos.',
          },
          {
            type: 'subheading',
            text: 'Prescrição Imediata no Pronto-Socorro',
          },
          {
            type: 'list',
            items: [
              'Considerar avaliação conjunta com a equipe de cirurgia conforme fluxograma.',
              'Considerar **jejum** até elucidação diagnóstica.',
              'Manter estado de hidratação e tratar possíveis distúrbios hidroeletrolíticos.',
              '**Analgesia** conforme idade e escala de dor (seguir escala analgésica — **NÃO mascara achados peritoneais**).',
              'Antiemético conforme idade e necessidade.',
              'Avaliar necessidade de sondagem gástrica para alívio de distensão abdominal.',
              'Antibioticoterapia conforme foco infeccioso suspeito (**evitar em casos de alta sem diagnóstico definido**).',
            ],
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Alocação Hospitalar',
                tone: 'blue',
                text: 'Internação em **apartamento pediátrico** ou **leito de UTI** conforme etiologia, sintomatologia, gravidade (critérios clínicos, laboratoriais e evolução esperada) e tratamento proposto.',
              },
              {
                title: 'Critérios e Orientações de Alta',
                tone: 'green',
                items: [
                  'Critérios: bom estado geral, melhora da dor e/ou vômitos, elucidação diagnóstica ou exclusão de causas cirúrgicas/ameaçadoras.',
                  'Fornecer sinais de alerta para retorno por escrito e esclarecer dúvidas dos familiares.',
                  'Retorno presencial em **24h** caso não haja alinhamento com o pediatra titular para reavaliação precoce.',
                  'Prescrever sintomáticos conforme etiologia; **evitar antibióticos sem diagnóstico definido**.',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'teal',
            title: 'Take Home Messages',
            items: [
              'A maioria das crianças apresentará uma condição benigna e autolimitada; as causas variam significativamente com a faixa etária.',
              'Quanto mais jovem a criança, menos confiáveis são os sinais clínicos de apendicite.',
              'A avaliação clínica tem maior importância que a complementar — **priorizar a consulta cirúrgica** na presença de sinais de alerta.',
              'Analgesia adequada **NÃO mascara** a detecção de achados peritoneais.',
              'Atenção a causas extra-abdominais (especialmente **pneumonia**).',
              'Nos casos de dúvida diagnóstica, garantir reavaliação sistemática em até **24h** (UPA ou pediatra titular).',
            ],
          },
        ],
      },
    ],
    references: [
      'Piriyakitphaiboon V, Sirinam S, Noipayak P, Sirivichayakul C, Pornrattanarungsri S, Limkittikul K. Risk Factors for Recurrent Abdominal Pain in Children with Nonorganic Acute Abdominal Pain. Pediatr Gastroenterol Hepatol Nutr. 2022;25(2):129–137.',
      'Lee et al. Pediatric Abdominal Pain in Children Presenting to the Emergency Department. Pediatr Emerg Care. 2019.',
      'Neuman MI, Drutz JE, Wiley JF. UpToDate. Acessado em julho/2023.',
      'Stracieri LDS. Protocolo clínico e de regulação para dor abdominal aguda na criança. USP. p. 1223–1232.',
      'Kliegman R, Lye PS, Bordini BJ, Toth H, Basel D, eds. Nelson Pediatric Symptom-Based Diagnosis. 2018.',
      'Samuel M. Pediatric appendicitis score. J Pediatr Surg. 2002;37(6):877–881.',
    ],
  },

  'colica-nefretica': {
    id: 'colica-nefretica',
    title: 'Cólica Nefrética em Crianças e Adolescentes',
    subtitle: 'Diagnóstico por imagem, analgesia escalonada, terapia medicamentosa expulsiva e critérios de internação',
    icon: '🫘',
    especialidade: 'Nefrologia',
    color: 'cyan',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · Versão 3 · Ago/2024',
    shortcut: {
      label: 'Dosagens — Cálculo Rápido',
      desc: 'Analgésicos e antieméticos por peso',
      path: '/dosagens',
    },
    intro:
      'A cólica nefrética é a dor associada à passagem de cálculo pela via urinária, cursando em geral com dilatação ureteral e distensão aguda da cápsula renal por acúmulo de urina, sendo descrita como uma das piores dores conhecidas na medicina.',
    sections: [
      {
        title: '1. Diagnóstico Clínico e Fatores de Risco',
        color: 'cyan',
        icon: 'stethoscope',
        blocks: [
          {
            type: 'text',
            content:
              'A suspeita clínica envolve dor súbita, de forte intensidade, em cólica, iniciada no ângulo costovertebral com irradiação para região anterior do abdome, hipogástrio e eventualmente genitália, podendo ser acompanhada de náuseas, vômitos e frequentemente hematúria. **Em pacientes pediátricos, a sintomatologia pode ser inespecífica.**',
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Fatores de Risco Associados à Litíase Renal',
            items: [
              'Pielonefrite prévia',
              'Malformações do trato urinário',
              'Infecções do trato urinário (ITU) de repetição',
              'Alteração da função renal',
              'Dores não controladas clinicamente',
              'Sepse',
            ],
          },
        ],
      },
      {
        title: '2. Exames Diagnósticos (Imagem e Laboratório)',
        color: 'blue',
        icon: 'clipboard',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Diagnóstico por Imagem',
                tone: 'blue',
                items: [
                  '**1ª escolha em crianças:** **Ultrassom de rins e vias urinárias** (evita radiação e sedação desnecessárias).',
                  '**TC de rins e vias urinárias sem contraste** (padrão-ouro): reservar apenas se **forte suspeita clínica** e o ultrassom não definir o diagnóstico.',
                ],
              },
              {
                title: 'Exames Séricos e Urinários',
                tone: 'cyan',
                items: [
                  '**Avaliação inicial:** ureia, creatinina, sódio, potássio, gasometria venosa, urina 1 e urocultura.',
                  '**Suspeita de sepse e/ou pielonefrite aguda:** acrescentar hemograma (HMG), hemocultura (HMC) e PCR.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '3. Tratamento Clínico e Terapia Expulsiva',
        color: 'green',
        icon: 'pill',
        blocks: [
          {
            type: 'list',
            items: [
              {
                label: 'Hidratação endovenosa',
                text: 'Indicar apenas se houver sinais de desidratação; **não hiper-hidratar**.',
              },
              {
                label: 'Anti-inflamatórios não hormonais (AINHs — droga de escolha)',
                text: 'Inibem a síntese de prostaglandinas, reduzindo vasodilatação, pressão intrarrenal, inflamação e edema do trato urinário e facilitando a passagem do cálculo. Associar dipirona e opioide EV se necessário até controle da dor.',
              },
              {
                label: 'Antiespasmódicos',
                text: 'Administrar **apenas se houver contraindicação aos AINHs** (ex.: alteração da função renal).',
              },
              { label: 'Antieméticos', text: 'Administrar na presença de náuseas ou vômitos.' },
              { label: 'Antibioticoterapia', text: 'Iniciar quando houver suspeita clínica ou laboratorial de ITU.' },
              {
                label: 'Critérios para terapia oral',
                text: 'Controle adequado da dor, infecção controlada (quando presente) e ausência de indicação de intervenção cirúrgica.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'teal',
            title: 'Terapia Medicamentosa Expulsiva (Off-Label)',
            text: 'Alfa-bloqueadores ou bloqueadores de canal de cálcio promovem relaxamento da musculatura lisa ureteral e mostram-se seguros e efetivos para cálculos ureterais em pediatria. A **Tansulosina** (alfa-bloqueador mais utilizado) é aprovada pelo FDA acima de 2 anos para bexiga neurogênica, sendo seu uso em litíase ureteral **off-label**.\n**Indicação:** cálculo **não obstrutivo < 0,5 cm em ureter distal** em crianças **maiores de 2 anos**.',
          },
        ],
      },
      {
        title: '4. Medicamentos Usados no Tratamento',
        color: 'purple',
        icon: 'pill',
        blocks: [
          {
            type: 'table',
            color: 'purple',
            caption: 'Doses Pediátricas e Doses Máximas na Cólica Nefrética',
            headers: ['Classe', 'Medicamento', 'Dose', 'Dose Máxima'],
            rows: [
              ['AINH', 'Cetorolaco (Toragesic)', '0,5 mg/kg/dose até 6/6h', '60 mg/24h'],
              ['AINH', 'Cetoprofeno (Profenid)', '1 mg/kg/dose a cada 6–8h', '50 mg/dose'],
              ['Analgésico', 'Dipirona (Novalgina)', '10–25 mg/kg/dose 6/6h EV ou VO', '1 g/dose 6/6h'],
              ['Analgésico', 'Paracetamol (Tylenol)', '10–15 mg/kg/dose 6/6h VO', '75 mg/dose 6/6h*'],
              ['Opioide', 'Tramadol (Tramal)', '1–2 mg/kg/dose 4–6x/dia', '400 mg/dia'],
              ['Opioide', 'Morfina (Dimorf)', '0,1–0,2 mg/kg/dose a cada 2–4h', '15 mg/dose'],
              ['Antimuscarínico', 'N-butilescopolamina (Buscopan)', '0,5 mg/kg/dose a cada 6–8h EV ou VO', '10 mg/dose'],
              ['Antiemético', 'Ondansetrona (Vonau/Zofran)', '0,15 mg/kg/dose 8/8h VO ou EV', '8 mg/dose'],
              ['Antiemético', 'Dimenidrinato (Dramin)', '0,5 mg/kg/dose 8/8h IM ou EV', '25 mg/dose'],
              ['Alfa-bloqueador', 'Tansulosina (> 2 anos, cápsula 0,4 mg)', '0,2–0,4 mg 1x/dia', '0,4 mg/dose'],
              ['Alfa-bloqueador', 'Doxazosina (comprimido 2 mg)', '0,5–4 mg 1x/dia', '4 mg/dose'],
            ],
            note: '*Valor reproduzido conforme tabela do documento original (conferir teto pediátrico usual: 75 mg/kg/dia ou 750 mg/dose). Na revisão de Ago/2024, a dose máxima do cetorolaco foi reduzida de 120 mg para 60 mg/24h.',
          },
        ],
      },
      {
        title: '5. Fluxograma de Atendimento',
        color: 'amber',
        icon: 'gitbranch',
        blocks: [
          {
            type: 'steps',
            title: 'Manejo Integrado da Cólica Nefrética no Pronto-Socorro',
            steps: [
              {
                step: '1',
                label: 'Controle da Dor (Escalonamento de Sintomáticos)',
                tone: 'green',
                items: [
                  {
                    label: 'Sem contraindicação a AINH',
                    text: '**AINH** → Analgésico (dipirona/paracetamol) → **Tramadol** → **Morfina**.',
                  },
                  {
                    label: 'Com contraindicação a AINH',
                    text: '**Analgésico** (considerar antiespasmódico) → **Tramadol** → **Morfina**.',
                  },
                ],
              },
              {
                step: '2',
                label: 'Avaliação Laboratorial e Pesquisa de ITU',
                tone: 'blue',
                items: [
                  'Coletar ureia, creatinina, Na, K, gasometria venosa, urina 1 e urocultura.',
                  'Se **suspeita de ITU**: solicitar hemograma, PCR e hemocultura. Confirmada ITU → iniciar **antibioticoterapia** e indicar **internação hospitalar**.',
                ],
              },
              {
                step: '3',
                label: 'Diagnóstico por Imagem (USG de Rins e Vias Urinárias)',
                tone: 'amber',
                items: [
                  {
                    label: 'Cálculo visualizado < 0,5 cm',
                    text: '**Conduta expectante** (porém, se houver **fator obstrutivo**, indicar **internação**).',
                  },
                  {
                    label: 'Cálculo visualizado ≥ 0,5 cm',
                    text: 'Indicar **internação** (cálculo ≥ 5 mm não obstrutivo também requer referência ambulatorial ao urologista).',
                  },
                  {
                    label: 'Cálculo NÃO visualizado no USG',
                    text: 'Se **forte suspeita clínica** → solicitar **TC de rins e vias urinárias sem contraste**. Se **sem forte suspeita** → alta com sintomáticos, orientações de sinais de alarme e seguimento ambulatorial com pediatra.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        title: '6. Critérios de Internação, UTI e Encaminhamentos',
        color: 'red',
        icon: 'alert',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Critérios para Internação Hospitalar',
                tone: 'amber',
                items: [
                  'Vômitos sem melhora após hidratação e/ou sintomáticos',
                  'Mau estado geral mesmo após controle da dor',
                  'Dificuldade no controle da dor',
                  'Indicação de intervenção cirúrgica',
                  'Associação com pielonefrite aguda, abscesso renal ou ITU associada',
                  'Malformação do trato urinário',
                  'Alteração da função renal',
                  'Cálculos obstrutivos',
                  'Rim único',
                ],
              },
              {
                title: 'Critérios para Internação em UTI',
                tone: 'red',
                items: [
                  '**Sepse / Choque séptico**',
                  '**Injúria renal aguda**',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'cyan',
            title: 'Encaminhamentos Especializados',
            items: [
              {
                label: 'Urologista (urgência)',
                text: 'Cálculo **obstrutivo** (internação hospitalar e referência urgente).',
              },
              {
                label: 'Urologista (ambulatorial)',
                text: 'Cálculo **≥ 5 mm não obstrutivo**.',
              },
              {
                label: 'Nefrologista pediátrico',
                text: 'Encaminhar para **investigação metabólica** da nefrolitíase.',
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Pediatr Nephrol. 2005;20:1587–1592.',
      'J Endourol. 2006;20:841–847.',
      'J Urol. 2005;174:1413–1416.',
      'J Urol. 2005;174(2):572–575.',
      'Paediatr Drugs. 2010;12(5):313–329.',
      'J Urol. 2003;170:1093–1096.',
      'Projeto Diretrizes (AMB e CFM), 2006; Urologic Treatment of Nephrolithiasis, 2020; Pediatrics Nephrolithiasis, Journal of Nephrology, 2019.',
    ],
  },
};

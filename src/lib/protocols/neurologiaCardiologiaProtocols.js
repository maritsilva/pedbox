/**
 * Protocolos Clínicos Pediátricos — Neurologia, Emergência/UTI, Infectologia (SNC) e Cardiologia
 * Baseados nos Guias de Episódio de Cuidado do Hospital Israelita Albert Einstein (SBIBAE).
 */

export const PROTOCOLS_DATA = {
  // =========================================================================
  // 1. CRISE EPILÉPTICA E ESTADO DE MAL EPILÉPTICO CONVULSIVO
  // =========================================================================
  'crise-epileptica-eme': {
    id: 'crise-epileptica-eme',
    title: 'Crise Epiléptica e Estado de Mal Epiléptico',
    subtitle: 'Manejo Convulsivo em Crianças e Adolescentes (Fluxo UPAs)',
    icon: '🧠',
    especialidade: 'Neurologia',
    color: 'purple',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · CPTW286.2 · Atualização Set/2025',
    shortcut: {
      label: 'Drogas na Emergência',
      desc: 'Anticonvulsivantes e doses de emergência',
      path: '/drogas-emergencia',
    },
    intro:
      'Emergência neurológica mais comum na infância. A crise epiléptica tônico-clônica (convulsiva) com duração **> 5 minutos** pode suplantar os mecanismos de homeostase e evoluir para o **estado de mal epiléptico**.',
    sections: [
      {
        title: '1. Diagnóstico e Investigação Etiológica',
        icon: 'clipboard',
        color: 'purple',
        blocks: [
          {
            type: 'callout',
            tone: 'red',
            title: 'Restrição de Faixa Etária',
            text: 'Este fluxograma **NÃO se aplica a pacientes recém-nascidos**.',
          },
          {
            type: 'list',
            items: [
              'Evitar investigação excessiva de desencadeantes em pacientes com **diagnóstico prévio de epilepsia**.',
              'Guiar a solicitação de exames pelos sinais e sintomas e investigar possíveis causas: **infecção, intoxicação, distúrbio hidroeletrolítico, erro inato do metabolismo, trauma, neoplasia de SNC e uso incorreto de anticonvulsivantes**, entre outros.',
              'Sempre que possível, dosar o **nível sérico do anticonvulsivante** nos pacientes em uso contínuo.',
              {
                label: 'Punção lombar (coleta de líquor)',
                text: 'Indicada se houver sinais de irritação meníngea, toxemia, período pós-ictal prolongado ou persistência do rebaixamento do nível de consciência. Na suspeita de hipertensão intracraniana, realizar **TC de crânio previamente à punção lombar**.',
              },
              {
                label: 'Exames de neuroimagem',
                text: 'Considerar tomografia (TC) e ressonância magnética (RM) nos casos em que o paciente se encontra estável. Considerar **ultrassom transfontanela** em lactentes.',
              },
            ],
          },
        ],
      },
      {
        title: '2. Fluxograma Temporal de Atendimento (0 a > 60 min)',
        icon: 'gitbranch',
        color: 'red',
        blocks: [
          {
            type: 'callout',
            tone: 'amber',
            title: 'Meta Assistencial',
            text: 'Administração da **primeira dose de anticonvulsivante em até 5 minutos** da chegada ao Pronto Atendimento.',
          },
          {
            type: 'steps',
            title: 'Conduta Escalonada por Tempo de Crise',
            steps: [
              {
                step: '0–5 min',
                label: 'Estabilização Inicial',
                tone: 'blue',
                items: [
                  'Alocar paciente em **sala de emergência**.',
                  '**MOV:** monitorização contínua (FC, PA, SatO2), ofertar O2 em máscara não reinalante (garantir disponibilidade e funcionamento de bolsa-valva-máscara/ambu) e puncionar acesso venoso periférico (AVP).',
                  'Realizar **glicemia capilar (dextro)** e colher exames laboratoriais se necessário.',
                  'Corrigir **hipotensão (PAS < p5)** com expansão de **20 mL/kg de SF 0,9%**, se necessário.',
                  'Corrigir **hipoglicemia (DX < 60 mg/dL)** com **2–4 mL/kg de SG 25%**, se necessário.',
                  'Avaliar sinais de complicação de SNC, como **alteração pupilar e tríade de Cushing**.',
                ],
              },
              {
                step: '5–20 min',
                label: 'Primeira Linha — Benzodiazepínicos',
                tone: 'amber',
                text: 'Administrar **Midazolam em dose completa não fracionada** (EV preferencialmente; IM, IN ou VR na ausência de AVP) ou **Diazepam** (EV ou VR).',
                items: [
                  'Pode ser administrada uma **segunda dose** na persistência da crise.',
                  'O uso **acima de duas doses consecutivas** de benzodiazepínico **não é recomendado**.',
                  'Em pacientes sem AVP, iniciar via alternativa imediatamente enquanto se tenta obter AVP.',
                ],
              },
              {
                step: '20–40 min',
                label: 'Segunda Linha — Crise Persistente após 2ª Dose de Benzodiazepínico',
                tone: 'orange',
                items: [
                  '**Fenitoína** é a primeira escolha em crianças fora do período neonatal.',
                  '**Fenobarbital** é alternativa quando a fenitoína não está disponível ou quando o paciente já faz uso crônico de fenobarbital.',
                ],
              },
              {
                step: '> 60 min',
                label: 'Terceira Linha — Estado de Mal Epiléptico Refratário',
                tone: 'red',
                items: [
                  'Iniciar **Midazolam em infusão contínua (3–20 mcg/kg/min)**.',
                  '**Garantir via aérea** definitiva.',
                  'Acionar **retaguarda da neurologia** para auxílio com introdução de outras classes terapêuticas.',
                  'Solicitar leito de internação em **UTI Pediátrica**.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '3. Medicamentos e Posologia',
        icon: 'pill',
        color: 'purple',
        blocks: [
          {
            type: 'table',
            color: 'amber',
            caption: 'Primeira Linha (5–20 min) — Benzodiazepínicos',
            headers: ['Cenário', 'Medicamento e Apresentação', 'Via', 'Dose', 'Dose Máxima'],
            alignments: ['left', 'left', 'center', 'left', 'center'],
            rows: [
              [
                'Com AVP',
                'Midazolam (5 mg/5 mL ou 15 mg/3 mL)',
                'EV',
                '0,2 mg/kg/dose (dose completa não fracionada)',
                '10 mg/dose',
              ],
              [
                'Com AVP',
                'Diazepam (5 mg/mL)',
                'EV',
                '0,2 mg/kg/dose',
                '10 mg/dose',
              ],
              [
                'Sem AVP',
                'Midazolam (5 mg/5 mL ou 15 mg/3 mL)',
                'IM',
                '0,2 mg/kg/dose',
                '10 mg/dose',
              ],
              [
                'Sem AVP',
                'Midazolam (5 mg/5 mL ou 15 mg/3 mL)',
                'IN',
                '0,3 mg/kg/dose',
                '10 mg/dose',
              ],
              [
                'Sem AVP',
                'Diazepam (5 mg/mL)',
                'VR',
                '0,3–0,5 mg/kg/dose',
                '20 mg/dose',
              ],
            ],
            note: 'Pode-se repetir 1 dose na persistência da crise (máximo de 2 doses consecutivas de benzodiazepínico). Se persistir, escalonar imediatamente para a segunda linha.',
          },
          {
            type: 'table',
            color: 'purple',
            caption: 'Segunda Linha (20–40 min) e Terceira Linha (> 60 min)',
            headers: ['Linha', 'Medicamento', 'Dose de Ataque / Infusão', 'Dose Máxima', 'Manutenção / Observações'],
            alignments: ['center', 'left', 'left', 'center', 'left'],
            rows: [
              [
                '2ª Linha\n(1ª escolha)',
                'Fenitoína\n(50 mg/mL)',
                '20 mg/kg EV em 20 minutos\n(se uso crônico: considerar 5 mg/kg)',
                '1.500 mg/dose',
                'Manutenção: 5–10 mg/kg/dia, iniciar **12 horas** após o ataque.',
              ],
              [
                '2ª Linha\n(alternativa)',
                'Fenobarbital\n(100 mg/mL)',
                '20 mg/kg EV em 20 minutos\n(se uso crônico: considerar 5–10 mg/kg)',
                '1.000 mg/dose',
                'Manutenção: 5–10 mg/kg/dia, iniciar **24 horas** após o ataque.',
              ],
              [
                '3ª Linha\n(> 60 min)',
                'Midazolam contínuo\n(5 mg/5 mL ou 15 mg/3 mL)',
                '3–20 mcg/kg/min EV contínuo',
                'Titular em UTIP',
                'Garantir via aérea, acionar retaguarda da neurologia e solicitar leito de UTIP.',
              ],
            ],
          },
        ],
      },
      {
        title: '4. Siglas e Abreviações',
        icon: 'info',
        color: 'slate',
        blocks: [
          {
            type: 'kv',
            items: [
              { key: 'MOV', value: 'Monitorização, oxigênio e acesso venoso' },
              { key: 'SNC', value: 'Sistema Nervoso Central' },
              { key: 'TC / RM', value: 'Tomografia computadorizada / Ressonância magnética' },
              { key: 'EV / IM / IN / VR', value: 'Endovenoso / Intramuscular / Intranasal / Via retal' },
            ],
          },
        ],
      },
    ],
    references: [
      'Ozdemir D, Gulez P, Uran N, Yendur G, Kavakli T, Aydin A. Efficacy of continuous midazolam infusion and mortality in childhood refractory generalized convulsive status epilepticus. Seizure. 2005.',
      'Riviello JJ, Ashwal S, Hirtz D, et al. Practice parameter: Diagnostic assessment of the child with status epilepticus (an evidence-based review). Neurology. 2006.',
      'Silbergleit R, Durkalski V, Lowenstein D, Conwit R, Pancioli A, Palesch Y, et al. Intramuscular versus intravenous therapy for prehospital status epilepticus. N Engl J Med. 2012.',
      'Zhao ZY, Wang HY, Wen B, Yang ZB, Feng K, Fan JC. A comparison of midazolam, lorazepam, and diazepam for the treatment of status epilepticus in children: a network meta-analysis. J Child Neurol. 2016.',
      'Rosati A, Ilvento L, L’Erario M, De Masi S, Biggeri A, Fabbro G, et al. Efficacy of ketamine in refractory convulsive status epilepticus in children (KETASER01). BMJ Open. 2016.',
      'Glauser T, Shinnar S, Gloss D, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults (American Epilepsy Society). Epilepsy Curr. 2016.',
      'McTague A, Martland T, Appleton R. Drug management for acute tonic-clonic convulsions including convulsive status epilepticus in children. Cochrane Database Syst Rev. 2018.',
      'Dalziel SR, Borland ML, Furyk J, et al. Levetiracetam versus phenytoin for second-line treatment of convulsive status epilepticus in children (ConSEPT). Lancet. 2019.',
      'Lyttle MD, Rainford NEA, Gamble C, et al. Levetiracetam versus phenytoin for second-line treatment of pediatric convulsive status epilepticus (EcLiPSE). Lancet. 2019.',
      'Le Coz J, et al. Diagnostic evaluation and management of seizures and status epilepticus in children with known epilepsy or new-onset seizures: A retrospective and comparative analysis. Arch Pediatr. 2020.',
    ],
  },

  // =========================================================================
  // 2. DELIRIUM NA PEDIATRIA
  // =========================================================================
  'delirium-pediatria': {
    id: 'delirium-pediatria',
    title: 'Delirium na Pediatria',
    subtitle: 'Rastreamento (Escala CAPD), Fatores de Risco e Manejo',
    icon: '🌀',
    especialidade: 'Emergência / UTI',
    color: 'indigo',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · CPTW462.1 · Jun/2025',
    shortcut: {
      label: 'Glasgow Pediátrico',
      desc: 'Avaliação do nível de consciência',
      path: '/glasgow-pediatrico',
    },
    intro:
      'Delirium é uma síndrome de disfunção cerebral caracterizada por alteração do estado de consciência e da cognição de **início agudo e caráter flutuante**, podendo manifestar-se de forma **hiperativa, hipoativa ou mista**, tendo como características centrais a **desatenção e o desconhecimento**.',
    sections: [
      {
        title: '1. Investigação Diagnóstica e Pacientes em Risco',
        icon: 'stethoscope',
        color: 'indigo',
        blocks: [
          {
            type: 'text',
            content:
              'Identificar precocemente pacientes em risco de **delirium e abstinência**, com vigilância redobrada nas seguintes situações:',
          },
          {
            type: 'list',
            items: [
              'Episódios frequentes de agitação, necessidade de **bolus de sedação** e ajustes recorrentes de sedativos;',
              'Alteração do **ciclo sono-vigília** (falta de sono ou sonolência excessiva);',
              'Pacientes com **mais de 48 horas de internação**;',
              'Ocorrência de **perda de algum dispositivo** invasivo;',
              'Presença de fatores de risco clínicos ou ambientais.',
            ],
          },
        ],
      },
      {
        title: '2. Fatores de Risco',
        icon: 'alert',
        color: 'amber',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Fatores de Risco Não Modificáveis',
                badge: 'Intrínsecos',
                tone: 'slate',
                items: [
                  'Menores de 2 anos',
                  'Atraso do desenvolvimento',
                  'Gravidade clínica',
                  'Ventilação mecânica',
                  'Patologia prévia',
                  'Hipoalbuminemia',
                  'Doença cardíaca cianótica',
                  'Cirurgia cardíaca',
                ],
              },
              {
                title: 'Fatores de Risco Modificáveis',
                badge: 'Intervenção',
                tone: 'amber',
                items: [
                  'Internação prolongada em UTI',
                  'Ausência de acompanhante',
                  'Contenção física',
                  'Unidades sem janelas, iluminação inadequada e ruídos excessivos',
                  'Uso de benzodiazepínicos ou anticolinérgicos',
                  'Interrupções do sono',
                  'Descompensações clínicas (infecções, alterações hidroeletrolíticas, metabólicas, respiratórias e hemodinâmicas)',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '3. Manejo Clínico e Rastreamento (Escala CAPD)',
        icon: 'clipboard',
        color: 'blue',
        blocks: [
          {
            type: 'text',
            content:
              'Na presença de fatores de risco ou suspeita diagnóstica, deve-se aplicar a **Escala CAPD (Cornell Assessment for Pediatric Delirium)** pelo menos **1 vez por turno**.',
          },
          {
            type: 'callout',
            tone: 'indigo',
            title: 'Critérios de Aplicação e Interpretação da Escala CAPD',
            items: [
              {
                label: 'Faixa etária',
                text: 'Pode ser aplicada em **qualquer idade**.',
              },
              {
                label: 'Confirmação diagnóstica',
                text: 'Delirium é confirmado quando a pontuação é **≥ 9 pontos**.',
              },
              {
                label: 'Única contraindicação à aplicação',
                text: 'Pacientes muito sedados (**RASS -4 ou -5**, equivalente a **Comfort B entre 6 e 10**, ou seja, sedação profunda).',
              },
            ],
          },
        ],
      },
      {
        title: '4. Prevenção e Tratamento Farmacológico',
        icon: 'pill',
        color: 'purple',
        blocks: [
          {
            type: 'callout',
            tone: 'red',
            title: 'Princípio Terapêutico Fundamental',
            text: 'O **uso profilático de antipsicóticos é contraindicado**. O tratamento farmacológico é reservado **apenas para casos graves e refratários** de delirium — o tratamento **não farmacológico** e a correção dos fatores modificáveis devem ser sempre priorizados.',
          },
          {
            type: 'table',
            color: 'purple',
            caption: 'Antipsicóticos em Casos Graves e Refratários de Delirium Pediátrico',
            headers: ['Medicamento', 'Via / População', 'Posologia e Titulação', 'Dose Máxima e Cuidados'],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              [
                'Risperidona',
                'VO — Lactentes',
                '0,05 a 0,1 mg 1x/dia à noite (até 2x/dia)',
                'Titular a cada 2 dias conforme resposta, buscando a menor dose possível. Dose máx. diária discutível (**2,5 mg/dia** considerada segura e tolerável). **Contraindicada em neutropenia severa.**',
              ],
              [
                'Risperidona',
                'VO — Crianças até 5 anos',
                '0,1 a 0,2 mg à noite',
                'Mesmo esquema de titulação e precauções acima.',
              ],
              [
                'Risperidona',
                'VO — Crianças > 5 anos',
                '0,2 a 0,5 mg à noite',
                'Mesmo esquema de titulação e precauções acima.',
              ],
              [
                'Quetiapina',
                'VO',
                'Iniciar 50 mg 12/12h e aumentar 50 mg/dose a cada dia até dose-alvo de **200 mg 12/12h no 4º dia**',
                'Doses maiores podem ser necessárias. A dose total final pode ser dividida em 3 tomadas.',
              ],
              [
                'Haloperidol',
                'EV — 3,5 a 10 kg',
                'Dose fixa de **0,01 a 0,05 mg/kg/dia EV**, dividida em 1 a 4 vezes/dia',
                'Monitorar efeitos colaterais: **alargamento do intervalo QT, síndrome extrapiramidal e hipotensão**.',
              ],
              [
                'Haloperidol',
                'EV — Acima de 10 kg',
                '**0,05 a 0,5 mg/kg/dia EV**, dividida em 1 a 4 vezes/dia',
                'Respeitar dose máxima de **10 mg** (dose de adulto utilizada em casos graves). Monitorar QT, síndrome extrapiramidal e hipotensão.',
              ],
            ],
          },
        ],
      },
    ],
    references: [
      'Patel AK, Bell MJ, Traube C. Delirium in Pediatric Critical Care. Pediatr Clin North Am. 2017 Oct;64(5):1117-1132. doi:10.1016/j.pcl.2017.06.009. PMID: 28941539.',
      'Ista E, et al. Factors Associated with Delirium in Children: A Systematic Review and Meta-Analysis. Pediatr Crit Care Med. 2023.',
      'Dechnik A, et al. Delirium in hospitalised children. Lancet Child Adolesc Health. 2020.',
      'UpToDate. Doses pediátricas de risperidona e haloperidol para delirium (consulta: julho/2024).',
    ],
  },

  // =========================================================================
  // 3. MENINGOENCEFALITE VIRAL EM CRIANÇAS E ADOLESCENTES
  // =========================================================================
  'meningoencefalite-viral': {
    id: 'meningoencefalite-viral',
    title: 'Meningoencefalite Viral',
    subtitle: 'Diagnóstico, Análise do LCR, Neuroimagem e Tratamento em Pediatria',
    icon: '🧬',
    especialidade: 'Infectologia',
    color: 'purple',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · CPTW379.1 · Dez/2023',
    shortcut: {
      label: 'Glasgow Pediátrico',
      desc: 'Avaliação neurológica pediátrica',
      path: '/glasgow-pediatrico',
    },
    intro:
      'Meningoencefalite refere-se à infecção do sistema nervoso central com sinais e sintomas consistentes com inflamação das meninges e do parênquima cerebral. A presença de **disfunção neurológica** é mais característica dos quadros de encefalite e deve alertar o pediatra para diagnóstico precoce e início rápido de terapia adequada, reduzindo morbimortalidade.',
    sections: [
      {
        title: '1. Etiologia e Critérios Diagnósticos de Encefalite',
        icon: 'clipboard',
        color: 'purple',
        blocks: [
          {
            type: 'callout',
            tone: 'purple',
            title: 'Principais Agentes Virais',
            text: '**Enterovírus** (*Echovirus*, *Coxsackievirus*, *Poliovirus*), **Herpes simplex (HSV) 1 e 2**, **Arbovírus**, **Varicela-zoster** e **Influenza**.',
          },
          {
            type: 'subheading',
            text: 'Critérios Diagnósticos de Encefalite / Encefalopatia de Etiologia Infecciosa Presumida',
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Critério Principal (Obrigatório)',
            text: '**Estado mental alterado** (nível de consciência diminuído ou alterado, letargia ou alteração de personalidade) com duração **≥ 24 horas**, sem causa alternativa identificada.',
          },
          {
            type: 'subheading',
            text: 'Critérios Menores (2 para encefalite possível · ≥ 3 para encefalite provável ou confirmada)',
          },
          {
            type: 'list',
            items: [
              'Febre documentada **≥ 38 ºC** nas 72 horas antes ou após a apresentação;',
              'Convulsões generalizadas ou parciais não totalmente atribuíveis a um distúrbio convulsivo preexistente;',
              'Novo início de achados neurológicos focais;',
              'Contagem de leucócitos no LCR **≥ 5/mm³**;',
              'Anormalidade do parênquima cerebral à neuroimagem sugestiva de encefalite (nova ou possivelmente aguda);',
              'Anormalidade no eletroencefalograma (EEG) compatível com encefalite e não atribuível a outra causa.',
            ],
          },
        ],
      },
      {
        title: '2. Quadro Clínico e Exame Físico',
        icon: 'stethoscope',
        color: 'blue',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Recém-Nascidos e Lactentes',
                badge: 'Alto risco sistêmico',
                tone: 'amber',
                text: 'Apresentação frequentemente inespecífica: febre, convulsões, má aceitação alimentar, irritabilidade ou letargia. Recém-nascidos com infecções virais — especialmente **HSV e enterovírus** — correm alto risco de desenvolver doença sistêmica grave.',
              },
              {
                title: 'Crianças e Adolescentes',
                badge: 'Disfunção neurológica',
                tone: 'blue',
                text: 'Febre, sintomas psiquiátricos, labilidade emocional, distúrbio de movimento, ataxia, convulsões, estupor, letargia, coma ou alterações neurológicas focais (como paresia e lesão de nervo craniano).',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Exame Físico Dirigido',
          },
          {
            type: 'list',
            items: [
              'Pesquisar sinais clássicos de rigidez da nuca (**Sinais de Kernig e Brudzinski**) e realizar exame neurológico completo: estado mental, função motora, sensorial, nervos cranianos, função cerebelar e reflexa, fundo de olho e **Escala de Coma de Glasgow**.',
              'Examinar cuidadosamente a **pele** em busca de lesões que sugiram etiologia específica (**HSV, Varicela, Enterovírus**).',
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Atenção em Menores de 2 Anos',
            text: 'Principalmente em crianças **menores de 2 anos**, os sinais clássicos de irritação meníngea costumam **não ser evidentes**.',
          },
        ],
      },
      {
        title: '3. Exames Laboratoriais, Análise do LCR e Neuroimagem',
        icon: 'activity',
        color: 'teal',
        blocks: [
          {
            type: 'list',
            items: [
              '**Líquido cefalorraquidiano (LCR):** celularidade, bioquímica, cultura e **Painel de meningoencefalites (PCR)** quando disponível.',
              '**Exames séricos iniciais:** hemocultura, hemograma, proteína C reativa (PCR), eletrólitos, **glicose (concomitante à punção lombar)**, função renal, TGO, TGP, bilirrubinas totais e frações (BTF) e coagulograma (se sinais de sangramento ou sufusões hemorrágicas).',
              'Solicitar testes adicionais conforme epidemiologia e achados clínicos.',
              '**Eletroencefalograma (EEG):** deve ser realizado assim que possível nos pacientes com suspeita de encefalite (geralmente após a avaliação inicial no departamento de emergência).',
            ],
          },
          {
            type: 'table',
            color: 'teal',
            caption: 'Quimiocitológico do LCR Esperado por Etiologia*',
            headers: ['Parâmetro no LCR', 'Vírus', 'Bactéria', 'Fungo', 'Tuberculose'],
            alignments: ['left', 'left', 'left', 'left', 'left'],
            rows: [
              [
                'Celularidade (leucócitos/mm³)',
                '< 1.000',
                '> 1.000',
                '< 500',
                '< 300',
              ],
              [
                'Diferencial',
                '20–40% neutrófilos\n(predomínio linfomonocitário)',
                '85–90% neutrófilos\n(predomínio polimorfonuclear)',
                '< 10–20% neutrófilos\n(predomínio linfomonocitário)',
                '< 10–20% neutrófilos\n(predomínio linfomonocitário)',
              ],
              [
                'Proteinorraquia (mg/dL)',
                'Normal ou < 100',
                '> 100–150',
                '> 100–200',
                '> 200–300',
              ],
              [
                'Glicorraquia (mg/dL)',
                'Normal (40–70)',
                'Baixo (geralmente 10–40, pode ser < 10)',
                'Muito baixo (< 10)',
                'Muito baixo (< 10)',
              ],
            ],
            note: '*Valores esperados para pacientes imunocompetentes que não estão em uso de antibioticoterapia.',
          },
          {
            type: 'callout',
            tone: 'slate',
            title: 'Fórmula de Correção — Punção Liquórica Acidentada',
            text: '**Leucócitos LCR corrigido** = Leucócitos LCR − [ (Leucócitos sangue × Hemácias no LCR) / (Hemácias sangue × 1.000.000) ]',
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Neuroimagem Obrigatória na Suspeita de Encefalite',
            text: 'Todos os pacientes com suspeita de encefalite devem realizar neuroimagem. Embora a **RM** seja mais detalhada e sensível, a **TC de crânio** é o exame de escolha no pronto atendimento por rapidez e acessibilidade.\n\n**Realizar TC de crânio ANTES da punção lombar nas seguintes situações:**',
            items: [
              'Coma ou rebaixamento do nível de consciência',
              'Derivação do fluido cérebro-espinhal',
              'Crises convulsivas',
              'Déficits neurológicos focais',
              'Papiledema',
              'Lesões estruturais do SNC',
              'Traumatismo cranioencefálico (TCE) ou neurocirurgia recente',
              'Distúrbio de coagulação ou trombocitopenias',
            ],
          },
        ],
      },
      {
        title: '4. Suporte Clínico e Tratamento Específico',
        icon: 'pill',
        color: 'red',
        blocks: [
          {
            type: 'callout',
            tone: 'amber',
            title: 'Isolamento e Alocação Inicial',
            text: '**Preferencialmente isolar o paciente.**',
            items: [
              {
                label: 'Pacientes estáveis',
                text: 'Assintomáticos ou com sintomas leves e sem alteração de sinais vitais → encaminhar para **observação**.',
              },
              {
                label: 'Pacientes instáveis',
                text: 'Sintomáticos ou com alteração de sinais vitais → encaminhar imediatamente à **Sala de Emergência**.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Medidas de Suporte Clínico',
          },
          {
            type: 'list',
            items: [
              'Garantir oxigenação, ventilação e circulação + acesso venoso;',
              'Manter **cabeceira elevada a 15–20°**;',
              'Monitorização contínua: status neurológico, cardiorrespiratório, hidratação e eletrólitos;',
              'Tratar prontamente **hipoglicemia, acidose e coagulopatia**.',
            ],
          },
          {
            type: 'subheading',
            text: 'Decisão Terapêutica Empírica',
          },
          {
            type: 'list',
            items: [
              {
                label: 'Dúvida diagnóstica e paciente estável',
                text: 'Aguardar exames iniciais.',
              },
              {
                label: 'Encefalite de provável etiologia viral',
                text: 'Estabilização e controle de sintomas. **Na suspeita de etiologia herpética, iniciar Aciclovir EV** até resultado dos exames.',
              },
              {
                label: 'Sepse, choque séptico, meningococcemia ou forte suspeita bacteriana',
                text: 'Iniciar **antibioticoterapia empírica sem atraso** enquanto se aguardam culturas (seguir o protocolo de Meningite Bacteriana).',
              },
            ],
          },
          {
            type: 'table',
            color: 'purple',
            caption: 'Tratamento Específico — Herpes Simplex (Aciclovir EV)',
            headers: ['Faixa Etária', 'Dose de Aciclovir EV', 'Intervalo'],
            alignments: ['left', 'center', 'center'],
            rows: [
              ['> 28 dias e < 3 meses', '60 mg/kg/dia EV', '8/8 horas'],
              ['> 3 meses e < 12 anos', '30–45 mg/kg/dia EV', '8/8 horas'],
              ['> 12 anos', '30 mg/kg/dia EV', '8/8 horas'],
            ],
            note: 'OBS: O tratamento via oral NÃO é indicado, pois o antiviral não atravessa adequadamente a barreira hematoencefálica.',
          },
          {
            type: 'callout',
            tone: 'blue',
            title: 'Duração do Aciclovir e Outros Agentes Virais',
            items: [
              {
                label: 'PCR positivo (suspeita clínica confirmada)',
                text: 'Tratar por **21 dias**.',
              },
              {
                label: 'PCR negativo com quadro clínico sugestivo',
                text: 'Manter tratamento por **14–21 dias**, conforme indicação clínica.',
              },
              {
                label: 'PCR negativo com quadro e evolução pouco sugestivos',
                text: 'Suspender o tratamento.',
              },
              {
                label: 'Outros agentes virais',
                text: 'Discutir tratamento específico com a **SCIH**.',
              },
            ],
          },
        ],
      },
      {
        title: '5. Critérios de Internação e Seguimento',
        icon: 'logout',
        color: 'green',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Internação (Preferencialmente em UTIP)',
                badge: 'Encefalite',
                tone: 'red',
                text: '**Toda criança com suspeita de encefalite** deve ser internada para investigação clínica e tratamento específico, preferencialmente em **leito de cuidados intensivos**.',
              },
              {
                title: 'Acompanhamento Ambulatorial',
                badge: 'Meningite Viral Sem Alarme',
                tone: 'green',
                text: 'Pacientes **imunocompetentes** com meningite viral, **> 1 ano de idade**, sem sinais de alarme (bom estado geral, boa aceitação oral e sintomas leves) podem ser acompanhados ambulatorialmente com **reavaliação em 24–48 horas**.',
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Tunkel AR, Glaser CA, Bloch KC, Sejvar JJ, Marra CM, Roos KL, et al. The Management of Encephalitis: Clinical Practice Guidelines by the Infectious Diseases Society of America. Clin Infect Dis. 2008;47:303-27.',
      'Costa BK, Sato DK. Viral encephalitis: a practical review on diagnostic approach and treatment. J Pediatr (Rio J). 2020;96(S1):12-19.',
      'Venkatesan A, Tunkel AR, Bloch KC, et al. Case definitions, diagnostic algorithms, and priorities in encephalitis: consensus statement of the International Encephalitis Consortium. Clin Infect Dis. 2013;57:1114.',
      'Bronstein DE, Glaser CA. Encephalitis and meningoencephalitis. In: Feigin and Cherry’s Textbook of Pediatric Infectious Diseases, 8th ed. Philadelphia: Elsevier Saunders; 2019. p. 361.',
      'Cherry JD. Recognition and management of encephalitis in children. Adv Exp Med Biol. 2009;634:53.',
      'Mintegi S, García S, Martín MJ, et al. Clinical Prediction Rule for Distinguishing Bacterial From Aseptic Meningitis. Pediatrics. 2020;146.',
      'Glaser CA, Honarmand S, Anderson LJ, Schnurr DP, Forghani B, Cossen CK, et al. Beyond viruses: clinical profiles and etiologies associated with encephalitis. Clin Infect Dis. 2006;43:1565-77.',
    ],
  },

  // =========================================================================
  // 4. MENINGITE BACTERIANA (EINSTEIN)
  // =========================================================================
  'meningite-bacteriana-einstein': {
    id: 'meningite-bacteriana-einstein',
    title: 'Meningite Bacteriana (Einstein)',
    subtitle: 'em Crianças e Adolescentes · Protocolo HIAE',
    icon: '🦠',
    especialidade: 'Infectologia',
    color: 'red',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · CPTW371.1 · Set/2023',
    shortcut: {
      label: 'Dose Ceftriaxone',
      desc: 'Cálculo rápido de ceftriaxona EV',
      path: '/dosagens?drug=ceftriaxone',
    },
    intro:
      'Meningite é o processo inflamatório das membranas leptomeníngeas em resposta a um agente agressor, na maioria das vezes infeccioso. A **meningite bacteriana** é uma emergência médica cujo diagnóstico precoce e terapia antimicrobiana adequada reduzem diretamente a morbimortalidade.',
    sections: [
      {
        title: '1. Diagnóstico Clínico, Etiologia e Exame Físico',
        icon: 'stethoscope',
        color: 'red',
        blocks: [
          {
            type: 'text',
            content:
              '**História clínica típica:** febre, cefaleia, rigidez de nuca, vômitos, fotofobia, alteração do estado mental (confusão), convulsões, delírio, tremores e coma.',
          },
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                title: 'Recém-Nascidos',
                badge: 'Inespecífico',
                tone: 'rose',
                items: [
                  'Irritabilidade e letargia',
                  'Vômitos',
                  'Baixa resposta a estímulos',
                  'Abaulamento da fontanela',
                  'Reflexos anormais',
                ],
              },
              {
                title: 'Lactentes',
                badge: 'Atenção',
                tone: 'amber',
                items: [
                  'Febre ou hipotermia',
                  'Abaulamento da fontanela',
                  'Letargia ou irritabilidade',
                  'Convulsões e desconforto respiratório',
                  'Má alimentação e vômitos',
                ],
              },
              {
                title: 'Crianças Mais Velhas',
                badge: 'Clássico',
                tone: 'blue',
                items: [
                  'Febre e cefaleia',
                  'Fotofobia e meningismo',
                  'Náuseas / vômitos',
                  'Confusão, letargia ou irritabilidade',
                ],
              },
            ],
          },
          {
            type: 'kv',
            items: [
              {
                key: 'Principais Bactérias',
                value: 'Neisseria meningitidis, Streptococcus pneumoniae e Haemophilus influenzae',
              },
              {
                key: 'Principais Vírus (Diferencial)',
                value: 'Enterovírus não pólio (Coxsackie, Echovírus), Herpes simplex e Varicela-zoster',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Exame Físico e Sinais Meníngeos',
          },
          {
            type: 'list',
            items: [
              'Rigidez da nuca e dor no dorso;',
              {
                label: 'Sinal de Kernig',
                text: 'Flexão do quadril a 90° com dor subsequente à extensão do membro inferior.',
              },
              {
                label: 'Sinal de Brudzinski',
                text: 'Flexão involuntária dos joelhos e quadris após flexão passiva do pescoço em decúbito dorsal.',
              },
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Limitação do Exame em Lactentes',
            text: 'Principalmente em crianças **menores de 2 anos**, os sinais de irritação meníngea costumam **não ser evidentes**.',
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Alerta: Meningococcemia',
            text: 'Forma grave de infecção por *Neisseria meningitidis*, caracterizada por bacteremia e manifestações sistêmicas, **petéquias e equimoses**, podendo progredir rapidamente para **sepse e choque séptico**. Pode ou não estar associada à meningite.',
          },
        ],
      },
      {
        title: '2. Exames, Neuroimagem, BMS e Análise do LCR',
        icon: 'activity',
        color: 'blue',
        blocks: [
          {
            type: 'list',
            items: [
              '**Líquido cefalorraquidiano (LCR):** quimiocitológico, cultura e **Painel de meningoencefalites por PCR** (quando disponível).',
              '**Exames séricos:** hemocultura, hemograma, proteína C reativa (PCR), eletrólitos, **glicose (concomitante à punção lombar)**, função renal e coagulograma (se sinais de sangramento ou sufusões hemorrágicas).',
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Indicações de TC de Crânio ANTES da Punção Lombar',
            items: [
              'Coma ou rebaixamento do nível de consciência',
              'Derivação do fluido cérebro-espinhal',
              'Crises convulsivas',
              'Déficits focais',
              'Papiledema',
              'Lesões estruturais do SNC',
              'TCE ou neurocirurgia recente',
              'Distúrbio de coagulação ou trombocitopenias',
            ],
          },
          {
            type: 'subheading',
            text: 'Bacterial Meningitis Score (BMS)',
          },
          {
            type: 'text',
            content:
              'Escore clínico auxiliar para estimar o risco de meningite bacteriana em crianças. A **ausência de TODOS os 5 critérios abaixo** indica ser improvável a etiologia bacteriana:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Bacterioscopia (Gram) positiva;',
              'Neutrófilo absoluto no LCR **≥ 1.000 células/µL**;',
              'Proteína no LCR **≥ 80 mg/dL**;',
              'Neutrófilo absoluto no sangue periférico **≥ 10.000 células/µL**;',
              'História de convulsão antes ou no momento da avaliação.',
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Quando NÃO Utilizar o BMS',
            text: 'O escore **não pode ser aplicado** em: **menores de 3 meses**, **toxemia**, **imunossuprimidos**, **petéquias ou púrpuras**, **derivação liquórica ou neurocirurgia anterior**, **uso de antibiótico até 72 h antes da punção** ou **punção liquórica acidentada**.',
          },
          {
            type: 'table',
            color: 'blue',
            caption: 'Quimiocitológico do LCR Esperado por Etiologia*',
            headers: ['Parâmetro no LCR', 'Vírus', 'Bactéria', 'Fungo', 'Tuberculose'],
            alignments: ['left', 'left', 'left', 'left', 'left'],
            rows: [
              ['Celularidade (leucócitos/mm³)', '< 1.000', '> 1.000', '< 500', '< 300'],
              [
                'Diferencial',
                '20–40% neutrófilos\n(predomínio linfomonocitário)',
                '85–90% neutrófilos\n(predomínio polimorfonuclear)',
                '< 10–20% neutrófilos\n(predomínio linfomonocitário)',
                '< 10–20% neutrófilos\n(predomínio linfomonocitário)',
              ],
              ['Proteinorraquia (mg/dL)', 'Normal ou < 100', '> 100–150', '> 100–200', '> 200–300'],
              [
                'Glicorraquia (mg/dL)',
                'Normal (40–70)',
                'Baixo (geralmente 10–40, pode ser < 10)',
                'Muito baixo (< 10)',
                'Muito baixo (< 10)',
              ],
            ],
            note: '*Valores esperados para pacientes imunocompetentes e que não estão em uso de antibioticoterapia.',
          },
          {
            type: 'callout',
            tone: 'slate',
            title: 'Fórmula de Correção — Punção Liquórica Acidentada',
            text: '**Leucócitos LCR corrigido** = Leucócitos LCR − [ (Leucócitos sangue × Hemácias no LCR) / (Hemácias sangue × 1.000.000) ]',
          },
        ],
      },
      {
        title: '3. Manejo Inicial, Antibioticoterapia Empírica e Corticoide',
        icon: 'pill',
        color: 'red',
        blocks: [
          {
            type: 'callout',
            tone: 'red',
            title: 'Alocação, Isolamento e Início Imediato do Antibiótico',
            items: [
              '**Preferencialmente isolar o paciente.**',
              'Estáveis (assintomáticos ou sintomas leves, sinais vitais normais) → observação. Instáveis (sintomáticos ou alteração de sinais vitais) → **Sala de Emergência**.',
              '**Sepse, choque séptico, meningococcemia ou forte suspeita de meningite bacteriana:** **NÃO retardar a introdução do antibiótico** (administrar antes mesmo da punção liquórica).',
              'Dúvida diagnóstica em paciente estável → aguardar exames. Meningite viral → estabilização e controle sintomático.',
              '**Suporte clínico:** oxigenação, ventilação e circulação; acesso venoso; cabeceira elevada a 15–20°; tratar hipoglicemia, acidose e coagulopatia.',
            ],
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Esquema Empírico Geral (≥ 28 dias)',
                badge: 'Meningococo + Pneumococo resistente',
                tone: 'red',
                items: [
                  '**Vancomicina:** 60 mg/kg/dia EV, 6/6h (máx. **4 g/dia**)',
                  '**+ Ceftriaxona:** 100 mg/kg/dia EV, 12/12h (máx. **4 g/dia**)',
                  '**OU Cefotaxima:** 300 mg/kg/dia EV, 8/8h (máx. **12 g/dia**)',
                ],
                text: 'Após identificação do agente, guiar a terapia pelo antibiograma.',
              },
              {
                title: 'Recém-Nascidos (< 28 dias de vida)',
                badge: 'EGB + Listeria + BGN',
                tone: 'purple',
                text: 'Cobertura adicional para *Streptococcus* do grupo B, *Listeria*, bacilos Gram-negativos e germes do canal de parto:',
                items: [
                  '**Ampicilina:** 300 mg/kg/dia EV, 6/6h',
                  '**+ Cefotaxima:** 150 mg/kg/dia EV, 8/8h',
                ],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'blue',
            title: 'Corticoterapia Endovenosa — Dexametasona',
            items: [
              {
                label: 'Objetivos',
                text: 'Reduzir perda auditiva, complicações neurológicas e mortalidade (maior evidência de benefício em crianças para *Haemophilus influenzae* tipo b — Hib).',
              },
              {
                label: 'Momento da administração',
                text: 'Na suspeita de meningite bacteriana, junto à primeira dose de antibiótico (preferencialmente **antes** do antibiótico; pode ser prescrita até **4 horas após**).',
              },
              {
                label: 'Posologia',
                text: '**Dexametasona 0,15 mg/kg/dose EV, 6/6 horas, por 2 a 4 dias (dose máxima: 10 mg)**.',
              },
            ],
          },
        ],
      },
      {
        title: '4. Terapia Direcionada por Agente Etiológico',
        icon: 'book',
        color: 'indigo',
        blocks: [
          {
            type: 'table',
            color: 'indigo',
            caption: 'Recomendações Complementares Conforme Agente Identificado',
            headers: [
              'Organismo',
              'Local de Entrada',
              'Faixa Etária',
              'Condições Predisponentes',
              'Antibiótico Preferencial',
            ],
            alignments: ['left', 'left', 'left', 'left', 'left'],
            rows: [
              [
                'Neisseria meningitidis',
                'Nasofaringe',
                'Todas as idades',
                'Raramente deficiência de complemento',
                'Ceftriaxona 100 mg/kg/dia EV 12/12h',
              ],
              [
                'Streptococcus pneumoniae',
                'Nasofaringe; disseminação contígua de infecção local',
                'Todas as idades',
                'Condições predisponentes à bacteremia pneumocócica, fratura da placa cribiforme, implantes cocleares, fratura da base do crânio',
                '**Suscetível à ceftriaxona:** Ceftriaxona 100 mg/kg/dia EV 12/12h\n**Resistente/intermediário:** Ceftriaxona 100 mg/kg/dia EV 12/12h + Vancomicina 60 mg/kg/dia EV 6/6h',
              ],
              [
                'Haemophilus influenzae',
                'Nasofaringe; disseminação contígua de infecção local',
                'Adultos; bebês e crianças não vacinados',
                'Imunidade humoral diminuída',
                'Ceftriaxona 100 mg/kg/dia EV 12/12h',
              ],
              [
                'Listeria monocytogenes',
                'Trato gastrointestinal, placenta',
                'Idosos e neonatos',
                'Defeitos na imunidade celular (glicocorticoides, transplante), gravidez, doença hepática, alcoolismo, malignidade',
                'Ampicilina 300 mg/kg/dia EV 6/6h + Gentamicina 7,5 mg/kg/dia EV 8/8h',
              ],
              [
                'Staphylococcus aureus / Staphylococci coagulase-negativo',
                'Bacteremia, corpo estranho, pele (CoNS: corpo estranho)',
                'Todas as idades',
                'Endocardite, cirurgia e corpo estranho (especialmente derivações ventriculares), celulite, úlcera de decúbito',
                '**Sensível à oxacilina:** Oxacilina 200 mg/kg/dia EV 6/6h\n**Resistente à oxacilina:** Vancomicina 60 mg/kg/dia EV 6/6h',
              ],
              [
                'Bacilos Gram-negativos',
                'Vários',
                'Idosos e neonatos',
                'Doença médica avançada, neurocirurgia, derivações ventriculares, estrongiloidíase disseminada',
                '**Enterobactérias** *(consta "Enterococo" no texto original)*: Ceftriaxona 100 mg/kg/dia EV 12/12h\n**Pseudomonas:** Ceftazidima 150 mg/kg/dia EV 8/8h\n**ESBL:** Meropenem 120 mg/kg/dia EV 8/8h',
              ],
            ],
          },
        ],
      },
      {
        title: '5. Critérios de Internação e Quimioprofilaxia',
        icon: 'shield',
        color: 'amber',
        blocks: [
          {
            type: 'subheading',
            text: 'Critérios de Internação Hospitalar',
          },
          {
            type: 'list',
            items: [
              'Suspeita ou confirmação de meningite bacteriana;',
              'Toxemia ou encefalite;',
              'Necessidade de terapia antimicrobiana empírica;',
              'Necessidade de hidratação endovenosa ou analgesia;',
              'Ausência de aceitação via oral;',
              'Paciente imunocomprometido;',
              'Menores de 1 ano de idade.',
            ],
          },
          {
            type: 'callout',
            tone: 'amber',
            title: 'Indicação de Quimioprofilaxia para Meningococo',
            text: 'Indicada para **contatos prolongados (> 8 h) e íntimos**, comunicantes de creches e escolas e pessoas diretamente expostas às secreções do paciente que estiveram com o caso índice no período de **1 semana antes até 1 dia após o início da antibioticoterapia** — administrar em **até 24 h da exposição**. Profissionais de saúde recebem profilaxia apenas se realizaram **procedimentos invasivos sem EPI**. Para outras etiologias, discutir com a SCIH.',
          },
          {
            type: 'table',
            color: 'amber',
            caption: 'Esquema Preferencial de Quimioprofilaxia — Meningococo',
            headers: ['Medicamento', 'Grupo de Idade', 'Dose', 'Duração e Via'],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              ['Rifampicina', 'Bebês < 1 mês', '5 mg/kg 12/12h', '2 dias (4 doses), via oral'],
              ['Rifampicina', 'Bebês > 1 mês e crianças', '15–20 mg/kg (máx. 600 mg) 12/12h', '2 dias (4 doses), via oral'],
              ['Rifampicina', 'Adultos', '600 mg 12/12h', '2 dias (4 doses), via oral'],
              ['Ciprofloxacino', 'Bebês > 1 mês e crianças', '20 mg/kg (máx. 500 mg)', 'Dose oral única'],
              ['Ciprofloxacino', 'Adultos', '500 mg', 'Dose oral única'],
              ['Ceftriaxona', 'Crianças < 15 anos', '125 mg', 'Dose IM única'],
              ['Ceftriaxona', 'Adolescentes > 15 anos e adultos', '250 mg', 'Dose IM única'],
            ],
          },
        ],
      },
    ],
    references: [
      'Van de Beek D, Cabellos C, Dzupova O, Esposito S, Klein M, Kloek AT, et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect. 2016;22. doi:10.1016/j.cmi.2016.01.007.',
      'Nigrovic LE, Kuppermann N, Macias CG, et al. Clinical prediction rule for identifying children with cerebrospinal fluid pleocytosis at very low risk of bacterial meningitis. JAMA. 2007;297:52.',
      'Nigrovic LE, Kuppermann N, Malley R; Bacterial Meningitis Study Group of the Pediatric Emergency Medicine Collaborative Research Committee of the AAP. Children with bacterial meningitis presenting to the emergency department during the pneumococcal conjugate vaccine era. Acad Emerg Med. 2008;15:522.',
      'Nigrovic LE, Malley R, Kuppermann N. Meta-analysis of bacterial meningitis score validation studies. Arch Dis Child. 2012;97:799.',
      'Mintegi S, García S, Martín MJ, et al. Clinical Prediction Rule for Distinguishing Bacterial From Aseptic Meningitis. Pediatrics. 2020;146.',
      'Agüero G, Davenport MC, Del Valle ML, et al. Validation of a clinical prediction rule to distinguish bacterial from aseptic meningitis. Arch Argent Pediatr. 2010;108:40.',
      'American Academy of Pediatrics. Haemophilus influenzae infections. In: Red Book: 2021-2024 Report of the Committee on Infectious Diseases, 32nd ed. Itasca, IL: AAP; 2021. p. 345.',
      'American Academy of Pediatrics. Meningococcal infections. In: Red Book: 2021-2024 Report of the Committee on Infectious Diseases, 32nd ed. Itasca, IL: AAP; 2021. p. 519.',
      'American Academy of Pediatrics. Pneumococcal infections. In: Red Book: 2021-2024 Report of the Committee on Infectious Diseases, 32nd ed. Itasca, IL: AAP; 2021. p. 639.',
      'Instituto Adolfo Lutz. Informação da Vigilância das Pneumonias e Meningites Bacterianas (SIREVA 2022). Disponível em: http://www.ial.sp.gov.br/resources/insituto-adolfo-lutz/publicacoes/sireva_2022.pdf.',
    ],
  },

  // =========================================================================
  // 5. CRISE HIPERTENSIVA EM CRIANÇAS E ADOLESCENTES
  // =========================================================================
  'crise-hipertensiva': {
    id: 'crise-hipertensiva',
    title: 'Crise Hipertensiva',
    subtitle: 'Urgência e Emergência Hipertensiva em Crianças e Adolescentes',
    icon: '❤️‍🔥',
    especialidade: 'Cardiologia',
    color: 'red',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · CPTW 169.4 · Revisão Mai/2025',
    shortcut: {
      label: 'Pressão Arterial Pediátrica',
      desc: 'Percentis e estadiamento de PA por idade e estatura',
      path: '/pressao-arterial',
    },
    intro:
      'Elevação súbita da pressão arterial (PA) em relação ao basal, com potencial para causar lesão aguda de órgãos-alvo, normalmente em valores acima da hipertensão estágio 2 (**PA > p95 + 20 mmHg ou > 140 × 90 mmHg**, confirmada por método auscultatório se possível, ou aumento da PA basal acompanhado de sintomas de lesão de órgão-alvo sem outra explicação).',
    sections: [
      {
        title: '1. Classificação e Fatores de Risco',
        icon: 'alert',
        color: 'red',
        blocks: [
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Urgência Hipertensiva',
                badge: 'Sem Lesão de Órgão-Alvo',
                tone: 'amber',
                text: 'Assintomática ou oligossintomática (cefaleia, náuseas, vômitos), **sem evidência de lesões agudas de órgãos-alvo** em exames complementares.',
              },
              {
                title: 'Emergência Hipertensiva',
                badge: 'Lesão Aguda de Órgão-Alvo',
                tone: 'red',
                text: 'Quadro **com evidência de lesões agudas de órgãos-alvo**, seja em exames complementares ou pelos sinais e sintomas do paciente.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Principais Fatores de Risco',
          },
          {
            type: 'list',
            items: [
              'Doenças renais agudas, crônicas e renovasculares;',
              'Insuficiência cardíaca;',
              'Doenças reumatológicas;',
              'Doenças oncológicas, em especial **feocromocitoma e paraganglioma**;',
              'História pregressa de prematuridade;',
              'Hipertensão monogênica (hiperaldosteronismo primário, hiperplasia adrenal congênita, entre outras);',
              'Síndrome de Cushing.',
            ],
          },
        ],
      },
      {
        title: '2. Lesões de Órgãos-Alvo e Exames Complementares',
        icon: 'stethoscope',
        color: 'orange',
        blocks: [
          {
            type: 'text',
            content:
              'Os sintomas mais frequentes são **irritabilidade e inapetência em lactentes**, e **cefaleia, tontura, fadiga, náuseas e vômitos em crianças e adolescentes** (podem ocorrer tanto na urgência quanto na emergência hipertensiva).',
          },
          {
            type: 'table',
            color: 'orange',
            caption: 'Sinais Clínicos Associados a Lesões de Órgãos-Alvo',
            headers: ['Órgão / Sistema', 'Sinais e Sintomas', 'Diagnósticos Associados'],
            alignments: ['left', 'left', 'left'],
            rows: [
              [
                'Cérebro e SNC',
                'Cefaleia, tontura e náuseas/vômitos; alteração do nível de consciência, convulsões, alteração visual aguda, sinal neurológico focal, paralisia de nervo facial',
                'Encefalopatia hipertensiva, PRES (Síndrome de Encefalopatia Posterior Reversível), AVE',
              ],
              [
                'Olhos',
                'Alteração visual aguda, papiledema, hemorragia e exsudatos retinianos',
                'Isquemia aguda do nervo óptico, hemorragia retiniana, AVE',
              ],
              [
                'Cardiovascular',
                'Dispneia, taquipneia, dor torácica, palpitações, bulhas em galope à ausculta, choque cardiogênico',
                'Isquemia miocárdica aguda, disfunção aguda de ventrículo esquerdo (VE)',
              ],
              [
                'Respiratório',
                'Taquidispneia, estertoração bibasal, dessaturação',
                'Edema agudo de pulmão',
              ],
              [
                'Renal',
                'Hematúria, oligúria, dor em flancos\nPoliúria, polidipsia e cefaleia',
                'Injúria renal aguda\nSíndrome hiponatrêmica hipertensiva',
              ],
            ],
          },
          {
            type: 'subheading',
            text: 'Exames Complementares para Investigação de Lesões de Órgãos-Alvo',
          },
          {
            type: 'list',
            items: [
              'Radiografia de tórax e eletrocardiograma (ECG);',
              'Ecocardiograma (assim que possível);',
              'Ultrassonografia de rins e vias urinárias com Doppler de vasos renais;',
              'TC de crânio se sintomas neurológicos (considerar **ressonância magnética** se suspeita de PRES);',
              'Fundo de olho;',
              'Ureia e creatinina;',
              'Sódio, potássio, fósforo, cálcio total e iônico, magnésio, cloro e gasometria venosa;',
              'Urina I, urocultura e pesquisa toxicológica se indicado;',
              'Hemograma e reticulócitos;',
              'Considerar **Beta-HCG** em meninas adolescentes.',
            ],
          },
        ],
      },
      {
        title: '3. Fluxograma de Atendimento e Metas Pressóricas',
        icon: 'gitbranch',
        color: 'red',
        blocks: [
          {
            type: 'callout',
            tone: 'red',
            title: 'Alocação Obrigatória em UTIP',
            text: '**Todos os pacientes com crise hipertensiva devem ser internados, sem exceção, em Unidade de Terapia Intensiva Pediátrica (UTIP).**',
          },
          {
            type: 'steps',
            title: 'Conduta Estruturada na Crise Hipertensiva',
            steps: [
              {
                step: '1',
                label: 'Avaliação Inicial e Diferenciação (Urgência vs. Emergência)',
                tone: 'red',
                text: 'Confirmar PA > p95 + 20 mmHg ou > 140 × 90 mmHg (preferencialmente por método auscultatório) ou aumento agudo da PA basal com sintomas sem outra causa. Pesquisar sintomas e exames sugestivos de lesão aguda de órgão-alvo.',
              },
              {
                step: '2',
                label: 'Emergência Hipertensiva — Estabilização e Terapia Contínua',
                tone: 'red',
                items: [
                  'Alocação em **sala de emergência**, oferta de O2 e suporte ventilatório se necessário.',
                  'Obter acessos venosos para coleta de exames e drogas anti-hipertensivas EV.',
                  'Obter monitorização invasiva da PA (**PAI em artéria radial**).',
                  'Monitorização contínua: neurológica (Escala de Coma de Glasgow), cardiorrespiratória (FC, FR, monitor cardíaco, oximetria) e renal (controle de diurese e balanço hídrico rigoroso).',
                  'Iniciar **Nitroprussiato de sódio EV em infusão contínua: 0,5–8 mcg/kg/min**.',
                  'Tratar complicações associadas (crises convulsivas, insuficiência cardíaca, hipervolemia, insuficiência renal aguda ou crônica agudizada).',
                ],
              },
              {
                step: '3',
                label: 'Metas de Redução Gradual da PA na Emergência',
                tone: 'orange',
                items: [
                  '**1ª etapa (6–8 h):** reduzir **25% da redução total planejada**.',
                  '**2ª etapa (24–48 h):** reduzir lentamente até atingir **p95 ou 130 × 80 mmHg**.',
                  '**3ª etapa (> 48 h):** iniciar medicação VO, manter **PA < p95** e reduzir infusão EV até suspender.',
                ],
              },
              {
                step: '4',
                label: 'Urgência Hipertensiva — Manejo Inicial',
                tone: 'amber',
                items: [
                  'Se **tolera via oral:** iniciar medicação VO (ver tabela abaixo).',
                  'Se **não tolera via oral:** administrar medicação EV (bolus ou infusão contínua).',
                  'Reduzir gradualmente até **p95 ou 130 × 80 mmHg**.',
                  'Solicitar internação em **UTIP**.',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '4. Medicações no Manejo da Urgência Hipertensiva',
        icon: 'pill',
        color: 'blue',
        blocks: [
          {
            type: 'table',
            color: 'blue',
            caption: 'Posologia, Dose Máxima e Perfil Farmacocinético',
            headers: ['Mecanismo de Ação', 'Medicamento', 'Posologia', 'Dose Máxima', 'Início / Duração'],
            alignments: ['left', 'left', 'left', 'center', 'center'],
            rows: [
              ['IECA', 'Enalapril (VO)', '0,08–0,6 mg/kg/dia 12/12h', '40 mg/dia', '60 min / 12–24 h'],
              ['BRA', 'Losartana (VO)', '0,7–1,4 mg/kg/dia 24/24h', '100 mg/dia', '6 h / 24 h'],
              ['Betabloqueador', 'Propranolol (VO)', '1–4 mg/kg/dia 8/8h ou 12/12h', '640 mg/dia', '1–2 h / 6–12 h'],
              ['Betabloqueador', 'Atenolol (VO)', '0,5–2 mg/kg/dia 12/12h ou 24/24h', '100 mg/dia', '< 1 h / 24 h'],
              ['Betabloqueador', 'Esmolol (EV)', '100–500 mcg/kg/min', '1.000 mcg/kg/min', '2–10 min / 10–30 min'],
              ['Betabloqueador', 'Metoprolol (VO)', '0,5–1 mg/kg/dose', '6 mg/kg/dia', '60 min / 3–6 h'],
              ['Bloqueador de canal de cálcio', 'Anlodipino (VO)', '0,1–0,6 mg/kg/dia 24/24h', '5–10 mg/dia', '24 h / 24–72 h'],
              ['Bloqueador de canal de cálcio', 'Nifedipino (VO)', '0,1–0,25 mg/kg/dose 6/6h', '1 mg/kg/dia', '20–30 min / 3–8 h'],
              ['Diurético', 'Furosemida (EV)', '0,5–5 mg/kg/dia 12/12h', '6 mg/kg/dose', '5 min / 6 h'],
              ['Diurético', 'Hidroclorotiazida (VO)', '1–3 mg/kg/dia 24/24h', '50 mg/dia', '2–6 h / 8 h'],
              ['Diurético', 'Espironolactona (VO)', '1–3 mg/kg/dia 12/12h ou 24/24h', '100 mg/dia', '—'],
              ['Bloqueador alfa-central', 'Clonidina (VO)', '2–5 mcg/kg/dose 6/6h ou 8/8h', '0,8 mg/dose', '15–30 min / 6–8 h'],
              ['Vasodilatador direto', 'Hidralazina (EV)', '0,2–0,6 mg/kg 6/6h EV', '50 mg/dia', '5–20 min / 1–4 h'],
              ['Vasodilatador direto', 'Hidralazina (VO)', '0,75–7,5 mg/kg/dia VO', '50 mg/dia', '10–80 min / 12 h'],
            ],
            note: 'IECA: Inibidor da Enzima Conversora da Angiotensina · BRA: Bloqueador dos Receptores de Angiotensina. Na emergência hipertensiva, utiliza-se Nitroprussiato de sódio EV em infusão contínua (0,5–8 mcg/kg/min).',
          },
        ],
      },
    ],
    references: [
      'Flynn JT, Kaelber DC, Baker-Smith CM, et al. Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents. Pediatrics. 2017;140(3):e20171904.',
      'Pediatr Nephrol. 2011 Jul 20 (Epub ahead of print).',
      'J Pediatr. 2011;78(5):569-75.',
      'Front Pediatr. 2020;8:588911.',
      'Front Pediatr. 2022;10:880678.',
      'Hypertensive crisis in children and adolescents. Pediatric Nephrology. 2019.',
    ],
  },

  // =========================================================================
  // 6. TAQUIARRITMIAS NA CRIANÇA
  // =========================================================================
  taquiarritmias: {
    id: 'taquiarritmias',
    title: 'Taquiarritmias na Criança',
    subtitle: 'Cuidado na Sala de Emergência (TSV, TV e Taquicardia Sinusal)',
    icon: '💓',
    especialidade: 'Cardiologia',
    color: 'rose',
    source: 'Hospital Israelita Albert Einstein (SBIBAE) · CPTW 259.2 · Revisão Ago/2024',
    shortcut: {
      label: 'Sinais Vitais Pediátricos',
      desc: 'Frequência cardíaca normal por idade',
      path: '/sinais-vitais',
    },
    intro:
      'Taquiarritmia é definida como **frequência cardíaca acima do habitual para a idade**. Pode ter curso benigno ou evoluir com deterioração hemodinâmica rápida, culminando em parada cardiorrespiratória (PCR).',
    sections: [
      {
        title: '1. Causas, Quadro Clínico e Estratificação de Risco',
        icon: 'heart',
        color: 'rose',
        blocks: [
          {
            type: 'text',
            content:
              '**Principais causas:** febre, anemia, ansiedade, exercício físico, uso de medicações, intoxicações, distúrbios metabólicos e eletrolíticos, doenças endocrinológicas, entre outras.',
          },
          {
            type: 'cards',
            cols: 2,
            items: [
              {
                title: 'Sintomas em Lactentes',
                badge: 'Inespecíficos',
                tone: 'amber',
                items: ['Dificuldade para mamar', 'Irritabilidade', 'Taquipneia'],
              },
              {
                title: 'Sintomas em Crianças Maiores',
                badge: 'Cardiorrespiratórios',
                tone: 'rose',
                items: ['Desconforto respiratório', 'Dor torácica', 'Síncope'],
              },
            ],
          },
          {
            type: 'callout',
            tone: 'red',
            title: 'Sinais de Instabilidade Hemodinâmica',
            items: [
              'Pulso fino e perfusão periférica lentificada (**> 2 segundos**)',
              'Hipotensão arterial e alteração da coloração da pele',
              'Aumento da frequência respiratória e alteração da ausculta pulmonar',
              'Hepatomegalia',
              'Alteração do nível de consciência (irritabilidade ou sonolência)',
            ],
          },
          {
            type: 'table',
            color: 'rose',
            caption: 'Frequência Cardíaca Normal por Faixa Etária',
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
        title: '2. Abordagem Inicial e Reconhecimento de Ritmos',
        icon: 'activity',
        color: 'blue',
        blocks: [
          {
            type: 'list',
            items: [
              'Garantir **via aérea patente** e oxigenação (**SatO2 entre 94–99%**);',
              'Monitorização cardíaca contínua, pressão arterial e oximetria de pulso;',
              'Acesso vascular (**IV/IO**) — **não retardar a cardioversão** no paciente instável;',
              '**ECG de 12 derivações** — sem retardar o início da terapia.',
            ],
          },
          {
            type: 'kv',
            items: [
              {
                key: 'QRS Estreito (< 0,09 s / 90 ms) · RR Regular',
                value:
                  'Diferenciar **Taquicardia Sinusal** (tratar causa de base) de **Taquicardia Supraventricular (TSV)**: geralmente FC **> 220 bpm** em RN/lactentes e **> 180 bpm** em crianças.',
              },
              {
                key: 'QRS Largo (> 0,09 s / 90 ms)',
                value: '**Taquicardia Ventricular (TV)** até prova em contrário.',
              },
            ],
          },
        ],
      },
      {
        title: '3. Fluxograma de Manejo na Sala de Emergência',
        icon: 'gitbranch',
        color: 'red',
        blocks: [
          {
            type: 'steps',
            title: 'Decisão Terapêutica Baseada no QRS e na Estabilidade Hemodinâmica',
            steps: [
              {
                step: 'TS',
                label: 'QRS Estreito (< 0,09 s) — Taquicardia Sinusal (RR variável / causa identificável)',
                tone: 'green',
                text: '**Tratar a causa de base** (febre, dor, hipovolemia, anemia, hipóxia, etc.).',
              },
              {
                step: 'TSV+',
                label: 'QRS Estreito (< 0,09 s) — TSV ESTÁVEL (Sem instabilidade hemodinâmica)',
                tone: 'blue',
                items: [
                  '**Manobra vagal** (sem retardar terapia).',
                  '**Adenosina:** 0,1 mg/kg EV rápido em bolus com flush (máx. **6 mg**); podendo repetir **0,2 mg/kg** (máx. **12 mg**).',
                  '**Alternativa farmacológica:** Amiodarona **5 mg/kg EV em 20–60 minutos** (máx. 150 mg).',
                  'Avaliação com **cardiopediatra** ou cardiologista de retaguarda.',
                ],
              },
              {
                step: 'TSV!',
                label: 'QRS Estreito (< 0,09 s) — TSV INSTÁVEL (Com instabilidade hemodinâmica)',
                tone: 'red',
                items: [
                  'Considerar **manobra vagal** (sem retardar terapia).',
                  '**Adenosina 0,1 mg/kg EV/IO** somente se acesso vascular **imediatamente disponível**.',
                  '**Cardioversão elétrica sincronizada: 0,5 J/kg** (sedação prévia se possível: **Cetamina 0,5–1 mg/kg EV**).',
                  'Sem reversão: **Cardioversão 1 J/kg**.',
                  'Persistência: **Amiodarona 5 mg/kg EV em 20 minutos**.',
                ],
              },
              {
                step: 'TV+',
                label: 'QRS Largo (> 0,09 s) — TV ESTÁVEL (Sem instabilidade hemodinâmica)',
                tone: 'amber',
                items: [
                  'Avaliação com **cardiopediatra** ou cardiologista de retaguarda.',
                  '**Amiodarona:** 5 mg/kg EV em 20–60 minutos; repetir se necessário 5 mg/kg até **15 mg/kg**.',
                  '**Alternativa:** Lidocaína **1 mg/kg EV em bolus** a cada 5–10 minutos (máx. **3 mg/kg**).',
                  'Considerar **cardioversão elétrica (0,5–1 J/kg)** com sedação prévia.',
                  'Considerar **Adenosina** apenas se ritmo regular e **QRS monomórfico**.',
                ],
              },
              {
                step: 'TV!',
                label: 'QRS Largo (> 0,09 s) — TV INSTÁVEL (Com instabilidade hemodinâmica)',
                tone: 'red',
                items: [
                  '**Cardioversão elétrica sincronizada imediata: 0,5 a 1 J/kg** (doses subsequentes: aumentar para **2 J/kg**; sedação se possível com Cetamina 0,5–1 mg/kg EV).',
                  '**Outras medicações:** Amiodarona **5 mg/kg EV em 20–60 minutos** (alternativa: **Lidocaína 1 mg/kg EV bolus** a cada 5–10 min, máx. **3 mg/kg**).',
                ],
              },
            ],
          },
        ],
      },
      {
        title: '4. Manobras Vagais',
        icon: 'wind',
        color: 'teal',
        blocks: [
          {
            type: 'table',
            color: 'teal',
            headers: ['Manobra', 'Técnica', 'Contraindicações'],
            alignments: ['left', 'left', 'left'],
            rows: [
              [
                'Valsalva Modificado',
                'Com paciente inicialmente sentado, realizar expiração forçada contra glote fechada (pressão de 30–40 mmHg ou soprando seringa de 10 mL até mover o êmbolo) por **15 segundos**; em seguida, deitar em posição supina e elevar os membros inferiores.',
                'Estenose aórtica, retinopatia, glaucoma, IAM < 4 semanas, drenos intra-abdominais ou cirurgia abdominal recente.',
              ],
              [
                'Valsalva Clássico',
                'Com paciente sentado, realizar aumento da pressão intratorácica (expiração forçada contra glote fechada com 30–40 mmHg ou movendo êmbolo de seringa de 10 mL) por **15 segundos**.',
                'Estenose aórtica, retinopatia, glaucoma, IAM < 4 semanas, drenos intra-abdominais ou cirurgia abdominal recente.',
              ],
              [
                'Reflexo do Mergulho',
                'Aplicação de gelo ou toalha gelada sobre o rosto.',
                'Nenhuma.',
              ],
            ],
          },
        ],
      },
      {
        title: '5. Medicações EV e Técnica de Administração da Adenosina',
        icon: 'pill',
        color: 'purple',
        blocks: [
          {
            type: 'table',
            color: 'purple',
            caption: 'Antiarrítmicos Endovenosos — Posologia, Efeitos Adversos e Contraindicações',
            headers: ['Medicação', 'Dosagem / Preparo', 'Efeitos Adversos Potenciais', 'Contraindicações'],
            alignments: ['left', 'left', 'left', 'left'],
            rows: [
              [
                'Adenosina',
                'Inicial: **0,1 mg/kg EV** em 1–2 seg + flush rápido (máx. 6 mg)\n2ª dose: **0,2 mg/kg EV** em bolus + flush (máx. 12 mg)',
                'Bloqueio AV, flushing, dor precordial, hipotensão, dispneia, broncoespasmo, roubo de fluxo coronário (em geral transitórios pela meia-vida extremamente curta).',
                'Sibilância ativa, bloqueio AV (BAV), síndromes de pré-excitação.',
              ],
              [
                'Amiodarona',
                'Ataque: **5 mg/kg EV** em 20–60 min *(tabela de ataque: 10–20 min; máx. 15 mg/kg/dia)*\nDiluição padrão: 150 mg em SG 5% qsp 100 mL (1,5 mg/mL)',
                'Hipotensão, bradicardia, alargamento do intervalo QT, *torsades de pointes*.',
                '*Torsades de pointes*.',
              ],
            ],
          },
          {
            type: 'callout',
            tone: 'purple',
            title: 'Passo a Passo — Administração da Adenosina (Sistema de 3 Vias)',
            items: [
              {
                label: 'Opção A — Administração Sequencial',
                text: 'Montar torneira de 3 vias (Adenosina + NaCl 0,9% + acesso venoso). Abrir a via da adenosina e injetar rapidamente a dose calculada; imediatamente após, abrir a via da salina e administrar o flush rápido de NaCl 0,9%.',
              },
              {
                label: 'Opção B — Todas as Vias Abertas',
                text: 'Configurar a torneira de 3 vias para manter as três vias abertas simultaneamente. Injetar rapidamente a adenosina enquanto, simultaneamente/imediatamente após, empurra-se o flush de NaCl 0,9% para garantir chegada imediata ao coração.',
              },
            ],
          },
        ],
      },
      {
        title: '6. Tabelas Rápidas de Diluição por Peso (Adenosina, Amiodarona e Cetamina)',
        icon: 'zap',
        color: 'indigo',
        blocks: [
          {
            type: 'table',
            color: 'rose',
            caption: 'Adenosina (0,1 mg/kg · 3 mg/mL · Ampola 2 mL · Solução Pura 3 mg/mL)',
            headers: ['Peso (kg)', 'Dose 1ª (mg)', 'Volume (mL)'],
            alignments: ['center', 'center', 'center'],
            rows: [
              ['3 kg', '0,3 mg', '0,1 mL'],
              ['4–5 kg', '0,4 mg', '0,15 mL'],
              ['6–7 kg', '0,6 mg', '0,2 mL'],
              ['8–10 kg', '0,9 mg', '0,3 mL'],
              ['11–13 kg', '1,2 mg', '0,4 mL'],
              ['13–15 kg', '1,5 mg', '0,5 mL'],
              ['15–18 kg', '1,8 mg', '0,6 mL'],
              ['19–23 kg', '2,1 mg', '0,7 mL'],
              ['24–29 kg', '2,5 mg', '0,9 mL'],
              ['30–36 kg', '3 mg', '1 mL'],
            ],
            note: 'Dose máxima: 6 mg na 1ª dose e 12 mg na 2ª dose.',
          },
          {
            type: 'table',
            color: 'indigo',
            caption: 'Amiodarona (5 mg/kg · 50 mg/mL · Ampola 3 mL · Diluição qsp 100 mL SG 5% → 1,5 mg/mL)',
            headers: ['Peso (kg)', 'Dose (mg)', 'Volume (mL)'],
            alignments: ['center', 'center', 'center'],
            rows: [
              ['3 kg', '15 mg', '10 mL'],
              ['4 kg', '20 mg', '13,3 mL'],
              ['5 kg', '25 mg', '16,6 mL'],
              ['6–7 kg', '30 mg', '20 mL'],
              ['8–9 kg', '45 mg', '30 mL'],
              ['10–11 kg', '50 mg', '33,3 mL'],
              ['12–14 kg', '60 mg', '40 mL'],
              ['15–18 kg', '75 mg', '50 mL'],
              ['19–23 kg', '105 mg', '70 mL'],
              ['24–29 kg', '135 mg', '90 mL'],
              ['30–36 kg', '150 mg', '100 mL'],
            ],
            note: 'Dose máxima diária: 15 mg/kg/dia.',
          },
          {
            type: 'table',
            color: 'amber',
            caption: 'Cetamina para Sedação na Cardioversão (0,5 mg/kg · 50 mg/mL · Ampola 2 mL · Diluição qsp 10 mL → 10 mg/mL)',
            headers: ['Peso (kg)', 'Dose (mg)', 'Volume (mL)'],
            alignments: ['center', 'center', 'center'],
            rows: [
              ['3 kg', '1,5 mg', '0,15 mL'],
              ['4 kg', '2 mg', '0,2 mL'],
              ['5 kg', '2,5 mg', '0,25 mL'],
              ['6–7 kg', '3 mg', '0,3 mL'],
              ['8–9 kg', '4 mg', '0,4 mL'],
              ['10–11 kg', '5 mg', '0,5 mL'],
              ['12–14 kg', '7 mg', '0,7 mL'],
              ['15–18 kg', '9 mg', '0,9 mL'],
              ['19–23 kg', '11 mg', '1,1 mL'],
              ['24–29 kg', '14 mg', '1,4 mL'],
              ['30–36 kg', '17 mg', '1,7 mL'],
            ],
          },
        ],
      },
      {
        title: '7. Alocação Adequada e Alta',
        icon: 'logout',
        color: 'green',
        blocks: [
          {
            type: 'cards',
            cols: 3,
            items: [
              {
                title: 'UTI Pediátrica',
                badge: 'Crítico',
                tone: 'red',
                text: 'Taquicardia supraventricular (TSV), taquicardia ventricular (TV) ou pós-PCR.',
              },
              {
                title: 'Enfermaria / Apartamento',
                badge: 'Investigação',
                tone: 'amber',
                text: 'Estabilidade hemodinâmica com necessidade de investigação etiológica ou monitorização.',
              },
              {
                title: 'Alta Hospitalar',
                badge: 'Elucidada',
                tone: 'green',
                text: 'Taquicardia sinusal após elucidação e controle da causa de base.',
              },
            ],
          },
        ],
      },
    ],
    references: [
      'Doniger SJ, Sharieff GQ. Pediatric Dysrhythmias. Pediatr Clin North Am. 2006;53:85-105.',
      'Hunt EA, Nelson KL, Shilkofski NA, et al. Recognition and initial management of cardiac emergencies in children. Minerva Pediatr. 2009;61:141-62.',
      'Mazor S, Mazor R. Approach to the child with tachycardia. UpToDate. 2015.',
      'Maeda WT, Gonçalves RC, Atik E, Ebaid M. Disritmias Cardíacas. In: Matsumoto T, Carvalho WB, Hirschheimer MR (eds). Terapia Intensiva Pediátrica. São Paulo: Atheneu; 1997. p. 86-99.',
      'Ralston M, Hazinski MF, Zaritsky AL, Schexnayder SM, Kleinman ME (eds). Recognition and Management of Bradyarrhythmias and Tachyarrhythmias. PALS Provider Manual. American Heart Association; 2006. p. 115-52.',
      'Topjian AA, Raymond TT, Atkins D, Chan M, Duff JP, Joyner BL, et al. Part 4: Pediatric Basic and Advanced Life Support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(suppl 2):S469-S523. doi:10.1161/CIR.0000000000000901.',
    ],
  },
};

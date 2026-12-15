export type Language = "pt" | "en";
export type PillarId = "automacao" | "dados";
export type ProjectTheme =
  | "vendas"
  | "operacional"
  | "marketing"
  | "bellabeat"
  | "envase"
  | "cadeira"
  | "controle420";

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
  detail: LocalizedText;
}

export interface GalleryItem {
  id: string;
  image: string;
  tag: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface WorkflowStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
  highlight: LocalizedText;
}

export interface CaseStudy {
  id: string;
  number: string;
  pillar: PillarId;
  theme: ProjectTheme;
  categoryBadge: LocalizedText;
  eyebrow: LocalizedText;
  title: LocalizedText;
  shortDesc: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  thumbnail: string | null;
  externalUrl?: string;
  externalLabel?: LocalizedText;
  metadata: {
    context: LocalizedText;
    period: LocalizedText;
    role: LocalizedText;
    deliverables: LocalizedText;
  };
  metrics: ProjectMetric[];
  quote: LocalizedText;
  gallery: GalleryItem[];
  workflowSteps?: WorkflowStep[];
}

export interface PillarConfig {
  id: PillarId;
  label: LocalizedText;
  shortTag: LocalizedText;
  icon: string;
  avatarSkin: string;
  floatVariant: "a" | "b";
  accentHint: string;
}

export const assetUrl = (relativePath: string) => {
  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  const cleanPath = relativePath.startsWith("/") ? relativePath.slice(1) : relativePath;
  return `${cleanBase}${cleanPath}`;
};

export const PROFILE = {
  name: "ALISSON OLIVEIRA",
  displayName: "Alisson Michel de Oliveira",
  tag: "[ALISSON]",
  email: "contatealisson@gmail.com",
  location: "Sorocaba – SP",
  avatarBase: "images/ali0.png",
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "/in/alissonmichel",
      href: "https://www.linkedin.com/in/alissonmichel/",
    },
    {
      id: "github",
      label: "GitHub",
      value: "/alissonmichel",
      href: "https://github.com/alissonmichel",
    },
    {
      id: "kaggle",
      label: "Kaggle",
      value: "/catinhu",
      href: "https://www.kaggle.com/catinhu",
    },
  ],
};

export const UI_COPY = {
  nav: {
    portfolio: { pt: "Portfólio", en: "Portfolio" },
    about: { pt: "Sobre & Contato", en: "About & Contact" },
    copied: { pt: "COPIADO!", en: "COPIED!" },
    backToOrbit: { pt: "Voltar para a órbita", en: "Back to orbit" },
    backToHomeOrbit: { pt: "Voltar para a órbita inicial", en: "Back to home orbit" },
    nextCase: { pt: "Próximo Case", en: "Next Case" },
  },
  home: {
    promptIdle: {
      pt: "✦ SELECIONE UM PILAR • CLIQUE PARA EXPLORAR",
      en: "✦ SELECT A PILLAR • CLICK TO EXPLORE",
    },
    promptActive: {
      pt: "✦ ÓRBITA ATIVA • CLIQUE NO PILAR OU ESC PARA RECOLHER",
      en: "✦ ORBIT ACTIVE • CLICK PILLAR OR ESC TO COLLAPSE",
    },
    subtitle: {
      pt: "Engenharia de Controle e Automação • CLP, Sistemas Embarcados & Análise de Dados",
      en: "Control & Automation Engineering • PLC, Embedded Systems & Data Analysis",
    },
    status: {
      pt: "[STATUS: ONLINE // SOROCABA, SP // 2026]",
      en: "[STATUS: ONLINE // SOROCABA, SP // 2026]",
    },
    closeBranch: { pt: "Fechar ramificação", en: "Close branch" },
  },
  about: {
    badge: { pt: "SOROCABA, SP • ENGENHARIA & DADOS", en: "SOROCABA, SP • ENGINEERING & DATA" },
    roleSubtitle: {
      pt: "Engenharia de Controle e Automação • Automação Industrial & Análise de Dados",
      en: "Control & Automation Engineering • Industrial Automation & Data Analysis",
    },
    directContact: { pt: "CONTATO DIRETO & REDES", en: "DIRECT CONTACT & LINKS" },
    copyBtn: { pt: "COPIAR", en: "COPY" },
    eyebrow: { pt: "SOBRE MIM // TRAJETÓRIA", en: "ABOUT ME // BACKGROUND" },
    headline: {
      pt: "Engenharia de automação, lógica industrial e análise de dados aplicadas a problemas reais.",
      en: "Automation engineering, industrial logic, and data analysis applied to real-world systems.",
    },
    paragraphs: [
      {
        pt: "Bacharel em Engenharia de Controle e Automação (2023) e Técnico em Automação Industrial (2024), com base anterior em Técnico em Informática (2015). Atuo conectando instrumentação, CLP, sistemas embarcados e inteligência de dados.",
        en: "Bachelor in Control and Automation Engineering (2023) and Industrial Automation Technician (2024), with an earlier IT Technician degree (2015). I bridge instrumentation, PLC logic, embedded systems, and data intelligence.",
      },
      {
        pt: "Em automação industrial, desenvolvo lógicas em Ladder (Clic02, EasySoft, CODESYS), mapeamento de I/O, controle analógico 4–20 mA, parametrização de inversores em simulação, diagramas elétricos (AutoCAD, CADe SIMU) e firmware em C++ para Arduino.",
        en: "In industrial automation, I build Ladder logic (Clic02, EasySoft, CODESYS), I/O mapping, 4–20 mA analog control loops, simulated VFD parameterization, electrical schematics (AutoCAD, CADe SIMU), and C++ firmware for Arduino.",
      },
      {
        pt: "Em análise de dados, transformo indicadores operacionais e comerciais em dashboards interativos no Power BI (DAX e Power Query), planilhas avançadas em Excel e estudos exploratórios em R (Tidyverse) publicados no Kaggle.",
        en: "In data analysis, I turn operational and commercial metrics into interactive Power BI dashboards (DAX & Power Query), advanced Excel reports, and exploratory R (Tidyverse) studies published on Kaggle.",
      },
    ],
    competencies: [
      {
        eyebrow: { pt: "AUTOMAÇÃO & EMBARCADOS", en: "AUTOMATION & EMBEDDED" },
        items: [
          {
            pt: "CLP & Ladder (Clic02, EasySoft, CODESYS, Omron CP1H): I/O, selo, temporizadores e intertravamento",
            en: "PLC & Ladder (Clic02, EasySoft, CODESYS, Omron CP1H): I/O, latching, timers & interlocking",
          },
          {
            pt: "Acionamentos & Sinais: 4–20 mA, conversão A/D, sensores laser/Hall e inversores (WEG CFW300, Mitsubishi E800)",
            en: "Drives & Signals: 4–20 mA, A/D conversion, laser/Hall sensors & VFDs (WEG CFW300, Mitsubishi E800)",
          },
          {
            pt: "Embarcados: Arduino Uno (C++), leitura ADC, PWM, controle de direção e freio em motores brushless",
            en: "Embedded: Arduino Uno (C++), ADC reading, PWM, direction & braking control for brushless motors",
          },
          {
            pt: "CAD & Documentação: AutoCAD, CADe SIMU, diagramas elétricos, layout de quadro e IHM Omron NB",
            en: "CAD & Docs: AutoCAD, CADe SIMU, electrical diagrams, panel layout & Omron NB HMI",
          },
        ],
      },
      {
        eyebrow: { pt: "DADOS & EXPERIÊNCIA", en: "DATA & EXPERIENCE" },
        items: [
          {
            pt: "Análise de Dados: Power BI (DAX, Power Query, ETL), Excel (30h), R (Tidyverse) e Kaggle",
            en: "Data Analysis: Power BI (DAX, Power Query, ETL), Excel (30h), R (Tidyverse) & Kaggle",
          },
          {
            pt: "Estagiário em EHS — Varian Medical Systems (12/2018 – 01/2019): indicadores de segurança, inspeções e DDS",
            en: "EHS Intern — Varian Medical Systems (12/2018 – 01/2019): safety KPIs, inspection reports & DDS",
          },
          {
            pt: "Agente de Organização Escolar — EE Julia Rios Athayde (03/2022 – 09/2022): padronização de registros e logística",
            en: "School Organization Agent — EE Julia Rios Athayde (03/2022 – 09/2022): record standardization & logistics",
          },
          {
            pt: "Idiomas: Inglês avançado • Espanhol intermediário",
            en: "Languages: Advanced English • Intermediate Spanish",
          },
        ],
      },
    ],
    educationTitle: { pt: "FORMAÇÃO & CERTIFICAÇÕES", en: "EDUCATION & CERTIFICATIONS" },
    educationItems: [
      {
        title: { pt: "Engenharia de Controle e Automação (Bacharelado)", en: "B.S. in Control & Automation Engineering" },
        org: { pt: "Faculdade Anhanguera de Sorocaba • 2023", en: "Anhanguera University Sorocaba • 2023" },
      },
      {
        title: { pt: "Técnico em Automação Industrial", en: "Industrial Automation Technician" },
        org: { pt: "ETEC Armando Pannunzio • 2024", en: "ETEC Armando Pannunzio • 2024" },
      },
      {
        title: { pt: "Técnico em Informática", en: "IT Technician" },
        org: { pt: "ETEC Fernando Prestes • 2015", en: "ETEC Fernando Prestes • 2015" },
      },
      {
        title: { pt: "Microsoft Excel (30h) & Power BI (5h)", en: "Microsoft Excel (30h) & Power BI (5h)" },
        org: { pt: "Escola Virtual • 2024", en: "Escola Virtual • 2024" },
      },
    ],
    toolsTitle: { pt: "COMPETÊNCIAS & FERRAMENTAS", en: "SKILLS & TOOLS" },
  },
  caseView: {
    metaContext: { pt: "CONTEXTO / INSTITUIÇÃO", en: "CONTEXT / INSTITUTION" },
    metaPeriod: { pt: "STACK / EQUIPAMENTOS", en: "STACK / HARDWARE" },
    metaRole: { pt: "ATUAÇÃO", en: "ROLE & SCOPE" },
    metaDeliverables: { pt: "ENTREGÁVEIS", en: "DELIVERABLES" },
    metricsTitle: { pt: "INDICADORES & ESPECIFICAÇÕES DO PROJETO", en: "KEY METRICS & SPECIFICATIONS" },
    galleryTitle: { pt: "GALERIA CURATORIAL // CLIQUE PARA AMPLIAR", en: "CURATORIAL GALLERY // CLICK TO EXPAND" },
    clickToZoom: { pt: "CLIQUE PARA AMPLIAR ↗", en: "CLICK TO EXPAND ↗" },
    workflowTitle: { pt: "ARQUITETURA & ETAPAS DO PROJETO", en: "ARCHITECTURE & PROJECT STAGES" },
    externalCtaFallback: { pt: "Ver publicação original", en: "View original publication" },
    closeEsc: { pt: "FECHAR [ESC]", en: "CLOSE [ESC]" },
  },
};

export const TOOLS_STACK: LocalizedText[] = [
  { pt: "CLP & Ladder", en: "PLC & Ladder" },
  { pt: "CODESYS", en: "CODESYS" },
  { pt: "Arduino / C++", en: "Arduino / C++" },
  { pt: "Sinal 4–20 mA", en: "4–20 mA Loop" },
  { pt: "AutoCAD & CADe SIMU", en: "AutoCAD & CADe SIMU" },
  { pt: "Inversores (CFW300 / E800)", en: "VFDs (CFW300 / E800)" },
  { pt: "Power BI", en: "Power BI" },
  { pt: "DAX & Power Query", en: "DAX & Power Query" },
  { pt: "Excel", en: "Excel" },
  { pt: "R (Tidyverse)", en: "R (Tidyverse)" },
  { pt: "SQL", en: "SQL" },
  { pt: "Kaggle", en: "Kaggle" },
];

export const PILLARS: PillarConfig[] = [
  {
    id: "automacao",
    label: { pt: "AUTOMAÇÃO", en: "AUTOMATION" },
    shortTag: { pt: "CLP, 4–20 mA & EMBARCADOS", en: "PLC, 4–20 mA & EMBEDDED" },
    icon: "images/icone1.png",
    avatarSkin: "images/ali1.png",
    floatVariant: "a",
    accentHint: "#F97316",
  },
  {
    id: "dados",
    label: { pt: "DADOS", en: "DATA" },
    shortTag: { pt: "POWER BI, DAX & R", en: "POWER BI, DAX & R" },
    icon: "images/icone2.png",
    avatarSkin: "images/ali2.png",
    floatVariant: "b",
    accentHint: "#4F8BFF",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  // ======================== AUTOMAÇÃO (PDF) ========================
  {
    id: "linha-de-envase",
    number: "01",
    pillar: "automacao",
    theme: "envase",
    categoryBadge: { pt: "AUTOMAÇÃO • CLP & LADDER", en: "AUTOMATION • PLC & LADDER" },
    eyebrow: { pt: "CASE 01 // AUTOMAÇÃO INDUSTRIAL (2021)", en: "CASE 01 // INDUSTRIAL AUTOMATION (2021)" },
    title: { pt: "Automação de Linha de Envase", en: "Bottling Line Automation" },
    shortDesc: {
      pt: "CLP WEG CLIC02 (6E/5S), lógica Ladder com RTO, 3× CFW300, CADe SIMU e painel 1000×600 mm.",
      en: "WEG CLIC02 PLC (6I/5O), Ladder logic with RTO timer, 3× CFW300, CADe SIMU & 1000×600 mm panel.",
    },
    summary: {
      pt: "Projeto completo de automação para envase automatizado de frascos em três esteiras com mesa de esferas transferidoras (Anhanguera, 2021). Integra CLP WEG CLIC02 220V, três inversores WEG CFW300 acionando motores WEG W22 1,5 CV, bomba peristáltica dosadora MS TECNOPON LDP-201-3, sensores Pepperl+Fuchs e MetalTex, além do diagrama elétrico e dimensionamento completo do quadro em CAD.",
      en: "End-to-end automation design for liquid bottling across three conveyors and a ball-transfer table (Anhanguera, 2021). Integrates a WEG CLIC02 220V PLC, three WEG CFW300 VFDs driving 1.5 HP WEG W22 motors, an MS TECNOPON LDP-201-3 peristaltic pump, Pepperl+Fuchs and MetalTex sensors, plus full CAD panel layouts and power schematics.",
    },
    tags: ["WEG CLIC02", "Ladder (RTO)", "WEG CFW300", "CADe SIMU", "AutoCAD"],
    thumbnail: "images/icone1.png",
    metadata: {
      context: { pt: "Projeto Acadêmico — Anhanguera (2021)", en: "Academic Project — Anhanguera (2021)" },
      period: { pt: "CLP WEG CLIC02 • 3× CFW300 • CADe SIMU & AutoCAD", en: "WEG CLIC02 PLC • 3× CFW300 • CADe SIMU & AutoCAD" },
      role: { pt: "Dimensionamento, Ladder, Inversores & Quadro CAD", en: "Sizing, Ladder Logic, VFD Setup & CAD Panel" },
      deliverables: { pt: "Lista de I/O, Ladder, Esquema Força/Comando & Quadro", en: "I/O List, Ladder, Power/Control Schematics & Panel" },
    },
    metrics: [
      {
        label: { pt: "CLP & Entradas/Saídas", en: "PLC & I/O Map" },
        value: "6E / 5S",
        detail: { pt: "WEG CLIC02 220V (I:1/0–I:1/5 e O:2/1–O:2/5)", en: "WEG CLIC02 220V (I:1/0–I:1/5 & O:2/1–O:2/5)" },
      },
      {
        label: { pt: "Lógica & Segurança", en: "Logic & Safety" },
        value: "RTO + Selo",
        detail: { pt: "Temporizador retentivo T4:0 (Preset 100) e emergência", en: "Retentive timer T4:0 (Preset 100) & E-stop interlock" },
      },
      {
        label: { pt: "Acionamento", en: "Motor Drives" },
        value: "3× CFW300",
        detail: { pt: "Parametrização para motores WEG W22 1,5 CV (600/850/1000 rpm)", en: "Parameterized for WEG W22 1.5 HP motors (600/850/1000 rpm)" },
      },
      {
        label: { pt: "Quadro Elétrico", en: "Control Panel" },
        value: "1000×600",
        detail: { pt: "Gabinete 1000×600×250 mm documentado em CAD (escala 1:4 / 1:8)", en: "1000×600×250 mm enclosure documented in CAD (1:4 / 1:8)" },
      },
    ],
    quote: {
      pt: "Segurança e previsibilidade no ciclo de envase nascem do intertravamento correto entre sensores fotoelétricos, temporização retentiva e parada de emergência antes mesmo da montagem física.",
      en: "Safety and predictability in a bottling cycle begin with proper interlocking between photoelectric sensors, retentive timers, and emergency stop logic before physical assembly.",
    },
    gallery: [
      {
        id: "envase-planta",
        image: "projects/envase-planta-3d.png",
        tag: { pt: "MODELAGEM 3D // LAYOUT DA LINHA", en: "3D MODELING // LINE LAYOUT" },
        title: { pt: "Arquitetura da Linha de Envase", en: "Bottling Line Architecture" },
        description: {
          pt: "Vista isométrica dos três transportadores, mesa de esferas transferidoras, posicionamento dos sensores de barreira/nível, bomba peristáltica e painel elétrico.",
          en: "Isometric view of the three conveyors, ball-transfer table, barrier/level sensors, peristaltic pump, and control enclosure.",
        },
      },
      {
        id: "envase-ladder",
        image: "projects/envase-ladder.png",
        tag: { pt: "CONTROLE // LINGUAGEM LADDER", en: "CONTROL // LADDER LOGIC" },
        title: { pt: "Lógica Ladder com Selo e Temporizador RTO", en: "Ladder Logic with Latching & RTO Timer" },
        description: {
          pt: "Programa com selo principal (O:2/0), detecção de presença e nível, ciclo da envasadora (O:2/1), temporizador retentivo T4:0 acionando o atuador linear (O:2/2) e intertravamento de parada.",
          en: "Program with master latch (O:2/0), presence and level sensing, filling cycle (O:2/1), retentive timer T4:0 driving the linear actuator (O:2/2), and safety interlocks.",
        },
      },
      {
        id: "envase-forca",
        image: "projects/envase-diagrama-eletrico.png",
        tag: { pt: "CADe SIMU // DIAGRAMA DE FORÇA 220V", en: "CADe SIMU // 220V POWER SCHEMATIC" },
        title: { pt: "Alimentação Trifásica, Proteções e Inversores", en: "Three-Phase Power, Protection & VFDs" },
        description: {
          pt: "Circuito de potência em 220 V com disjuntores-motores Q1–Q4, contator KM e relé térmico F para a bomba (M1), além dos três inversores G1–G3 alimentando as esteiras M2–M4.",
          en: "220 V power circuit featuring motor-circuit breakers Q1–Q4, contactor KM and overload relay F for pump M1, plus three VFDs G1–G3 driving conveyors M2–M4.",
        },
      },
      {
        id: "envase-ios",
        image: "projects/envase-ios-clp.jpg",
        tag: { pt: "AUTOCAD // CONEXÃO DE I/Os", en: "AUTOCAD // PLC I/O WIRING" },
        title: { pt: "Mapeamento Elétrico no CLP WEG CLIC02", en: "WEG CLIC02 PLC I/O Wiring" },
        description: {
          pt: "Ligação das 6 entradas digitais (Ligar, Stop, Barreira 1, Nível, Barreira 2 e Emergência) e 5 saídas a relé Q1–Q5 (Bomba, Atuador e 3 Inversores).",
          en: "Wiring of 6 digital inputs (Start, Stop, Barrier 1, Level, Barrier 2, E-Stop) and 5 relay outputs Q1–Q5 (Pump, Actuator, and 3 VFDs).",
        },
      },
      {
        id: "envase-quadro",
        image: "projects/envase-alocacao-elementos.jpg",
        tag: { pt: "AUTOCAD // PAINEL ELÉTRICO", en: "AUTOCAD // PANEL LAYOUT" },
        title: { pt: "Alocação Interna e Dimensionamento do Quadro", en: "Internal Enclosure Layout & Sizing" },
        description: {
          pt: "Distribuição interna em escala 1:4 dos disjuntores, contator, relé térmico, CLP e três inversores WEG CFW300 dentro do painel de 1000×600×250 mm.",
          en: "1:4 scale internal layout of breakers, contactor, thermal relay, PLC, and three WEG CFW300 drives inside the 1000×600×250 mm enclosure.",
        },
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: { pt: "Dimensionamento & Lista de I/O", en: "Sizing & I/O List" },
        description: {
          pt: "Especificação da bomba MS TECNOPON LDP-201-3, atuador Vinitrônica V0 (100 N / 300 mm), sensores Pepperl+Fuchs ML7 e MetalTex PAB-5M no CLP WEG CLIC02.",
          en: "Specified MS TECNOPON LDP-201-3 pump, Vinitrônica V0 actuator (100 N / 300 mm), Pepperl+Fuchs ML7 & MetalTex PAB-5M sensors on WEG CLIC02.",
        },
        highlight: { pt: "6 Entradas • 5 Saídas", en: "6 Inputs • 5 Outputs" },
      },
      {
        step: "02",
        title: { pt: "Lógica Ladder & Simulação", en: "Ladder Logic & Simulation" },
        description: {
          pt: "Implementação de selo elétrico, temporizador retentivo RTO T4:0 (base 0,1 s, Preset 100) para expulsão do frasco e intertravamento por emergência e falta de peça.",
          en: "Implemented latching, retentive timer RTO T4:0 (0.1s base, Preset 100) for bottle ejection, and interlocking for E-stop and empty-line detection.",
        },
        highlight: { pt: "Intertravamento & RTO", en: "Interlock & RTO" },
      },
      {
        step: "03",
        title: { pt: "CFW300, CADe SIMU & AutoCAD", en: "CFW300, CADe SIMU & AutoCAD" },
        description: {
          pt: "Parametrização completa dos 3 inversores CFW300 (P002, P134, P135, P156, P400–P404) para motores W22 de 1,5 CV e pranchas de força, porta e alocação do painel.",
          en: "Full CFW300 parameterization (P002, P134, P135, P156, P400–P404) for 1.5 HP W22 motors plus power, door, and internal enclosure CAD drawings.",
        },
        highlight: { pt: "AutoCAD / CADe SIMU", en: "AutoCAD / CADe SIMU" },
      },
    ],
  },
  {
    id: "cadeira-motorizada-m06",
    number: "02",
    pillar: "automacao",
    theme: "cadeira",
    categoryBadge: { pt: "EMBARCADOS • ARDUINO & C++", en: "EMBEDDED • ARDUINO & C++" },
    eyebrow: { pt: "CASE 02 // TCC SISTEMAS EMBARCADOS (2024)", en: "CASE 02 // CAPSTONE EMBEDDED (2024)" },
    title: { pt: "Motorização de Cadeira de Rodas (M06)", en: "Motorized Wheelchair Firmware (M06)" },
    shortDesc: {
      pt: "Firmware integral em C++ (Arduino Uno), joystick Hall, filtro passa-baixa, PWM e 2× BLDC 36V.",
      en: "Full C++ firmware (Arduino Uno), Hall joystick, low-pass filter, PWM & dual 36V BLDC hub motors.",
    },
    summary: {
      pt: "Trabalho de Conclusão de Curso na ETEC Armando Pannunzio (2024, equipe de 6 integrantes) propondo a automação acessível de uma cadeira de rodas manual com tração de hoverboard (bateria 36V e dois motores hub brushless) controlada por drivers BLDC 6–60V. Fui responsável integral pelo firmware em C++ no Arduino Uno, leitura analógica dos sensores de efeito Hall, filtragem, calibração de faixa morta e controle de velocidade/freio via PWM.",
      en: "Capstone project at ETEC Armando Pannunzio (2024, 6-member team) delivering an accessible manual wheelchair motorization using a 36V battery, dual hoverboard BLDC hub motors, and 6–60V motor drivers. I authored the complete Arduino Uno C++ firmware handling Hall-sensor ADC acquisition, low-pass filtering, deadzone calibration, and PWM speed/brake control.",
    },
    tags: ["Arduino Uno", "C++", "PWM", "Sensores Hall", "BLDC 36V"],
    thumbnail: "images/icone1.png",
    metadata: {
      context: { pt: "TCC — ETEC Armando Pannunzio (2024 • Grupo de 6)", en: "Capstone — ETEC Armando Pannunzio (2024 • Team of 6)" },
      period: { pt: "Arduino Uno • C++ • Drivers BLDC 6–60V • 36V", en: "Arduino Uno • C++ • 6–60V BLDC Drivers • 36V" },
      role: { pt: "Responsável Integral pelo Firmware Embarcado", en: "Lead Embedded Firmware Developer" },
      deliverables: { pt: "Firmware C++, Calibração Hall & Protótipo Funcional", en: "C++ Firmware, Hall Calibration & Working Prototype" },
    },
    metrics: [
      {
        label: { pt: "Controlador", en: "Microcontroller" },
        value: "Arduino",
        detail: { pt: "Firmware C++ com filtro passa-baixa (α = 0,1–0,5)", en: "C++ firmware with low-pass filter (α = 0.1–0.5)" },
      },
      {
        label: { pt: "Joystick Magnético", en: "Magnetic Joystick" },
        value: "Hall / ADC",
        detail: { pt: "Calibração X/Y (489/506) e faixa morta anti-deriva", en: "X/Y calibration (489/506) with anti-drift deadzone" },
      },
      {
        label: { pt: "Drivers & Tração", en: "Drivers & Drive" },
        value: "2× BLDC",
        detail: { pt: "Placas 6–60V com PWM, DIR, BRAKE, STOP e pinos Hall", en: "6–60V BLDC boards with PWM, DIR, BRAKE, STOP & Hall" },
      },
      {
        label: { pt: "Acessibilidade", en: "Cost Reduction" },
        value: "~R$ 2 mil",
        detail: { pt: "Alternativa acessível frente a R$ 5,8 mil–R$ 23 mil de mercado", en: "Accessible build vs. R$ 5.8k–R$ 23k retail units" },
      },
    ],
    quote: {
      pt: "Calibrar a faixa morta do joystick Hall, filtrar o sinal analógico e coordenar PWM, direção e freio eletrônico garante dirigibilidade segura e acessível no protótipo real.",
      en: "Calibrating the Hall joystick deadzone, filtering analog readings, and coordinating PWM, direction, and electronic braking ensures safe, affordable mobility on the real prototype.",
    },
    gallery: [
      {
        id: "m06-tracao",
        image: "projects/m06-tracao-montada.jpg",
        tag: { pt: "PROTÓTIPO // INTEGRAÇÃO MECÂNICA", en: "PROTOTYPE // MECHANICAL BUILD" },
        title: { pt: "Módulo Motorizado Acoplado à Cadeira", en: "Motorized Drive Module Mounted to Wheelchair" },
        description: {
          pt: "Estrutura metálica em aço acoplada internamente sob a cadeira manual, mantendo as rodas de tração apoiadas no piso para maior estabilidade e conforto.",
          en: "Internal steel sub-frame mounted beneath the manual wheelchair, keeping both brushless drive wheels planted for stability and comfort.",
        },
      },
      {
        id: "m06-motor",
        image: "projects/m06-motor-hoverboard.jpg",
        tag: { pt: "ATUADOR // HUB MOTOR BRUSHLESS", en: "ACTUATOR // BRUSHLESS HUB MOTOR" },
        title: { pt: "Estator Trifásico e Sensores Hall Internos", en: "Three-Phase Stator & Internal Hall Board" },
        description: {
          pt: "Motor hub de hoverboard aberto revelando os enrolamentos de cobre do estator e a placa interna com três sensores Hall (Ha, Hb, Hc) para comutação eletrônica.",
          en: "Disassembled hoverboard hub motor showing copper stator windings and the internal triple Hall-sensor board (Ha, Hb, Hc) for electronic commutation.",
        },
      },
      {
        id: "m06-driver",
        image: "projects/m06-driver-bldc.jpg",
        tag: { pt: "POTÊNCIA // CONTROLADORA BLDC 6–60V", en: "POWER // 6–60V BLDC CONTROLLER" },
        title: { pt: "Placa Controladora de Motor Brushless", en: "Brushless Motor Driver Board" },
        description: {
          pt: "Hardware de potência com capacitor de barramento 1000 µF / 63 V, bornes de fase (MA/MB/MC), alimentação 36 V e interface PWM, DIR, BRAKE e STOP com o Arduino.",
          en: "Power stage featuring 1000 µF / 63 V bus capacitor, three-phase terminals (MA/MB/MC), 36 V supply, and PWM, DIR, BRAKE, and STOP control lines from the Arduino.",
        },
      },
      {
        id: "m06-hall",
        image: "projects/m06-pcb-hall.jpg",
        tag: { pt: "SENSORIAMENTO // PCB DE EFEITO HALL", en: "SENSING // HALL-EFFECT PCB" },
        title: { pt: "Placa Circular com Duplo Sensor Hall", en: "Circular Dual Hall-Sensor Board" },
        description: {
          pt: "Circuito impresso do joystick reaproveitado com dois sensores de efeito Hall em 90°, gerando tensões proporcionais nos canais analógicos A0 e A1 do Arduino.",
          en: "Repurposed joystick PCB with orthogonal dual Hall-effect sensors feeding proportional X/Y analog signals into Arduino channels A0 and A1.",
        },
      },
      {
        id: "m06-joystick",
        image: "projects/m06-joystick-interno.jpg",
        tag: { pt: "INTERFACE // MECÂNICA DO JOYSTICK", en: "INTERFACE // JOYSTICK GIMBAL" },
        title: { pt: "Conjunto Mecânico com Ímãs Permanentes", en: "Dual-Axis Magnetic Gimbal Assembly" },
        description: {
          pt: "Interior do joystick evidenciando os dois ímãs móveis que variam o campo magnético sobre a placa Hall ao inclinar o manche nos eixos vertical e horizontal.",
          en: "Joystick housing internals showing the dual permanent magnets that shift magnetic flux across the Hall PCB along vertical and horizontal axes.",
        },
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: { pt: "Aquisição Hall & Filtro Passa-Baixa", en: "Hall Acquisition & Low-Pass Filter" },
        description: {
          pt: "Leitura em A0/A1 (centro calibrado em 489 e 506), aplicação de filtro digital passa-baixa para eliminar ruídos e faixa morta (470–510 / 480–520) garantindo repouso seguro.",
          en: "Sampled A0/A1 (calibrated center at 489 & 506) with a digital low-pass filter and neutral deadzone (470–510 / 480–520) preventing unintended starts.",
        },
        highlight: { pt: "ADC & Filtro Digital", en: "ADC & Digital Filter" },
      },
      {
        step: "02",
        title: { pt: "Lógica Direcional, PWM & Freio", en: "Directional Logic, PWM & Braking" },
        description: {
          pt: "Mapeamento dos comandos para frente, ré e curvas esquerda/direita nas saídas PWM (pinos 5 e 11), controle DIR, liberação/acionamento de BRAKE e chave STOP.",
          en: "Mapped forward, reverse, left, and right maneuvers to PWM outputs (pins 5 & 11), DIR polarity, electronic BRAKE actuation, and STOP safety gating.",
        },
        highlight: { pt: "PWM • DIR • BRAKE", en: "PWM • DIR • BRAKE" },
      },
      {
        step: "03",
        title: { pt: "Integração 36V & Testes Práticos", en: "36V Integration & Field Tests" },
        description: {
          pt: "Validação em bancada e protótipo montado com bateria 36V e dois motores hub BLDC, comprovando manobrabilidade e baixo custo construtivo.",
          en: "Bench and chassis validation running on a 36V battery and dual BLDC hub motors, proving reliable handling at a fraction of commercial cost.",
        },
        highlight: { pt: "Protótipo Validado", en: "Validated Prototype" },
      },
    ],
  },
  {
    id: "controle-4-20ma",
    number: "03",
    pillar: "automacao",
    theme: "controle420",
    categoryBadge: { pt: "INSTRUMENTAÇÃO • 4–20 mA & CLP", en: "INSTRUMENTATION • 4–20 mA & PLC" },
    eyebrow: { pt: "CASE 03 // INSTRUMENTAÇÃO INDUSTRIAL (2023)", en: "CASE 03 // INDUSTRIAL INSTRUMENTATION (2023)" },
    title: { pt: "Sistema de Controle 4–20 mA", en: "4–20 mA Industrial Control Loop" },
    shortDesc: {
      pt: "Laser Keyence LT-TB2000C, CLP Omron CP1H, inversor Mitsubishi E800, IHM Omron NB e fonte Delta 24 Vcc.",
      en: "Keyence LT-TB2000C laser, Omron CP1H PLC, Mitsubishi E800 VFD, Omron NB HMI & Delta 24 Vdc.",
    },
    summary: {
      pt: "Projeto experimental de controle de velocidade em malha analógica 4–20 mA desenvolvido na Anhanguera (2023, equipe de 3 integrantes). Integra sensor a laser Keyence LT-TB2000C medindo distância sobre alvo de 50 cm, CLP Omron CP1H para conversão A/D e escalonamento 0–100%, inversor Mitsubishi E800 com motor Oriental Motor, fonte Delta 24 Vcc e supervisão em tempo real na IHM Omron NB Series.",
      en: "Experimental 4–20 mA analog speed control loop developed at Anhanguera (2023, team of 3). Integrates a Keyence LT-TB2000C laser measuring distance across a 50 cm target, an Omron CP1H PLC for A/D conversion and 0–100% scaling, a Mitsubishi E800 VFD driving an Oriental Motor, a Delta 24 Vdc supply, and real-time supervision on an Omron NB HMI.",
    },
    tags: ["Omron CP1H", "Keyence Laser", "Mitsubishi E800", "4–20 mA", "IHM Omron NB"],
    thumbnail: "images/icone1.png",
    metadata: {
      context: { pt: "Projeto Acadêmico — Anhanguera (2023 • Grupo de 3)", en: "Academic Project — Anhanguera (2023 • Team of 3)" },
      period: { pt: "Omron CP1H • Keyence • Mitsubishi E800 • Delta 24V", en: "Omron CP1H • Keyence • Mitsubishi E800 • Delta 24V" },
      role: { pt: "Conversão A/D, Documentação & Apresentação", en: "A/D Scaling, Documentation & Presentation" },
      deliverables: { pt: "Malha 4–20 mA, Curva 0–100% & Documentação", en: "4–20 mA Loop, 0–100% Curve & Tech Docs" },
    },
    metrics: [
      {
        label: { pt: "Sinal Padrão", en: "Analog Standard" },
        value: "4–20 mA",
        detail: { pt: "Escala linear 4/8/12/16/20 mA ↔ 0/25/50/75/100%", en: "Linear scale 4/8/12/16/20 mA ↔ 0/25/50/75/100%" },
      },
      {
        label: { pt: "Sensoriamento", en: "Sensing" },
        value: "Keyence",
        detail: { pt: "Sensor laser LT-TB2000C em alvo de 50 cm (24 Vcc)", en: "LT-TB2000C laser sensor on 50 cm target (24 Vdc)" },
      },
      {
        label: { pt: "Controlador & IHM", en: "PLC & HMI" },
        value: "Omron",
        detail: { pt: "CLP Omron CP1H + supervisão em IHM Omron NB", en: "Omron CP1H PLC + Omron NB HMI monitoring" },
      },
      {
        label: { pt: "Atuador & Aferição", en: "Drive & Audit" },
        value: "E800",
        detail: { pt: "Mitsubishi E800 + Oriental Motor aferidos em mA", en: "Mitsubishi E800 + Oriental Motor verified in mA" },
      },
    ],
    quote: {
      pt: "Com zero vivo em 4 mA e detecção automática de ruptura abaixo dessa faixa, a malha 4–20 mA garante imunidade a ruído e controle proporcional confiável entre distância e rotação.",
      en: "With live-zero at 4 mA and automatic wire-break diagnostics below that threshold, the 4–20 mA loop delivers noise-immune, reliable proportional control between distance and motor speed.",
    },
    gallery: [
      {
        id: "420-arquitetura",
        image: "projects/controle-4-20ma-arquitetura.png",
        tag: { pt: "ARQUITETURA // MALHA DE CORRENTE", en: "ARCHITECTURE // CURRENT LOOP" },
        title: { pt: "Fluxo Completo Sensor → CLP → Inversor & IHM", en: "End-to-End Flow: Sensor → PLC → VFD & HMI" },
        description: {
          pt: "Integração da fonte Delta 24 Vcc, sensor a laser Keyence LT-TB2000C por cabo blindado, CLP Omron CP1H, inversor Mitsubishi E800, IHM Omron NB e aferição com alicate miliamperímetro.",
          en: "Integration of the Delta 24 Vdc PSU, shielded Keyence LT-TB2000C laser loop, Omron CP1H PLC, Mitsubishi E800 VFD, Omron NB HMI, and clamp mA meter verification.",
        },
      },
      {
        id: "420-calibracao",
        image: "projects/controle-4-20ma-calibracao.png",
        tag: { pt: "METROLOGIA // ESCALA 0–100%", en: "METROLOGY // 0–100% SCALING" },
        title: { pt: "Curva Linear de Calibração e Diagnóstico", en: "Linear Calibration Curve & Fault Detection" },
        description: {
          pt: "Correlação verificada entre corrente de malha (4, 8, 12, 16 e 20 mA) e escala percentual (0%, 25%, 50%, 75% e 100%), com zona de diagnóstico para falha abaixo de 4 mA.",
          en: "Verified correlation between loop current (4, 8, 12, 16, 20 mA) and engineering scale (0%, 25%, 50%, 75%, 100%), including open-loop fault detection below 4 mA.",
        },
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: { pt: "Transmissão Laser 4–20 mA", en: "4–20 mA Laser Transmission" },
        description: {
          pt: "Alimentação em 24 Vcc (Delta) e leitura de distância pelo sensor laser Keyence LT-TB2000C transmitida em corrente por cabo blindado para alta imunidade a ruídos EMI.",
          en: "24 Vdc supply (Delta) powering the Keyence LT-TB2000C laser transmitter over shielded twisted cabling for high EMI noise immunity.",
        },
        highlight: { pt: "LT-TB2000C • 24 Vcc", en: "LT-TB2000C • 24 Vdc" },
      },
      {
        step: "02",
        title: { pt: "Conversão A/D & Escala no CP1H", en: "A/D Conversion & CP1H Scaling" },
        description: {
          pt: "Digitalização do sinal analógico no CLP Omron CP1H com conversão linear de 4–20 mA para 0–100% e envio da referência proporcional de velocidade ao inversor Mitsubishi E800.",
          en: "Analog-to-digital conversion inside the Omron CP1H PLC scaling 4–20 mA to 0–100% and commanding proportional frequency to the Mitsubishi E800.",
        },
        highlight: { pt: "Omron CP1H → E800", en: "Omron CP1H → E800" },
      },
      {
        step: "03",
        title: { pt: "IHM NB & Validação com Miliamperímetro", en: "NB HMI & Clamp Meter Validation" },
        description: {
          pt: "Monitoramento em tempo real de frequência (Hz), distância e status na IHM Omron NB, validando os cinco patamares de calibração (4 a 20 mA) com alicate miliamperímetro.",
          en: "Real-time frequency (Hz), distance, and PLC status display on the Omron NB HMI, cross-checked across all five 4–20 mA steps using a clamp milliampere meter.",
        },
        highlight: { pt: "IHM Omron NB • 0–100%", en: "Omron NB HMI • 0–100%" },
      },
    ],
  },

  // ======================== DADOS (ZIP) ========================
  {
    id: "auto-solutions",
    number: "04",
    pillar: "dados",
    theme: "vendas",
    categoryBadge: { pt: "DADOS & BI • POWER BI", en: "DATA & BI • POWER BI" },
    eyebrow: { pt: "CASE 04 // BUSINESS INTELLIGENCE", en: "CASE 04 // BUSINESS INTELLIGENCE" },
    title: { pt: "Dashboard de Vendas — Auto Solutions", en: "Sales Dashboard — Auto Solutions" },
    shortDesc: {
      pt: "Performance comercial plurianual, lucratividade por segmento e ranking por produto e país.",
      en: "Multi-year sales performance, segment profitability & product/country rankings.",
    },
    summary: {
      pt: "Análise completa de performance de vendas ao longo dos anos, destacando faturamento bruto vs. custo de bens vendidos, segmento mais lucrativo (Governo) e volume de unidades por veículo e país.",
      en: "Comprehensive multi-year sales performance analysis highlighting gross revenue vs. cost of goods sold, top profitable segment (Government), and unit volume by vehicle and country.",
    },
    tags: ["Power BI", "Power Query", "DAX"],
    thumbnail: "projects/auto-solutions.png",
    externalUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7339100190672392193/",
    externalLabel: { pt: "Ver publicação no LinkedIn", en: "View LinkedIn post" },
    metadata: {
      context: { pt: "Auto Solutions (Varejo Automotivo Global)", en: "Auto Solutions (Global Automotive Retail)" },
      period: { pt: "Power BI • Power Query • DAX", en: "Power BI • Power Query • DAX" },
      role: { pt: "Faturamento, Custos & Lucratividade", en: "Revenue, Cost & Profitability" },
      deliverables: { pt: "Painel Executivo & Storytelling Visual", en: "Executive Dashboard & Visual Storytelling" },
    },
    metrics: [
      {
        label: { pt: "Vendas Brutas", en: "Gross Sales" },
        value: "R$ 39,56 Bi",
        detail: { pt: "Volume consolidado no período", en: "Consolidated period revenue" },
      },
      {
        label: { pt: "Custo dos Bens", en: "Cost of Goods" },
        value: "R$ 25,38 Bi",
        detail: { pt: "Comparativo direto por produto", en: "Direct cost comparison by product" },
      },
      {
        label: { pt: "Lucro Total", en: "Total Profit" },
        value: "R$ 14,18 Bi",
        detail: { pt: "Segmento líder: Governo (R$ 5,82 Bi)", en: "Leading segment: Government (R$ 5.82B)" },
      },
      {
        label: { pt: "Top Produto", en: "Top Product" },
        value: "338,24 Mil",
        detail: { pt: "Unidades vendidas — Fiat Toro", en: "Units sold — Fiat Toro" },
      },
    ],
    quote: {
      pt: "Hierarquia visual pensada para leitura em segundos: KPIs principais em destaque no topo e detalhamento por segmento, produto e mercado na base.",
      en: "Visual hierarchy engineered for instant scanning: headline KPIs anchored at the top, backed by segment, product, and country breakdowns below.",
    },
    gallery: [
      {
        id: "auto-1",
        image: "projects/auto-solutions.png",
        tag: { pt: "PAINEL PRINCIPAL • POWER BI", en: "MAIN DASHBOARD • POWER BI" },
        title: { pt: "Visão Executiva Auto Solutions", en: "Auto Solutions Executive View" },
        description: {
          pt: "Integração de medidas DAX para vendas brutas, custo vs. faturamento, sazonalidade temporal e distribuição por país (Canadá, França, EUA, México e Alemanha).",
          en: "DAX measures integrating gross sales, cost vs. revenue, time-series seasonality, and country distribution (Canada, France, USA, Mexico & Germany).",
        },
      },
    ],
  },
  {
    id: "bite-speed-usa",
    number: "05",
    pillar: "dados",
    theme: "operacional",
    categoryBadge: { pt: "DADOS & BI • OPERAÇÕES", en: "DATA & BI • OPERATIONS" },
    eyebrow: { pt: "CASE 05 // EFICIÊNCIA OPERACIONAL", en: "CASE 05 // OPERATIONAL EFFICIENCY" },
    title: { pt: "Desempenho Operacional e de Vendas — Bite Speed USA", en: "Operational & Sales Performance — Bite Speed USA" },
    shortDesc: {
      pt: "Monitoramento de faturamento, mix de produtos, geografia e SLA de atendimento por canal.",
      en: "Tracking revenue, product mix, geography & service SLA across channels.",
    },
    summary: {
      pt: "Dashboard interativo com filtros regionais (Centro, Leste, Norte, Oeste, Sul) para acompanhar eficiência operacional, tempo médio de atendimento por canal e rentabilidade da operação.",
      en: "Interactive dashboard with regional slicers (Central, East, North, West, South) monitoring operational efficiency, average service time per channel, and business profitability.",
    },
    tags: ["Power BI", "ETL", "DAX"],
    thumbnail: "projects/bite-speed-usa.png",
    externalUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7341128102342729729/",
    externalLabel: { pt: "Ver publicação no LinkedIn", en: "View LinkedIn post" },
    metadata: {
      context: { pt: "Bite Speed USA (Food Service & Delivery)", en: "Bite Speed USA (Food Service & Delivery)" },
      period: { pt: "Power BI • ETL • DAX", en: "Power BI • ETL • DAX" },
      role: { pt: "Operação, SLA & Rentabilidade", en: "Operations, SLA & Profitability" },
      deliverables: { pt: "Dashboard Regional + Mapa Coroplético", en: "Regional Dashboard + Choropleth Map" },
    },
    metrics: [
      {
        label: { pt: "Valor de Venda", en: "Total Sales" },
        value: "R$ 1,8 Mi",
        detail: { pt: "Com linha média mensal dinâmica", en: "With dynamic monthly average line" },
      },
      {
        label: { pt: "Custo de Produção", en: "Production Cost" },
        value: "R$ 795,0 Mil",
        detail: { pt: "Margem por categoria de produto", en: "Margin by product category" },
      },
      {
        label: { pt: "Quantidade Vendida", en: "Units Sold" },
        value: "164 Mil",
        detail: { pt: "Segmentado por faixa etária e gênero", en: "Segmented by age group & gender" },
      },
      {
        label: { pt: "Atendimento Médio", en: "Avg Service Time" },
        value: "8 min",
        detail: { pt: "Equilíbrio entre Balcão, Drive-Thru e Delivery", en: "Balanced across Counter, Drive-Thru & Delivery" },
      },
    ],
    quote: {
      pt: "Cruzar dados financeiros com tempo médio de atendimento por estado e colaborador revela gargalos operacionais que não aparecem no faturamento bruto.",
      en: "Cross-referencing financial data with average service time by state and staff exposes operational bottlenecks hidden in gross revenue.",
    },
    gallery: [
      {
        id: "bite-1",
        image: "projects/bite-speed-usa.png",
        tag: { pt: "OPERAÇÃO & MAPA EUA • POWER BI", en: "OPS & US MAP • POWER BI" },
        title: { pt: "Painel Bite Speed USA", en: "Bite Speed USA Dashboard" },
        description: {
          pt: "Análise de lucratividade por categoria (Hambúrguer liderando com R$ 431,93 Mil), distribuição por canal (Balcão 33,42%, Drive-Thru 33,33%, Delivery 33,25%) e mapa por estado.",
          en: "Category profitability (Burgers leading at R$ 431.93K), channel split (Counter 33.42%, Drive-Thru 33.33%, Delivery 33.25%), and state-level SLA map.",
        },
      },
    ],
  },
  {
    id: "analise-marketing",
    number: "06",
    pillar: "dados",
    theme: "marketing",
    categoryBadge: { pt: "DADOS & BI • MARKETING ANALYTICS", en: "DATA & BI • MARKETING ANALYTICS" },
    eyebrow: { pt: "CASE 06 // PERFORMANCE DE AQUISIÇÃO", en: "CASE 06 // ACQUISITION PERFORMANCE" },
    title: { pt: "Análise de Marketing & Conversão", en: "Marketing & Conversion Analytics" },
    shortDesc: {
      pt: "Funil de campanhas, taxa de conversão diária, rejeição por canal e matriz de origem.",
      en: "Campaign funnel, daily conversion rate, bounce by channel & traffic source matrix.",
    },
    summary: {
      pt: "Visualização de dados de campanhas digitais com indicadores de performance por canal (CPC, Referral, Organic, Social, Direct), correlação entre páginas vistas e conversão, e tabela detalhada por campanha.",
      en: "Digital campaign visualization tracking channel performance (CPC, Referral, Organic, Social, Direct), pages-viewed vs. conversion correlation, and campaign-level breakdown.",
    },
    tags: ["Power BI", "ETL", "DAX"],
    thumbnail: "projects/marketing-analytics.png",
    externalUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7345962069323591680/",
    externalLabel: { pt: "Ver publicação no LinkedIn", en: "View LinkedIn post" },
    metadata: {
      context: { pt: "Campanhas Digitais & E-commerce", en: "Digital Campaigns & E-commerce" },
      period: { pt: "Power BI • ETL • DAX", en: "Power BI • ETL • DAX" },
      role: { pt: "Aquisição, Origem & Conversão", en: "Acquisition, Attribution & Conversion" },
      deliverables: { pt: "Painel Navegável com Menu Lateral", en: "Navigable Multi-Page Style Dashboard" },
    },
    metrics: [
      {
        label: { pt: "Transações", en: "Transactions" },
        value: "7.504",
        detail: { pt: "Volume total convertido no ciclo", en: "Total converted transactions" },
      },
      {
        label: { pt: "Receita Gerada", en: "Revenue" },
        value: "R$ 1,72 Mi",
        detail: { pt: "Atribuída às origens de tráfego", en: "Attributed across traffic origins" },
      },
      {
        label: { pt: "Taxa de Conversão", en: "Conversion Rate" },
        value: "9,98%",
        detail: { pt: "Monitoramento diário com linha de meta", en: "Daily tracking with baseline reference" },
      },
      {
        label: { pt: "Taxa de Rejeição", en: "Bounce Rate" },
        value: "49,47%",
        detail: { pt: "Comparativo por canal (CPC vs. Direct)", en: "Channel comparison (CPC vs. Direct)" },
      },
    ],
    quote: {
      pt: "Sidebar inspirada em produtos web para transformar um relatório de marketing em ferramenta contínua de diagnóstico de tráfego.",
      en: "Web-app inspired sidebar navigation turning a static marketing report into a continuous traffic diagnostics tool.",
    },
    gallery: [
      {
        id: "mkt-1",
        image: "projects/marketing-analytics.png",
        tag: { pt: "MARKETING ANALYTICS • POWER BI", en: "MARKETING ANALYTICS • POWER BI" },
        title: { pt: "Painel de Campanhas & Origem", en: "Campaigns & Attribution Dashboard" },
        description: {
          pt: "Inclui gráfico de dispersão (Páginas Visualizadas × Taxa de Conversão), ranking de origens (Direct, Facebook, Google) e tabela com barras condicionais para campanhas como Black Friday.",
          en: "Includes scatter plot (Pages Viewed vs. Conversion Rate), source ranking (Direct, Facebook, Google), and conditional-bar table for campaigns like Black Friday.",
        },
      },
    ],
  },
  {
    id: "bellabeat-r",
    number: "07",
    pillar: "dados",
    theme: "bellabeat",
    categoryBadge: { pt: "DATA SCIENCE • R & KAGGLE", en: "DATA SCIENCE • R & KAGGLE" },
    eyebrow: { pt: "CASE 07 // ANÁLISE EXPLORATÓRIA EM R", en: "CASE 07 // EXPLORATORY ANALYSIS IN R" },
    title: { pt: "Estudo de Caso — Bellabeat", en: "Case Study — Bellabeat" },
    shortDesc: {
      pt: "Análise de comportamento de usuárias de wearables em R (Tidyverse) publicada no Kaggle.",
      en: "Wearable user behavior analysis in R (Tidyverse) published on Kaggle.",
    },
    summary: {
      pt: "Estudo completo seguindo o ciclo Google Data Analytics (Perguntar, Preparar, Processar, Analisar, Agir) sobre dados de dispositivos inteligentes Fitbit para orientar estratégias de marketing da Bellabeat.",
      en: "End-to-end study following the Google Data Analytics framework (Ask, Prepare, Process, Analyze, Act) on Fitbit smart device data to guide Bellabeat marketing strategy.",
    },
    tags: ["R", "Tidyverse", "Kaggle"],
    thumbnail: "projects/bellabeat-kaggle.png",
    externalUrl: "https://www.kaggle.com/code/catinhu/estudo-de-caso-bellabeat",
    externalLabel: { pt: "Abrir Notebook no Kaggle", en: "Open Kaggle Notebook" },
    metadata: {
      context: { pt: "Bellabeat (Health Tech Feminina)", en: "Bellabeat (Women's Health Tech)" },
      period: { pt: "R • Tidyverse • ggplot2 • Kaggle", en: "R • Tidyverse • ggplot2 • Kaggle" },
      role: { pt: "Limpeza, EDA & Recomendações", en: "Data Cleaning, EDA & Recommendations" },
      deliverables: { pt: "Notebook Reproduzível (Versão 5)", en: "Reproducible Notebook (Version 5)" },
    },
    metrics: [
      {
        label: { pt: "Linguagem & Stack", en: "Language & Stack" },
        value: "R / Tidyverse",
        detail: { pt: "Tratamento e visualização reproduzível", en: "Reproducible wrangling & visualization" },
      },
      {
        label: { pt: "Dataset Base", en: "Source Dataset" },
        value: "Fitbit",
        detail: { pt: "Registros diários de atividade e sono", en: "Daily activity & sleep logs" },
      },
      {
        label: { pt: "Execução Kaggle", en: "Kaggle Runtime" },
        value: "32s / v5",
        detail: { pt: "Notebook público com visualizações", en: "Public notebook with plots" },
      },
      {
        label: { pt: "Foco de Negócio", en: "Business Goal" },
        value: "App Bellabeat",
        detail: { pt: "Insights acionáveis para marketing digital", en: "Actionable insights for digital marketing" },
      },
    ],
    quote: {
      pt: "Código documentado do dado bruto à recomendação estratégica: cada hipótese validada em R se traduz em uma ação clara de engajamento.",
      en: "Documented code from raw logs to strategic recommendation: every hypothesis validated in R translates into a clear engagement action.",
    },
    gallery: [
      {
        id: "bella-1",
        image: "projects/bellabeat-kaggle.png",
        tag: { pt: "KAGGLE NOTEBOOK • R", en: "KAGGLE NOTEBOOK • R" },
        title: { pt: "Notebook Público no Kaggle", en: "Public Kaggle Notebook" },
        description: {
          pt: "Estrutura completa em português cobrindo introdução, tarefa de negócio, preparação dos dados Fitbit, limpeza, análise exploratória e recomendações.",
          en: "Full structured notebook covering business task, Fitbit dataset preparation, cleaning, exploratory analysis, and strategic recommendations.",
        },
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: { pt: "Perguntar", en: "Ask" },
        description: {
          pt: "Definição da tarefa de negócio: identificar tendências de uso em dispositivos inteligentes para aplicar aos produtos Bellabeat.",
          en: "Defined the business task: uncover smart-device usage trends applicable to Bellabeat products.",
        },
        highlight: { pt: "Alinhamento estratégico", en: "Strategic alignment" },
      },
      {
        step: "02",
        title: { pt: "Preparar & Processar", en: "Prepare & Process" },
        description: {
          pt: "Auditoria de integridade dos arquivos Fitbit, remoção de duplicatas, padronização de datas e tipos em R.",
          en: "Integrity audit of Fitbit CSVs, deduplication, timestamp normalization, and type casting in R.",
        },
        highlight: { pt: "Tidyverse & dplyr", en: "Tidyverse & dplyr" },
      },
      {
        step: "03",
        title: { pt: "Analisar & Agir", en: "Analyze & Act" },
        description: {
          pt: "Cruzamento entre intensidade de atividade, calorias e qualidade do sono para propor campanhas personalizadas no app.",
          en: "Cross-analyzed activity intensity, calories, and sleep logs to propose personalized in-app campaigns.",
        },
        highlight: { pt: "Insights de Marketing", en: "Marketing Insights" },
      },
    ],
  },
];

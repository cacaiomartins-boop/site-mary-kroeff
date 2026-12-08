// TODOS os textos, links e contatos do site ficam aqui.
// Artigos ficam em src/content/artigos (um arquivo por artigo).

export const clinic = {
  nome: "Mary Kroeff",
  titulo: "Psicóloga",
  crp: "CRP 07/30352",
  whatsapp: "5551994172332",
  telefone: "(51) 99417-2332",
  email: "psikroeff@gmail.com",
  instagram: "https://instagram.com/psi.kroeff",
  instagramArroba: "@psi.kroeff",
  youtube: "", // link do canal, quando existir
  doctoralia: "https://www.doctoralia.com.br/perfil/mary-kroeff",
  verificarCrp: "https://cadastro.cfp.org.br/",
  siteUrl: "", // domínio final, ex.: "https://www.marykroeff.com.br" (liga canonical e sitemap)
  foto: "/img/mary-kroeff.webp",
  videoApresentacao: "", // só o código do vídeo no YouTube (depois de "v=")
  videos: [] as { id: string; titulo: string }[], // { id: "código", titulo: "..." }
};

export const mensagens = {
  geral: "Olá, Mary. Gostaria de conversar sobre terapia para ansiedade e saber como funciona.",
  primeira: "Olá, Mary. Gostaria de entender como funciona a primeira conversa.",
  motivo: "Olá, Mary. Gostaria de conversar sobre o que me trouxe até aqui.",
  artigo: "Olá, Mary. Li um conteúdo no seu site e gostaria de conversar sobre terapia.",
};

export const menu = [
  { rotulo: "Sobre", para: "/#sobre" },
  { rotulo: "Triagem", para: "/#triagem" },
  { rotulo: "Temas", para: "/#temas" },
  { rotulo: "Como funciona", para: "/#etapas" },
  { rotulo: "Conteúdos", para: "/conteudos" },
  { rotulo: "Dúvidas", para: "/#duvidas" },
];

export const hero = {
  chapeu: "Psicóloga online · Brasil e exterior",
  titulo1: "Menos ansiedade.",
  titulo2: "Mais espaço para viver.",
  texto:
    "Terapia online para ansiedade, preocupação constante, autocobrança, ansiedade social e noites mal dormidas. Um espaço para compreender o que você sente, sem se resumir a isso.",
  botaoTriagem: "Fazer a triagem breve",
  botaoWhats: "Conversar pelo WhatsApp",
  cartoes: [
    { titulo: "Online", texto: "por vídeo, de onde você estiver" },
    { titulo: "TCC", texto: "e abordagem integrativa" },
    { titulo: "3 idiomas", texto: "português, espanhol e inglês" },
  ],
};

export const sobre = {
  chapeu: "Quem vai te escutar",
  titulo: ["Prazer, eu sou a ", "Mary."],
  paragrafos: [
    "Sou psicóloga dedicada ao cuidado humano em sua forma mais profunda. Acredito que cada pessoa carrega em si uma história que merece ser escutada, reorganizada e, quando necessário, recontada com mais leveza, clareza e coragem.",
    "Integro a neurociência, a Terapia Cognitivo-Comportamental e práticas baseadas em evidências para construir um espaço seguro, ético e empático, onde você pode colocar palavras no que pesa e descobrir possibilidades.",
  ],
  dados: [
    { rotulo: "Registro", valor: "CRP 07/30352" },
    { rotulo: "Formação", valor: "Pós-graduação em Terapia Cognitivo-Comportamental e especialização em Neurociência e Comportamento" },
    { rotulo: "Quem atendo", valor: "Pessoas adultas e adolescentes a partir de 16 anos" },
    { rotulo: "Idiomas", valor: "Português, espanhol e inglês" },
  ],
  pilares: ["Neurociência para entender.", "Psicoterapia para transformar.", "Humanidade para acolher."],
};

export const triagem = {
  chapeu: "Triagem orientativa",
  titulo: ["Como você tem se sentido ", "nos últimos dias?"],
  nomeOficial: "Triagem Orientativa de Sintomas de Ansiedade",
  intro:
    "São sete perguntas sobre os últimos 14 dias, baseadas nos domínios do GAD-7. É um rastreio educativo: não é teste psicológico, nem avaliação psicológica, nem diagnóstico, e não confirma nem descarta transtorno.",
  privacidade: "Suas respostas ficam apenas no seu navegador, sem cadastro e sem armazenamento.",
  chamada: "Nos últimos 14 dias, com que frequência você sentiu:",
  perguntas: [
    "Sentir-se nervoso(a), ansioso(a) ou muito tenso(a)",
    "Não conseguir parar ou controlar as preocupações",
    "Preocupar-se demais com diferentes coisas",
    "Dificuldade para relaxar",
    "Ficar tão inquieto(a) que é difícil permanecer parado(a)",
    "Ficar facilmente irritado(a) ou aborrecido(a)",
    "Sentir medo, como se algo ruim fosse acontecer",
  ],
  opcoes: ["Nenhuma vez", "Alguns dias", "Mais da metade dos dias", "Quase todos os dias"],
  // "ate" = pontuação máxima de cada faixa (0 a 21)
  resultados: [
    {
      ate: 0,
      titulo: "Talvez valha olhar para o motivo que trouxe você até aqui.",
      texto:
        "Sua pontuação não indicou sintomas de ansiedade nas respostas marcadas. Ainda assim, talvez exista um motivo para você ter procurado este questionário: alguma preocupação, mudança ou sensação difícil de nomear. Se algo está incomodando você, conversar com um profissional pode ajudar a compreender melhor o que está acontecendo.",
    },
    {
      ate: 4,
      titulo: "Poucos sinais nas respostas marcadas",
      texto:
        "A pontuação sugere poucos sinais de ansiedade nas respostas marcadas. Isso não confirma que está tudo bem nem descarta um sofrimento específico. Se algo preocupa você, o ideal é fazer uma avaliação mais precisa com um profissional.",
    },
    {
      ate: 9,
      titulo: "Sinais leves",
      texto:
        "A pontuação sugere sinais leves. Talvez não haja indicação clara de terapia apenas por este resultado, mas vale observar se isso interfere no sono, trabalho, relações ou bem-estar. Uma avaliação profissional pode trazer mais precisão.",
    },
    {
      ate: 14,
      titulo: "A ansiedade pode estar ocupando um espaço relevante",
      texto:
        "A pontuação sugere que a ansiedade pode estar ocupando um espaço relevante. Recomenda-se uma avaliação profissional para entender o contexto e decidir, junto com você, se a terapia é indicada.",
    },
    {
      ate: 21,
      titulo: "Sinais importantes de ansiedade",
      texto:
        "A pontuação sugere sinais importantes de ansiedade. Procure uma avaliação profissional com prioridade para receber orientação individualizada.",
    },
  ],
  aviso:
    "Rastreio educativo: não é diagnóstico e não substitui avaliação profissional. Se você está em sofrimento intenso ou pensa em se machucar, ligue 188 (CVV) ou 192 (SAMU).",
};

export const espelho = {
  chapeu: "Reconhecendo sinais",
  titulo: ["Talvez você se identifique com ", "algo disso."],
  frases: [
    "“Minha cabeça não desliga, nem quando eu quero descansar.”",
    "“Meu corpo vive em alerta: tensão, inquietação, coração acelerado.”",
    "“Tenho medo de não dar conta, de errar, de decepcionar.”",
    "“Às vezes eu prefiro me esconder do que estar com as pessoas.”",
    "“Deito cansada e a mente acorda.”",
    "“Tem emoções que já não cabem mais em silêncio.”",
  ],
  nota: "Reconhecer esses sinais não é um diagnóstico. Só uma avaliação individual com profissional pode compreender o seu caso.",
};

export const manifesto =
  "A terapia não é sobre silenciar tudo o que você sente. É sobre compreender o que a ansiedade tenta dizer e recuperar liberdade para escolher.";

export type DesenhoNome = "broto" | "encontro" | "espiral" | "pedras" | "lua" | "lanterna" | "passos" | "passaros" | "ondas";

export const temas: {
  slug: string;
  nome: string;
  chamada: string;
  desenho: DesenhoNome;
  titulo: string;
  descricao: string;
  intro: string;
  pontos: string[];
  ajuda: string;
}[] = [
  {
    slug: "ansiedade-social",
    nome: "Ansiedade social",
    chamada: "Medo de julgamento, vergonha e evitação de situações sociais.",
    desenho: "encontro",
    titulo: "Ansiedade social: quando estar com pessoas pesa",
    descricao: "Entenda a ansiedade social, seus sinais e como a terapia cognitivo-comportamental online pode ajudar. Psicóloga Mary Kroeff.",
    intro:
      "Sentir tensão antes de falar em público ou conhecer alguém é comum. Quando o medo de ser julgado passa a limitar convites, trabalho e relações, vale olhar com mais cuidado. Eu convido você a compreender esse padrão, sem se cobrar para “ser menos tímido”.",
    pontos: [
      "Medo intenso de parecer inadequado, ser avaliado ou rejeitado.",
      "Evitar situações sociais ou enfrentá-las com muito sofrimento.",
      "Sinais no corpo, como coração acelerado, tremor, rubor ou voz que falha.",
      "Ruminar depois de conversas, repassando o que foi dito.",
    ],
    ajuda:
      "Na TCC, investigamos os pensamentos que aparecem nessas situações e construímos, aos poucos e no seu ritmo, formas de se aproximar do que hoje você evita. Timidez e ansiedade social não são a mesma coisa: só uma avaliação individual pode distinguir.",
  },
  {
    slug: "preocupacao-constante",
    nome: "Preocupação constante",
    chamada: "Quando a mente não para e o “e se...?” toma conta.",
    desenho: "espiral",
    titulo: "Preocupação constante: quando a mente não para",
    descricao: "Preocupação excessiva, pensar demais e ansiedade: sinais, pontos de atenção e como a terapia online pode ajudar.",
    intro:
      "Preocupar-se faz parte da vida. O que pesa é quando a preocupação vira um ciclo de “e se...?” difícil de interromper, e ocupa espaço do descanso, do trabalho e das relações.",
    pontos: [
      "Dificuldade de controlar ou interromper as preocupações.",
      "Sensação de que preocupar-se é necessário para “ficar preparado”.",
      "Tensão muscular, cansaço, irritabilidade e dificuldade de concentração.",
      "Necessidade de certeza ou de reasseguramento o tempo todo.",
    ],
    ajuda:
      "Na terapia, exploramos como você se relaciona com a preocupação e com a incerteza, e treinamos estratégias práticas para sair do piloto automático. Não prometo silenciar a mente, e sim ampliar sua liberdade de escolha.",
  },
  {
    slug: "autocobranca",
    nome: "Autocobrança",
    chamada: "Perfeccionismo, culpa ao descansar e medo de não dar conta.",
    desenho: "pedras",
    titulo: "Autocobrança e ansiedade: quando descansar dá culpa",
    descricao: "Autocobrança, perfeccionismo e medo de não dar conta: como se relacionam com a ansiedade e como a terapia pode ajudar.",
    intro:
      "Exigir muito de si pode parecer motivação, até começar a custar sono, prazer e saúde. A autocobrança costuma caminhar junto com a ansiedade, e reconhecer isso já é um começo.",
    pontos: [
      "Padrões muito altos, com sensação de que nunca é suficiente.",
      "Culpa ao descansar ou dizer não.",
      "Medo de errar ou de decepcionar os outros.",
      "Crítica interna dura, que você não direcionaria a ninguém.",
    ],
    ajuda:
      "Trabalhamos crenças sobre desempenho e valor pessoal e construímos formas mais sustentáveis de se cobrar. Descansar também é prática, e pode ser aprendida.",
  },
  {
    slug: "ansiedade-e-sono",
    nome: "Ansiedade e sono",
    chamada: "Dificuldade para dormir, insônia e mente acelerada à noite.",
    desenho: "lua",
    titulo: "Ansiedade e dificuldade para dormir",
    descricao: "Ansiedade e insônia: por que a mente acelera à noite, sinais de atenção e o papel da terapia cognitivo-comportamental.",
    intro:
      "Muita gente deita cansada e a mente acorda. Ansiedade e sono se influenciam: preocupar-se piora o sono, e dormir mal aumenta a tensão do dia seguinte.",
    pontos: [
      "Demora para adormecer por pensamentos acelerados.",
      "Acordar durante a noite com preocupações.",
      "Medo de não dormir, que aumenta a vigilância.",
      "Cansaço, irritabilidade e queda de concentração no dia seguinte.",
    ],
    ajuda:
      "Abordagens cognitivo-comportamentais para insônia estão entre as recomendadas por diretrizes clínicas. Se a dificuldade de dormir é frequente, vale também uma avaliação médica para descartar outras causas.",
  },
];

export const outrosTemas = [
  "Depressão", "Esgotamento", "Dependência emocional", "Relacionamentos", "Autoestima",
  "Procrastinação", "Autoconhecimento", "TOC", "Terapia de casal", "Terapia de família",
];

export const abordagem = {
  chapeu: "Abordagem terapêutica",
  titulo: ["Você não é ", "a sua ansiedade."],
  texto:
    "Na terapia online para ansiedade, uso a Terapia Cognitivo-Comportamental (TCC) combinada a uma escuta integrativa. Investigamos pensamentos, emoções, comportamentos e contexto, para que você entenda como lidar com a ansiedade no dia a dia sem lutar contra si.",
  passos: [
    { nome: "Compreender", texto: "Psicoeducação para entender mente, corpo e emoções.", desenho: "lanterna" as DesenhoNome },
    { nome: "Praticar", texto: "Ferramentas práticas aplicáveis à rotina.", desenho: "passos" as DesenhoNome },
    { nome: "Ganhar autonomia", texto: "Escolher, sentir e agir com mais presença, aos poucos.", desenho: "passaros" as DesenhoNome },
  ],
  nota: "A frequência e os objetivos são definidos de forma colaborativa. Não há promessa de resultado rápido: é um processo.",
};

export const etapas = {
  chapeu: "Como funciona",
  titulo: ["Um caminho feito ", "no seu ritmo."],
  lista: [
    { nome: "Primeira conversa", texto: "Você conta o que trouxe você até aqui, no seu ritmo." },
    { nome: "Plano de cuidado", texto: "Construído junto com você, para a sua realidade." },
    { nome: "Processo terapêutico", texto: "Investigação de padrões, pensamentos, emoções e comportamentos." },
    { nome: "Mais autonomia", texto: "Estratégias sustentáveis para seguir com mais liberdade." },
  ],
};

export const online = {
  chapeu: "Atendimento online",
  titulo: ["De onde você estiver, ", "um lugar só seu."],
  texto:
    "Os encontros acontecem por vídeo, para o Brasil e o exterior, com o mesmo cuidado de um atendimento presencial no sigilo e na escuta.",
  itens: [
    { nome: "Um canto reservado", texto: "Basta um lugar em que você se sinta à vontade para falar." },
    { nome: "Celular ou computador", texto: "Com câmera, som e uma conexão estável." },
    { nome: "Fora do Brasil", texto: "Atendimento em português, espanhol ou inglês, combinando o fuso." },
  ],
};

export const faq = [
  { p: "Terapia online funciona para ansiedade?", r: "Pesquisas indicam que a TCC online pode ajudar muitas pessoas com sintomas de ansiedade, mas o resultado depende de cada caso. Por isso, a primeira conversa avalia se esse formato faz sentido para você." },
  { p: "Quando procurar uma psicóloga para ansiedade?", r: "Quando a ansiedade passa a interferir no sono, no trabalho, nas relações ou no bem-estar. Sentir ansiedade é humano; sofrer com ela de forma constante merece atenção profissional." },
  { p: "Como é a primeira conversa?", r: "É um momento para você contar o que sente e conhecer como eu trabalho, sem pressão. Juntos avaliamos se a terapia faz sentido para você." },
  { p: "Como funciona a terapia online?", r: "Os encontros acontecem por vídeo, de onde você estiver, no Brasil ou no exterior, com comodidade e segurança." },
  { p: "A triagem é um diagnóstico?", r: "Não. É um rastreio educativo. Diagnóstico e indicação de tratamento dependem de avaliação profissional individual." },
  { p: "Com que frequência são as sessões?", r: "Definimos juntos, conforme seus objetivos e necessidades." },
  { p: "O atendimento é sigiloso?", r: "Sim. O sigilo profissional segue o Código de Ética do Psicólogo." },
  { p: "Como agendo e quanto custa?", r: "Pelo WhatsApp, de forma voluntária e sem compromisso. Os valores e os horários disponíveis são informados na conversa." },
];

export const contato = {
  chapeu: "Primeiro passo",
  titulo: ["Vamos conversar, ", "sem pressão?"],
  texto: "Se algo aqui fez sentido, você pode dar o primeiro passo com calma. Preencha o que quiser: a mensagem abre pronta no seu WhatsApp.",
  periodos: ["Manhã", "Tarde", "Noite"],
  lugares: ["Estou no Brasil", "Estou no exterior"],
};

export const paginaTerapia = {
  titulo: "Terapia online para ansiedade",
  descricao: "Como funciona a terapia online para ansiedade com TCC e escuta integrativa, com a Psicóloga Mary Kroeff.",
  intro: "A terapia para ansiedade é um processo de compreensão e construção de estratégias, não uma fórmula rápida. Meu papel é caminhar ao seu lado.",
  blocos: [
    { titulo: "Como trabalho", texto: "Combino a Terapia Cognitivo-Comportamental (TCC) com uma escuta integrativa. Investigamos pensamentos, emoções, comportamentos e contexto para entender o que a ansiedade tenta comunicar e como ela se mantém." },
    { titulo: "Formato online", texto: "Os encontros são por vídeo, para o Brasil e o exterior, com comodidade e segurança. Frequência e objetivos são definidos de forma colaborativa, e não há promessa de resultado rápido ou de eliminar a ansiedade." },
  ],
};

export const privacidade = {
  intro: "Este site coleta o mínimo possível.",
  itens: [
    { nome: "Minimização", texto: "Não pedimos cadastro nem coletamos dados para você navegar." },
    { nome: "Triagem local", texto: "As respostas são processadas apenas no seu navegador e não são armazenadas pelo site." },
    { nome: "Contato voluntário", texto: "Ao chamar por WhatsApp ou e-mail, você decide o que compartilha. A pontuação da triagem só vai na mensagem se você marcar essa opção." },
    { nome: "Formulário de contato", texto: "O que você digita não é salvo pelo site: serve apenas para montar a mensagem que abre no seu WhatsApp." },
    { nome: "Cookies e métricas", texto: "Hoje o site não usa cookies de publicidade nem de rastreamento. Se isso mudar, esta página será atualizada e o seu consentimento será pedido antes." },
    { nome: "Seus direitos", texto: "Acesso, correção e exclusão dos seus dados de contato, pelo e-mail psikroeff@gmail.com." },
  ],
};

export const baseCientifica = {
  intro: "Os conteúdos são educativos e se apoiam em fontes de orientação, não como prova de que um tratamento serve a todos os casos.",
  fontes: [
    "Organização Mundial da Saúde: Anxiety disorders.",
    "OMS: mhGAP, guia de intervenção em saúde mental.",
    "NICE: diretriz sobre transtorno de ansiedade generalizada e pânico (CG113).",
    "Revisões clínicas sobre psicoterapias para o transtorno de ansiedade generalizada.",
    "Conselho Federal de Psicologia: Código de Ética Profissional do Psicólogo.",
    "SATEPSI: perguntas frequentes sobre avaliação psicológica.",
    "APA: DSM-5-TR, como referência conceitual.",
  ],
};

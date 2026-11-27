import { OWNER_IMAGES } from './galleryData';
import type {
  CharacterRelationship,
  CuriosityItem,
  NotableMoment,
  QuoteReflection,
  SoundtrackItem,
  TimelineChapter,
} from '../types/shouko';

export interface EncyclopediaFact {
  label: string;
  value: string;
  detail: string;
}

export const ENCYCLOPEDIA_FACTS: EncyclopediaFact[] = [
  {
    label: 'Nome completo',
    value: 'Shouko Nishimiya',
    detail: 'Protagonista feminina de Koe no Katachi.',
  },
  {
    label: 'Nome japonês',
    value: '西宮 硝子 (Nishimiya Shōko)',
    detail: 'O kanji 硝子 (shōko) significa “vidro”, remetendo à transparência e à delicadeza.',
  },
  {
    label: 'Obra de origem',
    value: 'Koe no Katachi (A Voz do Silêncio)',
    detail: 'Mangá de Yoshitoki Ōima (2013–2014) e filme dirigido por Naoko Yamada pela Kyoto Animation (2016).',
  },
  {
    label: 'Primeira aparição',
    value: 'One-shot (2011) · Capítulo 1 (2013) · Filme (2016)',
    detail: 'Apresentada em sua chegada como aluna transferida na escola primária.',
  },
  {
    label: 'Idade ao longo da história',
    value: '11–12 anos (6º ano) · 17–18 anos (3º ano do ensino médio)',
    detail: 'Aniversário confirmado no fanbook oficial em 7 de junho.',
  },
  {
    label: 'Voz original (Seiyū)',
    value: 'Saori Hayami',
    detail: 'Atuação elogiada pela sensibilidade e respeito ao retratar sua entonação vocal.',
  },
  {
    label: 'Características marcantes',
    value: 'Cabelos castanho-rosados, olhos suaves e caderno de notas',
    detail: 'Usa corte curto na infância e cabelos longos na adolescência, sempre acompanhada de seus aparelhos auditivos.',
  },
  {
    label: 'Personalidade',
    value: 'Gentil, empática, paciente e resiliente',
    detail: 'Tende a pedir desculpas mesmo quando não tem culpa e evita conflitos para não sobrecarregar os outros.',
  },
  {
    label: 'Gostos e preferências confirmados',
    value: 'Pão para alimentar os peixes, gatos, flores e estética',
    detail: 'No mangá, demonstra interesse em se tornar cabeleireira/esteticista após concluir o ensino médio.',
  },
  {
    label: 'Deficiência auditiva',
    value: 'Surdez neurossensorial severa',
    detail: 'Possui audição residual mínima no ouvido esquerdo na infância, perdendo gradualmente quase toda a percepção sonora.',
  },
  {
    label: 'Forma de comunicação',
    value: 'Caderno de comunicação escrita, fala com esforço e leitura labial',
    detail: 'Seu caderno rosa/vermelho foi a ponte inicial para tentar se apresentar e fazer amizades na escola.',
  },
  {
    label: 'Relação com a linguagem de sinais',
    value: 'Usuário fluente da Língua de Sinais Japonesa (JSL / Shuwa)',
    detail: 'Aprende e utiliza sinais com fluidez com sua família e, mais tarde, torna-se a língua emocional que compartilha com Shoya.',
  },
];

export interface PersonalityTrait {
  id: string;
  title: string;
  summary: string;
  deepDive: string;
  imageSrc: string;
  imageAlt: string;
  tone: 'sakura' | 'sky' | 'lilac' | 'peach';
}

export const PERSONALITY_TRAITS: PersonalityTrait[] = [
  {
    id: 'gentileza',
    title: 'Gentileza que desarma o mundo',
    summary: 'Mesmo diante da incompreensão, Shouko escolhe responder com doçura e paciência.',
    deepDive:
      'Desde o primeiro dia na escola primária, Shouko tenta sorrir e estender a mão através de seu caderno. Sua gentileza não é passividade vazia: é uma tentativa genuína de construir pontes onde outros ergueram muros.',
    imageSrc: OWNER_IMAGES.bridgeSmile,
    imageAlt: 'Shouko sorrindo gentilmente na ponte com cerejeiras ao fundo',
    tone: 'sakura',
  },
  {
    id: 'sensibilidade',
    title: 'Sensibilidade e o peso da culpa',
    summary: 'Por internalizar rejeições antigas, muitas vezes assume a culpa pelas dores ao redor.',
    deepDive:
      'A obra trata com seriedade como o bullying e a exclusão silenciosa moldam a autoestima. Shouko repetidamente pede desculpas por existir ou por “atrapalhar”, revelando uma ferida emocional profunda que exige cuidado real, nunca romantização.',
    imageSrc: OWNER_IMAGES.notebookChildhood,
    imageAlt: 'Shouko ainda criança segurando seu caderno escrito que não consegue ouvir',
    tone: 'sky',
  },
  {
    id: 'carinho',
    title: 'Formas silenciosas de demonstrar carinho',
    summary: 'Pequenos gestos, flores, pão para as carpas e sinais cuidadosos dizem mais que discursos.',
    deepDive:
      'Quando sente afeto, Shouko oferece gestos concretos: cuida das flores da escola, guarda lembranças, compartilha momentos à beira do rio e encontra na língua de sinais um modo íntimo de expressar seus sentimentos.',
    imageSrc: OWNER_IMAGES.signLanguage,
    imageAlt: 'Shouko utilizando a língua de sinais com expressão carinhosa',
    tone: 'peach',
  },
  {
    id: 'forca',
    title: 'Força emocional e recomeço',
    summary: 'Aprender a aceitar a própria voz e permanecer viva para o amanhã.',
    deepDive:
      'Sua evolução não significa apagar cicatrizes, mas descobrir que ela merece ser ouvida e amada como é. Ao lado de sua irmã Yuzuru, de amigos reencontrados e de Shoya, Shouko aprende a substituir a culpa por vínculo e futuro.',
    imageSrc: OWNER_IMAGES.riverSakura,
    imageAlt: 'Shouko à beira do rio cercada por flores de cerejeira',
    tone: 'lilac',
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'cap-1',
    number: 'Capítulo 01',
    title: 'Sua infância',
    period: 'Primeiros anos em família',
    summary: 'O diagnóstico da surdez e os primeiros esforços para viver em um mundo pouco adaptado.',
    narrative:
      'Desde pequena, Shouko cresceu convivendo com a perda auditiva severa. Criada pela mãe Yaeko, pela irmã mais nova Yuzuru e pela avó materna Ito, aprendeu desde cedo a depender da leitura labial, de aparelhos auditivos dispendiosos e da Língua de Sinais Japonesa (JSL) para se conectar com quem amava.',
    emotionalNote: 'O vínculo protetor com Yuzuru nasce ainda nessa fase, criando um porto seguro dentro de casa.',
    hasSpoiler: false,
    accentColor: 'sakura',
    imageSrc: OWNER_IMAGES.notebookChildhood,
    imageAlt: 'Shouko na infância segurando o caderno',
  },
  {
    id: 'cap-2',
    number: 'Capítulo 02',
    title: 'Sua chegada à escola',
    period: '6º ano do Ensino Fundamental',
    summary: 'A apresentação silenciosa com o caderno na Escola Primária Mizunochi.',
    narrative:
      'Transferida para uma nova escola regular, Shouko apresenta-se à turma segurando seu caderno folha por folha: explica que não consegue ouvir e pede com sinceridade que escrevam ali para conversarem juntos. No primeiro instante, a sala reage com curiosidade e alguma abertura.',
    emotionalNote: 'Cada página virada no quadro verde carrega esperança de pertencimento.',
    hasSpoiler: false,
    accentColor: 'sky',
  },
  {
    id: 'cap-3',
    number: 'Capítulo 03',
    title: 'As dificuldades de comunicação',
    period: 'Cotidiano escolar',
    summary: 'Quando a paciência dos adultos e colegas começa a falhar diante da barreira comunicativa.',
    narrative:
      'Sem preparo estrutural na escola para incluir uma estudante surda, pequenas tarefas cotidianas — como o ensaio do coral ou os recados falados rápido — tornam-se obstáculos constantes. A falta de mediação adequada transforma a necessidade do caderno em motivo de impaciência para parte da turma.',
    emotionalNote: 'O silêncio de Shouko nunca foi falta de vontade de falar, mas ausência de pontes no ambiente.',
    hasSpoiler: false,
    accentColor: 'lilac',
  },
  {
    id: 'cap-4',
    number: 'Capítulo 04',
    title: 'O relacionamento com os colegas',
    period: 'Entre apoio tímido e afastamento',
    summary: 'Laços frágeis com Miyoko Sahara e a indiferença gradual da sala.',
    narrative:
      'Miyoko Sahara é a única colega que se dispõe a aprender língua de sinais para conversar com Shouko. Porém, quando Sahara sofre hostilidade por se aproximar dela e acaba mudando de escola, Shouko volta a ficar isolada em meio aos colegas, incluindo Naoka Ueno e Miki Kawai.',
    emotionalNote: 'Mesmo breve, o gesto de Sahara mostrou à Shouko que a amizade verdadeira era possível.',
    hasSpoiler: false,
    accentColor: 'peach',
  },
  {
    id: 'cap-5',
    number: 'Capítulo 05',
    title: 'O bullying que sofreu',
    period: 'Escalada da hostilidade na infância',
    summary: 'Aparelhos auditivos perdidos, caderno jogado na água e isolamento doloroso.',
    narrative:
      'O que começou como incômodo infantil transformou-se em perseguição sistemática liderada por Shoya Ishida e tolerada pelos colegas e pelo professor. Seus aparelhos auditivos foram arrancados e destruídos repetidas vezes — causando ferimentos físicos e grande prejuízo financeiro à família — até o ponto de Shouko precisar transferir-se novamente.',
    emotionalNote: 'A obra retrata o bullying sem suavizá-lo, expondo o impacto real sobre a saúde emocional e familiar.',
    hasSpoiler: false,
    accentColor: 'sakura',
  },
  {
    id: 'cap-6',
    number: 'Capítulo 06',
    title: 'Sua relação com Shoya Ishida',
    period: 'Da ferida à tentativa de redenção',
    summary: 'O menino que a feriu retorna anos depois falando em língua de sinais.',
    narrative:
      'Na infância, Shoya foi o rosto mais visível da rejeição que Shouko sofreu. Contudo, ao descobrir na adolescência que Shoya passou anos carregando remorso e aprendeu Língua de Sinais Japonesa apenas para devolver seu antigo caderno e pedir perdão, inicia-se uma relação complexa, marcada por hesitação, surpresa e cuidado mútuo.',
    emotionalNote: 'Uma história não sobre esquecer o passado, mas sobre reconhecer a dor e escolher reparar o possível.',
    hasSpoiler: true,
    spoilerWarning: 'Contém acontecimentos centrais a partir do reencontro no ensino médio.',
    accentColor: 'sky',
    imageSrc: OWNER_IMAGES.bridgeSmile,
    imageAlt: 'Shouko segurando seu caderno na ponte',
  },
  {
    id: 'cap-7',
    number: 'Capítulo 07',
    title: 'O afastamento e as consequências do passado',
    period: 'Anos intermediários',
    summary: 'Cicatrizes invisíveis que moldaram tanto Shouko quanto Shoya.',
    narrative:
      'Após deixar a escola primária, Shouko cresceu tentando evitar ser um “fardo” para sua mãe e sua irmã, reprimindo sua tristeza por trás de desculpas constantes. Enquanto isso, Shoya experimentou o isolamento reverso na escola, compreendendo tarde demais a solidão que havia causado.',
    emotionalNote: 'O trauma não termina com a mudança de escola; ele ecoa no modo como ambos enxergam a si mesmos.',
    hasSpoiler: true,
    spoilerWarning: 'Revela o impacto psicológico dos anos entre a infância e o ensino médio.',
    accentColor: 'lilac',
  },
  {
    id: 'cap-8',
    number: 'Capítulo 08',
    title: 'O reencontro com Shoya',
    period: '3º ano do Ensino Médio',
    summary: 'O reencontro no centro de língua de sinais e os passeios à beira do rio.',
    narrative:
      'Quando Shoya entrega o caderno restaurado e pergunta em sinais se eles podem ser amigos, Shouko fica emocionada ao perceber que ele aprendeu sua língua. Aos poucos, os encontros na ponte para alimentar os peixes tornam-se um refúgio tranquilo, trazendo de volta também Sahara e novos amigos como Nagatsuka.',
    emotionalNote: 'Pela primeira vez em anos, o silêncio compartilhado na ponte deixa de doer.',
    hasSpoiler: true,
    spoilerWarning: 'Detalha a reconciliação e os encontros na ponte da adolescência.',
    accentColor: 'peach',
    imageSrc: OWNER_IMAGES.riverSakura,
    imageAlt: 'Shouko à beira do rio cercada por cerejeiras',
  },
  {
    id: 'cap-9',
    number: 'Capítulo 09',
    title: 'Sua jornada de amadurecimento',
    period: 'Conflitos internos e o festival de verão',
    summary: 'O momento mais delicado da narrativa, quando a culpa interna transborda.',
    narrative:
      'Apesar das novas amizades, a morte de sua avó Ito e o ressurgimento das tensões antigas entre os colegas fazem Shouko acreditar que sua presença está destruindo a vida de Shoya novamente. Na noite dos fogos de artifício, tomada pela dor e por uma falsa ideia de culpa, ela tenta tirar a própria vida na sacada de casa, sendo salva por Shoya no último instante.',
    emotionalNote:
      'Um momento retratado com profunda seriedade sobre depressão e culpa, mostrando que ninguém precisa carregar a dor sozinho.',
    hasSpoiler: true,
    spoilerWarning: 'Aviso de spoiler importante e tema sensível (crise emocional na noite dos fogos).',
    accentColor: 'sakura',
  },
  {
    id: 'cap-10',
    number: 'Capítulo 10',
    title: 'Os acontecimentos finais',
    period: 'Festival escolar e o futuro',
    summary: 'A reconciliação consigo mesma e o som das lágrimas que abrem um novo capítulo.',
    narrative:
      'Após o despertar de Shoya do hospital e o encontro emocionante na ponte sob o luar, Shouko passa a encarar a vida sem se esconder atrás de desculpas. No festival cultural da escola, ao lado de Shoya e dos amigos, ela finalmente participa do mundo à sua volta com leveza — pronta para seguir seu sonho profissional e viver o amanhã.',
    emotionalNote: 'O encerramento não promete perfeição, mas presença: aprender a olhar para frente junto com quem importa.',
    hasSpoiler: true,
    spoilerWarning: 'Revela o desfecho emocional de Koe no Katachi.',
    accentColor: 'sky',
    imageSrc: OWNER_IMAGES.signLanguage,
    imageAlt: 'Shouko expressando carinho em língua de sinais',
  },
];

export const RELATIONSHIPS_DATA: CharacterRelationship[] = [
  {
    id: 'shoya',
    name: 'Shoya Ishida',
    japaneseName: '石田 将也',
    role: 'Colega de infância e vínculo central de redenção',
    whoIs:
      'Protagonista masculino da obra. Na infância foi impulsivo e liderou o bullying contra Shouko; na adolescência, marcado pelo remorso, aprende língua de sinais para reparar o passado.',
    relationship:
      'A relação mais transformadora da história: nasce da ferida profunda e evolui, através de gestos pacientes e honestidade dolorosa, para um laço de afeto, perdão e cuidado mútuo.',
    keyMoments: [
      'A devolução do caderno antigo no centro de língua de sinais e o pedido silencioso de amizade.',
      'Os encontros recorrentes na ponte para alimentar as carpas e conversar em sinais.',
      'O salvamento na noite dos fogos de artifício e a promessa chorada sob o luar na ponte.',
    ],
    storyImpact:
      'Ao tentar ajudar Shouko a reencontrar sorrisos, Shoya também aprende a perdoar a si mesmo e voltar a enxergar o rosto das pessoas.',
    tone: 'sky',
    featuredImage: OWNER_IMAGES.bridgeSmile,
  },
  {
    id: 'yuzuru',
    name: 'Yuzuru Nishimiya',
    japaneseName: '西宮 結絃',
    role: 'Irmã mais nova e protetora incansável',
    whoIs:
      'Irmã caçula de Shouko. Adota aparência andrógina e postura firme para proteger a irmã mais velha, faltando até à escola quando teme pela fragilidade emocional de Shouko.',
    relationship:
      'Amor incondicional entre irmãs. Yuzuru age como escudo de Shouko contra o mundo e guarda suas dores fotografando animais mortos na esperança de afastá-la de pensamentos sombrios.',
    keyMoments: [
      'Inicialmente tenta afastar Shoya por desconfiança, até vê-lo se esforçar sinceramente.',
      'Chora ao confessar o medo constante de perder a irmã após o falecimento da avó.',
      'Retorna aos estudos quando percebe que Shouko começa a encontrar apoio verdadeiro.',
    ],
    storyImpact:
      'É o pilar emocional cotidiano de Shouko dentro da família e a ponte que ajuda Shoya a compreender a profundidade do que Shouko enfrentou.',
    tone: 'sakura',
  },
  {
    id: 'sahara',
    name: 'Miyoko Sahara',
    japaneseName: '佐原 みよこ',
    role: 'Primeira amiga verdadeira na infância',
    whoIs:
      'Colega da escola primária que teve coragem de aprender língua de sinais para incluir Shouko, acabando transferida após sofrer hostilidade do restante da turma.',
    relationship:
      'Afeto gentil e reencontro restaurador. Mesmo separadas por anos, Sahara nunca deixou de guardar carinho por Shouko e volta para ficar ao seu lado no ensino médio.',
    keyMoments: [
      'Estuda sinais com Shouko no pátio durante a 6ª série.',
      'Reencontra Shouko com ajuda de Shoya, retomando a amizade com abraços sinceros.',
      'Defende e apoia Shouko durante os conflitos com Ueno no ensino médio.',
    ],
    storyImpact:
      'Prova para Shouko que a amizade oferecida na infância era real e não foi quebrada para sempre.',
    tone: 'lilac',
  },
  {
    id: 'nagatsuka',
    name: 'Tomohiro Nagatsuka',
    japaneseName: '永束 友宏',
    role: 'Amigo leal e apaixonado por cinema',
    whoIs:
      'Estudante excêntrico, caloroso e devoto à amizade, que se torna o primeiro melhor amigo de Shoya na adolescência.',
    relationship:
      'Trata Shouko com naturalidade, respeito e hospitalidade, integrando-a ao grupo sem olhares de pena ou preconceito.',
    keyMoments: [
      'Acolhe Shouko nos passeios do grupo e no projeto do filme independente.',
      'Oferece apoio constante a Shoya quando este se preocupa com o bem-estar de Shouko.',
    ],
    storyImpact:
      'Traz leveza, humor e senso de comunidade, permitindo que Shouko viva experiências comuns da juventude.',
    tone: 'peach',
  },
  {
    id: 'ueno',
    name: 'Naoka Ueno',
    japaneseName: '植野 直花',
    role: 'Antiga colega com relação conflituosa',
    whoIs:
      'Colega da escola primária que nutria sentimentos por Shoya e ressentia a chegada de Shouko, acreditando que a comunicação exigia esforço demais.',
    relationship:
      'A relação mais tensa de Shouko. Naoka expressa ressentimento aberto e age com dureza em vários momentos, mantendo uma dinâmica difícil mesmo quando tenta encarar a verdade no fim.',
    keyMoments: [
      'Confrontos dolorosos na adolescência que expõem mágoas nunca resolvidas da infância.',
      'Após o acidente de Shoya, acaba reconhecendo parcialmente seus próprios erros e aprende palavras básicas em sinais.',
    ],
    storyImpact:
      'Representa a recusa obstinada de lidar com a vulnerabilidade alheia, tornando o caminho de cura de Shouko mais realista e humano.',
    tone: 'sakura',
  },
  {
    id: 'kawai',
    name: 'Miki Kawai',
    japaneseName: '川井 みき',
    role: 'Colega de turma preocupada com a própria imagem',
    whoIs:
      'Representante de classe na infância e colega de Shoya no ensino médio, caracterizada por evitar assumir responsabilidade pelas omissões do passado.',
    relationship:
      'Superficialmente educada, mas distante da empatia genuína. Mais tarde entrega mil tsurus de papel no hospital como gesto de reconciliação simbólica.',
    keyMoments: [
      'Omissão durante o bullying na 6ª série enquanto mantinha postura de “boa aluna”.',
      'Confronto na ponte que desencadeia a ruptura temporária do grupo de amigos.',
    ],
    storyImpact:
      'Evidencia como a indiferença disfarçada de gentileza também machuca quem sofre exclusão.',
    tone: 'sky',
  },
  {
    id: 'mashiba',
    name: 'Satoshi Mashiba',
    japaneseName: '真柴 智',
    role: 'Colega calmo e observador do grupo',
    whoIs:
      'Estudante gentil do ensino médio que se junta ao projeto do filme por admirar a sinceridade de Shoya, apesar de guardar traumas pessoais com bullying.',
    relationship:
      'Trata Shouko com respeito sereno e distância cortês, integrando-a naturalmente ao círculo de convivência.',
    keyMoments: [
      'Participa dos passeios em grupo no parque de diversões e na preparação do filme.',
      'Reage fortemente quando descobre o histórico de bullying, ajudando a trazer à tona verdades difíceis.',
    ],
    storyImpact:
      'Ajuda a compor a rede de convivência realista do grupo no ensino médio.',
    tone: 'lilac',
  },
  {
    id: 'miyako-yaeko',
    name: 'Miyako / Yaeko Nishimiya',
    japaneseName: '西宮 八重子',
    role: 'Mãe de Shouko (Yaeko Nishimiya na obra original)',
    whoIs:
      'Mãe solteira trabalhadora que criou Shouko e Yuzuru após o divórcio, muitas vezes buscando ser rígida para prepará-las para um mundo duro. (Nota fiel à obra: seu nome oficial é Yaeko Nishimiya, por vezes citado por leitores como Miyako.)',
    relationship:
      'Amor protetor marcado por exaustão, medo e dificuldade em demonstrar ternura. Chegou a cortar o cabelo de Shouko na infância para tentar torná-la “mais forte”, mas aprende a acolher a vulnerabilidade da filha.',
    keyMoments: [
      'Enfrenta prejuízos financeiros e dor ao ver os aparelhos auditivos da filha quebrados repetidas vezes.',
      'Inicialmente rejeita Shoya com rigor, mas curva-se em gratidão e respeito quando percebe sua sinceridade após o incidente dos fogos.',
    ],
    storyImpact:
      'Mostra o impacto do isolamento social sobre toda a família e a cura silenciosa entre mãe e filhas.',
    tone: 'peach',
  },
];

export const NOTABLE_MOMENTS: NotableMoment[] = [
  {
    id: 'moment-1',
    diaryPage: 'Página 01 · A apresentação na lousa',
    title: '“Eu não consigo ouvir”',
    description:
      'Em seu primeiro dia na nova escola, a pequena Shouko segura o caderno diante da sala inteira para apresentar sua condição e pedir que se comuniquem escrevendo.',
    context: 'Início do 6º ano na Escola Primária Mizunochi.',
    emotionalImportance:
      'Simboliza a coragem silenciosa de quem entra em um ambiente desconhecido desejando apenas fazer amigos.',
    imageSrc: OWNER_IMAGES.notebookChildhood,
    imageAlt: 'Shouko apresentando seu caderno na sala de aula',
  },
  {
    id: 'moment-2',
    diaryPage: 'Página 02 · O gesto em sinais',
    title: 'Quando as mãos falam pelo coração',
    description:
      'Diante de Shoya, Shouko tenta expressar seus sentimentos diretamente em Língua de Sinais Japonesa e também com a própria voz, criando um dos instantes mais ternos e mal-compreendidos do filme.',
    context: 'Cena diante da entrada escolar após os passeios juntos.',
    emotionalImportance:
      'Mostra a vulnerabilidade de Shouko ao arriscar ser ouvida com sua voz real, mesmo temendo não ser compreendida.',
    imageSrc: OWNER_IMAGES.signLanguage,
    imageAlt: 'Shouko fazendo gesto em língua de sinais',
  },
  {
    id: 'moment-3',
    diaryPage: 'Página 03 · O reencontro com o caderno',
    title: 'O sorriso na ponte de primavera',
    description:
      'Cercada por cerejeiras, Shouko segura novamente o caderno que marcou sua infância — agora devolvido como símbolo de reparação e início de amizade.',
    context: 'Reencontros recorrentes na ponte de Ōgaki durante a primavera.',
    emotionalImportance:
      'Transforma um objeto ligado à dor passada em um espaço compartilhado de diálogo e confiança.',
    imageSrc: OWNER_IMAGES.bridgeSmile,
    imageAlt: 'Shouko sorrindo na ponte segurando o caderno',
  },
  {
    id: 'moment-4',
    diaryPage: 'Página 04 · Silêncio à beira do rio',
    title: 'Pétalas sobre a água e novo começo',
    description:
      'À margem do canal coberto por flores de cerejeira, Shouko contempla o caminho percorrido ao lado de quem aprendeu a escutar o que não precisa de som.',
    context: 'Passeios à beira do rio e fechamento emocional de sua jornada.',
    emotionalImportance:
      'Captura a serenidade de aceitar a própria história e seguir em frente sob a luz da primavera.',
    imageSrc: OWNER_IMAGES.riverSakura,
    imageAlt: 'Shouko à beira do rio sob cerejeiras',
  },
];

export const CURIOSITIES_DATA: CuriosityItem[] = [
  {
    id: 'cur-1',
    category: 'Nome e Kanji',
    title: 'O significado de “Shouko” (硝子)',
    content:
      'Em japonês, o nome de Shouko é escrito com os kanjis 硝子, que formam a palavra para “vidro”. A autora Yoshitoki Ōima escolheu esses caracteres para refletir transparência, delicadeza e pureza.',
    verification: 'Fato confirmado',
  },
  {
    id: 'cur-2',
    category: 'Comunicação',
    title: 'Consultoria real de Língua de Sinais Japonesa (JSL)',
    content:
      'Para a adaptação cinematográfica da Kyoto Animation, a diretora Naoko Yamada e a equipe trabalharam com consultores e supervisores de Língua de Sinais Japonesa (Shuwa) para garantir que cada movimento de mãos e expressões faciais correspondesse a sinais reais.',
    verification: 'Fato confirmado',
  },
  {
    id: 'cur-3',
    category: 'Família',
    title: 'O sobrenome Nishimiya (西宮) e sua história familiar',
    content:
      'O sobrenome significa literalmente “Santuário do Oeste”. Após o divórcio provocado em parte pelo preconceito da família paterna contra a surdez de Shouko, a mãe Yaeko assumiu sozinha a criação de Shouko e Yuzuru com apoio da avó Ito.',
    verification: 'Fato confirmado',
  },
  {
    id: 'cur-4',
    category: 'Produção da obra',
    title: 'Premiação e reconhecimento do mangá original',
    content:
      'Koe no Katachi foi publicado inicialmente como one-shot em 2011 na Bessatsu Shōnen Magazine, serializado entre 2013 e 2014 na Weekly Shōnen Magazine e reconhecido pelo Ministério da Saúde, Trabalho e Bem-Estar do Japão e pela Federação Japonesa de Surdos por ampliar o debate sobre acessibilidade.',
    verification: 'Fato confirmado',
  },
  {
    id: 'cur-5',
    category: 'Personalidade e futuro',
    title: 'Seu sonho profissional revelado no mangá',
    content:
      'Nos capítulos finais do mangá (não totalmente adaptados no filme), é confirmado que Shouko decide ir para Tóquio estudar para se tornar cabeleireira e esteticista, seguindo uma vocação prática e criativa.',
    verification: 'Fato confirmado',
  },
  {
    id: 'cur-6',
    category: 'Simbolismo',
    title: 'As flores de cerejeira (Sakura) ao longo da narrativa',
    content:
      'Muitos leitores e espectadores associam a presença constante das cerejeiras na ponte e à beira do rio à cultura japonesa do mono no aware — a beleza breve dos momentos e a possibilidade de renovação após um inverno difícil.',
    verification: 'Interpretação dos fãs',
  },
  {
    id: 'cur-7',
    category: 'Simbolismo visual',
    title: 'Os aparelhos auditivos e o desenho de som do filme',
    content:
      'Fãs destacam como a direção sonora de Naoko Yamada e Kensuke Ushio utiliza o silêncio, ruídos abafados e estalos físicos (como teclas de piano desmontadas) para traduzir poeticamente a experiência sensorial e emocional entre os dois protagonistas.',
    verification: 'Interpretação dos fãs',
  },
];

export const QUOTES_AND_REFLECTIONS: QuoteReflection[] = [
  {
    id: 'q-1',
    text: '“Olá! Eu sou Shouko Nishimiya. Eu não consigo ouvir. Gostaria que conversássemos usando este caderno.”',
    sourceLabel: 'Koe no Katachi · Apresentação no caderno (Capítulo 1 / Filme)',
    kind: 'Fala verificada da obra',
    context: 'Primeira apresentação de Shouko aos novos colegas no 6º ano.',
    tone: 'sakura',
  },
  {
    id: 'q-2',
    text: '“Você e eu... podemos ser amigos?”',
    sourceLabel: 'Koe no Katachi · Diálogo em Língua de Sinais com Shoya',
    kind: 'Fala verificada da obra',
    context: 'A pergunta repetida por Shoya no reencontro e acolhida por Shouko com lágrimas de emoção.',
    tone: 'sky',
  },
  {
    id: 'q-3',
    text: '“Me desculpe.”',
    sourceLabel: 'Koe no Katachi · Expressão recorrente da personagem ao longo da obra',
    kind: 'Fala verificada da obra',
    context:
      'Na obra, essa fala simples revela como Shouko assumia culpas que não eram suas — até aprender que também merece ser acolhida.',
    tone: 'lilac',
  },
  {
    id: 'q-4',
    text: 'Há sentimentos que não precisam de palavras para serem compreendidos.',
    sourceLabel: 'Texto editorial do diário · Shouko — A Beleza do Silêncio',
    kind: 'Reflexão do site',
    context: 'Frase-tema deste espaço dedicado à trajetória de Shouko Nishimiya.',
    tone: 'peach',
  },
  {
    id: 'q-5',
    text: 'A verdadeira escuta não depende apenas dos ouvidos, mas da disposição serena de olhar alguém nos olhos e permanecer ao lado.',
    sourceLabel: 'Texto editorial do diário · Shouko — A Beleza do Silêncio',
    kind: 'Reflexão do site',
    context: 'Reflexão sobre a importância da Língua de Sinais e da empatia na história.',
    tone: 'sakura',
  },
  {
    id: 'q-6',
    text: 'Mesmo quando o mundo parece ruidoso e apressado, a gentileza discreta deixa marcas que o tempo não apaga.',
    sourceLabel: 'Texto editorial do diário · Shouko — A Beleza do Silêncio',
    kind: 'Reflexão do site',
    context: 'Reflexão sobre o amadurecimento de Shouko entre a infância e a primavera da juventude.',
    tone: 'sky',
  },
];

export const SOUNDTRACK_DATA: SoundtrackItem[] = [
  {
    id: 'ost-1',
    title: 'lit(var)',
    composer: 'Kensuke Ushio (agraph)',
    album: 'A Shape of Light (Original Soundtrack, 2016)',
    emotionalContext: 'Acompanha a catarse emocional do festival escolar no desfecho do filme.',
    musicalNote:
      'Construída sobre um piano luminoso e progressivo que cresce aos poucos, simbolizando o momento em que os muros emocionais finalmente cedem.',
    tone: 'sakura',
  },
  {
    id: 'ost-2',
    title: 'slt',
    composer: 'Kensuke Ushio (agraph)',
    album: 'A Shape of Light (Original Soundtrack, 2016)',
    emotionalContext: 'Presente nos instantes silenciosos à beira do rio e nas caminhadas tranquilas.',
    musicalNote:
      'Notas espaçadas e respirações sutis entre acordes evocam o som abafado da água e a calma contemplativa da primavera.',
    tone: 'sky',
  },
  {
    id: 'ost-3',
    title: 'lvs / lvs(var)',
    composer: 'Kensuke Ushio (agraph)',
    album: 'A Shape of Light (Original Soundtrack, 2016)',
    emotionalContext: 'Sublinha os encontros na ponte e os pequenos gestos de aproximação.',
    musicalNote:
      'O compositor gravou partes do piano desmontado por dentro para capturar ruídos mecânicos e intimidade orgânica.',
    tone: 'lilac',
  },
  {
    id: 'ost-4',
    title: 'van(var) & prc',
    composer: 'Kensuke Ushio (agraph)',
    album: 'A Shape of Light (Original Soundtrack, 2016)',
    emotionalContext: 'Traduz a fragilidade dos momentos de tensão, culpa e reconciliação familiar.',
    musicalNote:
      'Texturas mínimas e eco suave respeitam o silêncio da cena sem impor melodrama excessivo.',
    tone: 'peach',
  },
  {
    id: 'ost-5',
    title: 'Koi wo Shita no wa (恋をしたのは)',
    composer: 'aiko (Tema de encerramento)',
    album: 'Single Oficial de Koe no Katachi (2016)',
    emotionalContext: 'Toca nos créditos finais, fechando o filme com ternura e esperança.',
    musicalNote:
      'Canção suave sobre descobrir sentimentos profundos e olhar para o futuro com o coração aberto.',
    tone: 'sakura',
  },
];

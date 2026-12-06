import presets from './plant-trails.json';
import type { AppData, DataSource, Lesson, Plant, Recipe, Trail } from './types';

const plants: Plant[] = [
  {
    id: 'manjericao',
    difficulty: 'Moderada',
    difficultyNote: 'Precisa de luz pela manhã e de atenção à umidade da terra.',
    name: 'Manjericão',
    category: 'Culinária',
    icon: 'leaf',
    color: '#EAF6D9',
    sunlight: 'Sol da manhã',
    water: 'Todos os dias',
    note: 'Belisque as pontas para crescer cheio.',
  },
  {
    id: 'hortela',
    difficulty: 'Fácil',
    difficultyNote: 'Vai bem em meia-sombra e pode crescer em um vaso próprio.',
    name: 'Hortelã',
    category: 'Aromática',
    icon: 'leaf',
    color: '#DDF3E4',
    sunlight: 'Meia-sombra',
    water: 'Solo úmido',
    note: 'Prefere um cantinho fresco e vaso próprio.',
  },
  {
    id: 'alecrim',
    difficulty: 'Moderada',
    difficultyNote: 'Precisa de sol e de um vaso que drene bem para evitar excesso de água.',
    name: 'Alecrim',
    category: 'Aromática',
    icon: 'sprout',
    color: '#F2E6CE',
    sunlight: 'Sol pleno',
    water: 'A cada 2 dias',
    note: 'Gosta de terra soltinha e pouca água.',
  },
  {
    id: 'erva-cidreira',
    difficulty: 'Fácil',
    difficultyNote: 'Aceita sol ou meia-sombra e pede atenção à umidade da terra.',
    name: 'Erva-cidreira',
    category: 'Medicinal',
    icon: 'wheat',
    color: '#FBE6DB',
    sunlight: 'Sol ou meia-sombra',
    water: 'Solo úmido',
    note: 'Colha as folhas mais velhas para o chá.',
  },
  {
    id: 'calendula',
    difficulty: 'Moderada',
    difficultyNote: 'Precisa de sol direto e de observar a umidade e as flores.',
    name: 'Calêndula',
    category: 'Medicinal',
    icon: 'flower2',
    color: '#FFF0CC',
    sunlight: 'Sol pleno',
    water: 'Todos os dias',
    note: 'Suas flores atraem polinizadores queridos.',
  },
  {
    id: 'pimenta-biquinho',
    difficulty: 'Desafiadora',
    difficultyNote: 'Precisa de sol direto, atenção à rega e acompanhamento até os frutos amadurecerem.',
    name: 'Pimenta-biquinho',
    category: 'Culinária',
    icon: 'leaf',
    color: '#FBE4DF',
    sunlight: 'Sol pleno',
    water: 'Todos os dias',
    note: 'Um vaso bem iluminado já é um ótimo começo.',
  },
];

const filters = ['Todas', 'Medicinal', 'Aromática', 'Culinária'];

const basilLesson: Lesson = {
  name: 'Conheça o manjericão',
  category: 'AULA · 5 MIN',
  note: 'Sol, água e carinho na medida certa.',
  icon: 'leaf',
  paragraphs: [
    'Deixe o vaso em um lugar que receba sol da manhã. Toque a terra antes de regar e molhe a base da planta se a superfície estiver seca.',
    'Para colher, corte uma ponta do ramo logo acima de um par de folhas. Isso ajuda a planta a brotar dos lados.',
  ],
};

const lessons: Lesson[] = [
  {
    name: 'O segredo da terra viva',
    category: 'AULA · 4 MIN',
    note: 'Prepare a terra para as raízes crescerem.',
    icon: 'worm',
    paragraphs: [
      'Uma terra solta deixa o ar e a água chegarem às raízes. Misture um pouco de composto maduro ao substrato antes do plantio.',
      'Experimente apertar um punhado de terra úmida. Se o torrão ficar duro e não se desfizer com um toque, afofe a terra antes de plantar.',
    ],
  },
  {
    name: 'Sementes que contam histórias',
    category: 'AULA · 6 MIN',
    note: 'Guarde as sementes e registre de onde elas vieram.',
    icon: 'nut',
    paragraphs: [
      'Pergunte a quem cultiva na sua comunidade quais sementes costuma guardar e em que época prefere semear.',
      'Se guardar sementes já secas, use um envelope limpo e escreva o nome da planta, a origem e a data. Mantenha em local fresco e seco.',
    ],
  },
  {
    name: 'Água na medida certa',
    category: 'AULA · 3 MIN',
    note: 'Descubra quando a planta precisa de água.',
    icon: 'droplet',
    paragraphs: [
      'Toque a terra com o dedo antes de regar. Se ela ainda estiver úmida, espere e confira de novo mais tarde.',
      'Quando precisar regar, coloque água na base da planta devagar. Num vaso com furos, deixe o excesso escorrer e esvazie o pratinho.',
    ],
  },
];

const gardenTrail: Trail = {
  name: 'Primeiros passos na horta',
  completed: 3,
  lessons: [
    ...lessons,
    basilLesson,
    {
      name: 'Monte seu primeiro vaso',
      category: 'AULA · 5 MIN',
      note: 'Coloque em prática o que aprendeu sobre terra, luz e rega.',
      icon: 'sprout',
      paragraphs: [
        'Escolha um vaso com furos e coloque substrato solto. Abra um espaço no centro e acomode a muda sem apertar demais a terra.',
        'Regue devagar, deixe o excesso de água escorrer e coloque o vaso em um lugar com a luz adequada para a planta escolhida.',
      ],
    },
  ],
};

const recipes: Recipe[] = [
  {
    id: 'cha-erva-cidreira', name: 'Chá de erva-cidreira', category: 'SABERES DA VOVÓ · 10 MIN',
    note: 'Uma pausa quentinha com folhas frescas da horta.', icon: 'wheat', color: '#FBE8D9',
    ingredients: ['5 folhas de erva-cidreira própria para consumo, lavadas', '250 ml de água'],
    steps: ['Ferva a água e desligue o fogo.', 'Coloque as folhas em uma xícara e despeje a água quente.', 'Tampe por 5 a 10 minutos, coe e espere amornar antes de servir.'],
  },
  {
    id: 'pesto-talos-verdes', name: 'Pesto de talos verdes', category: 'COZINHA SEM DESPERDÍCIO · 10 MIN',
    note: 'Manjericão, talos e um fio de azeite.', icon: 'leaf', color: '#EAF6D9',
    ingredients: ['1 xícara de folhas de manjericão lavadas', '½ xícara de talos tenros de salsinha lavados e picados', '¼ de xícara de azeite', '1 dente de alho', '2 colheres de sopa de sementes de girassol sem casca', 'Sal a gosto'],
    steps: ['Bata as folhas, os talos, o alho e as sementes no processador.', 'Adicione o azeite aos poucos até formar uma pasta.', 'Ajuste o sal e sirva com massas, pães ou legumes.'],
  },
];


export const mockDataSource: DataSource = {
  async load() {
    return { plants, filters, lessons, recipes, gardenTrail, plantTrails: presets as AppData['plantTrails'] };
  },
};

import { Leaf, Sprout, Wheat, Flower2, Worm, Nut, Droplet } from 'lucide-react-native';

export type Plant = {
  id: string;
  name: string;
  category: string;
  icon: typeof Leaf;
  color: string;
  sunlight: string;
  water: string;
  note: string;
};

export const plants: Plant[] = [
  {
    id: 'manjericao',
    name: 'Manjericão',
    category: 'Culinária',
    icon: Leaf,
    color: '#EAF6D9',
    sunlight: 'Sol da manhã',
    water: 'Todos os dias',
    note: 'Belisque as pontas para crescer cheio.',
  },
  {
    id: 'hortela',
    name: 'Hortelã',
    category: 'Aromática',
    icon: Leaf,
    color: '#DDF3E4',
    sunlight: 'Meia-sombra',
    water: 'Solo úmido',
    note: 'Prefere um cantinho fresco e vaso próprio.',
  },
  {
    id: 'alecrim',
    name: 'Alecrim',
    category: 'Aromática',
    icon: Sprout,
    color: '#F2E6CE',
    sunlight: 'Sol pleno',
    water: 'A cada 2 dias',
    note: 'Gosta de terra soltinha e pouca água.',
  },
  {
    id: 'erva-cidreira',
    name: 'Erva-cidreira',
    category: 'Medicinal',
    icon: Wheat,
    color: '#FBE6DB',
    sunlight: 'Sol ou meia-sombra',
    water: 'Solo úmido',
    note: 'Colha as folhas mais velhas para o chá.',
  },
  {
    id: 'calendula',
    name: 'Calêndula',
    category: 'Medicinal',
    icon: Flower2,
    color: '#FFF0CC',
    sunlight: 'Sol pleno',
    water: 'Todos os dias',
    note: 'Suas flores atraem polinizadores queridos.',
  },
  {
    id: 'pimenta-biquinho',
    name: 'Pimenta-biquinho',
    category: 'Culinária',
    icon: Leaf,
    color: '#FBE4DF',
    sunlight: 'Sol pleno',
    water: 'Todos os dias',
    note: 'Um vaso bem iluminado já é um ótimo começo.',
  },
];

export const filters = ['Todas', 'Medicinal', 'Aromática', 'Culinária'];

export const basilLesson = {
  name: 'Conheça o manjericão',
  category: 'AULA · 5 MIN',
  note: 'Sol, água e carinho na medida certa.',
  icon: Leaf,
  paragraphs: [
    'Deixe o vaso em um lugar que receba sol da manhã. Toque a terra antes de regar e molhe a base da planta se a superfície estiver seca.',
    'Para colher, corte uma ponta do ramo logo acima de um par de folhas. Isso ajuda a planta a brotar dos lados.',
  ],
};

export const lessons = [
  {
    name: 'O segredo da terra viva',
    category: 'AULA · 4 MIN',
    note: 'Prepare a terra para as raízes crescerem.',
    icon: Worm,
    paragraphs: [
      'Uma terra solta deixa o ar e a água chegarem às raízes. Misture um pouco de composto maduro ao substrato antes do plantio.',
      'Experimente apertar um punhado de terra úmida. Se o torrão ficar duro e não se desfizer com um toque, afofe a terra antes de plantar.',
    ],
  },
  {
    name: 'Sementes que contam histórias',
    category: 'AULA · 6 MIN',
    note: 'Guarde as sementes e registre de onde elas vieram.',
    icon: Nut,
    paragraphs: [
      'Pergunte a quem cultiva na sua comunidade quais sementes costuma guardar e em que época prefere semear.',
      'Se guardar sementes já secas, use um envelope limpo e escreva o nome da planta, a origem e a data. Mantenha em local fresco e seco.',
    ],
  },
  {
    name: 'Água na medida certa',
    category: 'AULA · 3 MIN',
    note: 'Descubra quando a planta precisa de água.',
    icon: Droplet,
    paragraphs: [
      'Toque a terra com o dedo antes de regar. Se ela ainda estiver úmida, espere e confira de novo mais tarde.',
      'Quando precisar regar, coloque água na base da planta devagar. Num vaso com furos, deixe o excesso escorrer e esvazie o pratinho.',
    ],
  },
];
export type Lesson = typeof basilLesson;

export const recipes = [
  {
    id: 'cha-erva-cidreira', name: 'Chá de erva-cidreira', category: 'SABERES DA VOVÓ · 10 MIN',
    note: 'Uma pausa quentinha com folhas frescas da horta.', icon: Wheat, color: '#FBE8D9',
    ingredients: ['5 folhas de erva-cidreira própria para consumo, lavadas', '250 ml de água'],
    steps: ['Ferva a água e desligue o fogo.', 'Coloque as folhas em uma xícara e despeje a água quente.', 'Tampe por 5 a 10 minutos, coe e espere amornar antes de servir.'],
  },
  {
    id: 'pesto-talos-verdes', name: 'Pesto de talos verdes', category: 'COZINHA SEM DESPERDÍCIO · 10 MIN',
    note: 'Manjericão, talos e um fio de azeite.', icon: Leaf, color: '#EAF6D9',
    ingredients: ['1 xícara de folhas de manjericão lavadas', '½ xícara de talos tenros de salsinha lavados e picados', '¼ de xícara de azeite', '1 dente de alho', '2 colheres de sopa de sementes de girassol sem casca', 'Sal a gosto'],
    steps: ['Bata as folhas, os talos, o alho e as sementes no processador.', 'Adicione o azeite aos poucos até formar uma pasta.', 'Ajuste o sal e sirva com massas, pães ou legumes.'],
  },
];
export type Recipe = typeof recipes[number];

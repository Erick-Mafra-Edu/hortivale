export type Plant = {
  name: string;
  category: string;
  emoji: string;
  color: string;
  sunlight: string;
  water: string;
  note: string;
};

export const plants: Plant[] = [
  {
    name: 'Manjericão',
    category: 'Culinária',
    emoji: '🌿',
    color: '#EAF6D9',
    sunlight: 'Sol da manhã',
    water: 'Todos os dias',
    note: 'Belisque as pontas para crescer cheio.',
  },
  {
    name: 'Hortelã',
    category: 'Aromática',
    emoji: '🍃',
    color: '#DDF3E4',
    sunlight: 'Meia-sombra',
    water: 'Solo úmido',
    note: 'Prefere um cantinho fresco e vaso próprio.',
  },
  {
    name: 'Alecrim',
    category: 'Aromática',
    emoji: '🌱',
    color: '#F2E6CE',
    sunlight: 'Sol pleno',
    water: 'A cada 2 dias',
    note: 'Gosta de terra soltinha e pouca água.',
  },
  {
    name: 'Erva-cidreira',
    category: 'Medicinal',
    emoji: '🌾',
    color: '#FBE6DB',
    sunlight: 'Sol ou meia-sombra',
    water: 'Solo úmido',
    note: 'Colha as folhas mais velhas para o chá.',
  },
  {
    name: 'Calêndula',
    category: 'Medicinal',
    emoji: '🌼',
    color: '#FFF0CC',
    sunlight: 'Sol pleno',
    water: 'Todos os dias',
    note: 'Suas flores atraem polinizadores queridos.',
  },
  {
    name: 'Pimenta-biquinho',
    category: 'Culinária',
    emoji: '🌶️',
    color: '#FBE4DF',
    sunlight: 'Sol pleno',
    water: 'Todos os dias',
    note: 'Um vaso bem iluminado já é um ótimo começo.',
  },
];

export const filters = ['Todas', 'Medicinal', 'Aromática', 'Culinária'];

export const lessons = [
  { title: 'O segredo da terra viva', duration: '4 min', emoji: '🪱' },
  { title: 'Sementes que contam histórias', duration: '6 min', emoji: '🌰' },
  { title: 'Água na medida certa', duration: '3 min', emoji: '💧' },
];

import type { ImageSourcePropType } from 'react-native';

export const media: {
  plants: Record<string, ImageSourcePropType | undefined>;
  recipes: Record<string, ImageSourcePropType | undefined>;
  mascot: ImageSourcePropType | undefined;
} = {
  plants: {
    'manjericao': require('../assets/photos/plants/manjericao.jpg'),
    'hortela': require('../assets/photos/plants/hortela.jpg'),
    'alecrim': require('../assets/photos/plants/alecrim.jpg'),
    'erva-cidreira': require('../assets/photos/plants/erva-cidreira.jpg'),
    'calendula': require('../assets/photos/plants/calendula.jpg'),
    'pimenta-biquinho': require('../assets/photos/plants/pimenta-biquinho.jpg'),
  },
  recipes: { 'cha-erva-cidreira': undefined, 'pesto-talos-verdes': undefined },
  mascot: require('../assets/mascot/poti.png'),
};

export const plantPhotoCredits: Record<string, { author: string; label: string; source: string; license?: string } | undefined> = {
  'manjericao': { author: 'H. Zell', label: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Ocimum_basilicum_001.JPG', license: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  'hortela': { author: 'Commonists', label: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mint_leaves_(Mentha_spicata).jpg', license: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  'alecrim': { author: 'Garitzko', label: 'Domínio público', source: 'https://commons.wikimedia.org/wiki/File:Rosmarin.jpg' },
  'erva-cidreira': { author: 'Garitzko', label: 'Domínio público', source: 'https://commons.wikimedia.org/wiki/File:Melissa_officinalis.jpg' },
  'calendula': { author: 'Dejean2000', label: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Ringelblume_Calendula_officinalis_L.jpg', license: 'https://creativecommons.org/licenses/by/4.0/' },
  'pimenta-biquinho': { author: 'Francisco José B. Reifschneider', label: 'CC BY 4.0', source: 'https://doi.org/10.1590/S0102-053620180417', license: 'https://creativecommons.org/licenses/by/4.0/' },
};

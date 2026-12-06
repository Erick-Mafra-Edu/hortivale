import type { ImageSourcePropType } from 'react-native';

export const media: {
  plants: Record<string, ImageSourcePropType | undefined>;
  recipes: Record<string, ImageSourcePropType | undefined>;
  mascot: ImageSourcePropType | undefined;
} = {
  plants: {
    'manjericao': undefined,
    'hortela': undefined,
    'alecrim': undefined,
    'erva-cidreira': undefined,
    'calendula': undefined,
    'pimenta-biquinho': undefined,
  },
  recipes: { 'cha-erva-cidreira': undefined, 'pesto-talos-verdes': undefined },
  mascot: require('../assets/mascot/poti.png'),
};

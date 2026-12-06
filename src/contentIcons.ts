import { Droplet, Flower2, Leaf, Nut, Sprout, Wheat, Worm } from 'lucide-react-native';
import type { IconKey } from './data/types';

export const contentIcons = {
  droplet: Droplet,
  flower2: Flower2,
  leaf: Leaf,
  nut: Nut,
  sprout: Sprout,
  wheat: Wheat,
  worm: Worm,
} satisfies Record<IconKey, typeof Leaf>;

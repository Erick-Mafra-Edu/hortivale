export type IconKey = 'leaf' | 'sprout' | 'wheat' | 'flower2' | 'worm' | 'nut' | 'droplet';

type Content = {
  name: string;
  category: string;
  note: string;
  icon: IconKey;
};

export type Plant = Content & { id: string; color: string; sunlight: string; water: string; difficulty: 'Fácil' | 'Moderada' | 'Desafiadora'; difficultyNote: string };
export type Recipe = Content & { id: string; color: string; ingredients: string[]; steps: string[] };
export type Lesson = Content & { paragraphs: string[] };
export type Trail = { name: string; completed: number; lessons: Lesson[] };

export type CareReminder = { hour: number; minute: number; text: string };
export type PlantTrail = Trail & { specialCare: string; reminder: CareReminder };

export interface AppData {
  plantTrails: Record<string, PlantTrail | undefined>;
  plants: Plant[];
  filters: string[];
  lessons: Lesson[];
  recipes: Recipe[];
  gardenTrail: Trail;
}

export interface DataSource {
  load(): Promise<AppData>;
}

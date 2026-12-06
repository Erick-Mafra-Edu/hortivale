import { mockDataSource } from './mock';
import { realDataSource } from './real';

export const dataSource = process.env.EXPO_PUBLIC_DATA_MODE === 'real' ? realDataSource : mockDataSource;
export type { AppData, CareReminder, Lesson, PlantTrail, Plant, Recipe, Trail } from './types';

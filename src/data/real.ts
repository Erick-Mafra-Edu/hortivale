import type { DataSource } from './types';

export const realDataSource: DataSource = {
  async load() {
    throw new Error('A fonte de dados real ainda não está implementada.');
  },
};

import { GRID_SIZE } from './constants.js';

export type Level = number[][];

export function createLevel(): Level {
  return Array.from({ length: GRID_SIZE });
}

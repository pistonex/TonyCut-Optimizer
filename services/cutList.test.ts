import { describe, expect, it } from 'vitest';
import { UsedStock } from '../types';
import { aggregateCutList } from './cutList';

const makeBoard = (stockId: string, placedItems: UsedStock['placedItems']): UsedStock => ({
  stockId,
  stockName: `Placa ${stockId}`,
  width: 183,
  length: 275,
  placedItems,
  waste: 0,
  offcuts: [],
});

const makePiece = (itemId: string, name: string, w: number, h: number) => ({
  itemId,
  name,
  x: 0,
  y: 0,
  w,
  h,
  originalLength: w,
  originalWidth: h,
  rotated: false,
  edges: { top: false, right: false, bottom: false, left: false },
});

describe('aggregateCutList', () => {
  it('combines matching cuts across boards and keeps distinct labels separate', () => {
    const list = aggregateCutList([
      makeBoard('1', [
        makePiece('a', 'Estante', 245, 58),
        { ...makePiece('b', 'Tapa', 58, 245), originalLength: 245, originalWidth: 58, rotated: true },
      ]),
      makeBoard('2', [
        makePiece('c', 'Estante', 245, 58),
        makePiece('d', 'Estante', 245, 30),
      ]),
    ]);

    expect(list).toEqual([
      { name: 'Estante', width: 245, height: 30, quantity: 1 },
      { name: 'Estante', width: 245, height: 58, quantity: 2 },
      { name: 'Tapa', width: 245, height: 58, quantity: 1 },
    ]);
  });

  it('applies configured edge-band deductions to cut dimensions', () => {
    const list = aggregateCutList([
      makeBoard('1', [{
        ...makePiece('a', 'Tapa', 244.8, 57.8),
        originalLength: 245,
        originalWidth: 58,
        edges: { top: true, right: true, bottom: true, left: true },
      }]),
    ], 0.1);

    expect(list).toEqual([
      { name: 'Tapa', width: 244.8, height: 57.8, quantity: 1 },
    ]);
  });
});

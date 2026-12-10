import { UsedStock } from '../types';

export interface CutListRow {
  name: string;
  width: number;
  height: number;
  quantity: number;
}

export const aggregateCutList = (usedStock: UsedStock[], edgeThickness = 0): CutListRow[] => {
  const grouped = new Map<string, CutListRow>();

  usedStock.forEach(board => {
    board.placedItems.forEach(item => {
      const length = Math.max(
        0.1,
        item.originalLength - (Number(item.edges.left) + Number(item.edges.right)) * edgeThickness,
      );
      const width = Math.max(
        0.1,
        item.originalWidth - (Number(item.edges.top) + Number(item.edges.bottom)) * edgeThickness,
      );
      const key = JSON.stringify([item.name, length, width]);
      const existing = grouped.get(key);

      if (existing) {
        existing.quantity += 1;
      } else {
        grouped.set(key, {
          name: item.name,
          width: length,
          height: width,
          quantity: 1,
        });
      }
    });
  });

  return Array.from(grouped.values()).sort((a, b) =>
    a.name.localeCompare(b.name) || a.width - b.width || a.height - b.height
  );
};

import { CutItem } from '../types';

export const parseCutItemsCSV = (csv: string, defaultMaterial: string): CutItem[] => {
  const lines = csv.split(/\r?\n/);
  const items: CutItem[] = [];

  lines.forEach((line, index) => {
    if (index === 0 || !line.trim()) return;

    const columns = line.split(',');
    if (columns.length < 3) return;

    items.push({
      id: Math.random().toString(36),
      name: columns[0]?.trim() || 'Pieza',
      length: parseFloat(columns[1]) || 0,
      width: parseFloat(columns[2]) || 0,
      quantity: parseInt(columns[3], 10) || 1,
      material: columns[4]?.trim() || defaultMaterial,
      grain: false,
      edges: { top: false, right: false, bottom: false, left: false },
    });
  });

  return items;
};

import { CutItem, Settings, StockItem } from '../types';

const millimetersPerUnit: Record<Settings['units'], number> = {
  mm: 1,
  cm: 10,
  inch: 25.4,
};

export const convertMeasurement = (
  value: number,
  from: Settings['units'],
  to: Settings['units'],
): number => {
  if (!Number.isFinite(value) || from === to) return value;
  return Number((value * millimetersPerUnit[from] / millimetersPerUnit[to]).toFixed(6));
};

export const formatMeasurement = (value: number, units: Settings['units']): string => {
  const precision = units === 'mm' ? 0 : 1;
  return String(Number(value.toFixed(precision)));
};

export const convertProjectMeasurements = (
  items: CutItem[],
  stock: StockItem[],
  settings: Settings,
  units: Settings['units'],
) => {
  if (settings.units === units) return { items, stock, settings };

  const convert = (value: number) => convertMeasurement(value, settings.units, units);

  return {
    items: items.map(item => ({
      ...item,
      length: convert(item.length),
      width: convert(item.width),
    })),
    stock: stock.map(sheet => ({
      ...sheet,
      length: convert(sheet.length),
      width: convert(sheet.width),
    })),
    settings: {
      ...settings,
      units,
      bladeThickness: convert(settings.bladeThickness),
      edgeThickness: convert(settings.edgeThickness),
      stockMargin: convert(settings.stockMargin),
    },
  };
};

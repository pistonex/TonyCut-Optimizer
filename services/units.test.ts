import { describe, expect, it } from 'vitest';
import { convertMeasurement, convertProjectMeasurements, formatMeasurement } from './units';
import { CutItem, Settings, StockItem } from '../types';

const settings: Settings = {
  units: 'cm',
  bladeThickness: 0.4,
  edgeThickness: 0.1,
  stockMargin: 1,
  optimizePerformance: 'quality',
};

const items: CutItem[] = [{
  id: 'item',
  name: 'Panel',
  length: 330,
  width: 270,
  quantity: 1,
  material: 'Madera',
  grain: false,
  edges: { top: false, right: false, bottom: false, left: false },
}];

const stock: StockItem[] = [{
  id: 'stock',
  name: 'Placa',
  length: 275,
  width: 183,
  quantity: 1,
  material: 'Madera',
  grainDirection: 'long',
}];

describe('unit conversion', () => {
  it('converts project dimensions and settings when changing cm to mm', () => {
    const converted = convertProjectMeasurements(items, stock, settings, 'mm');

    expect(converted.items[0]).toMatchObject({ length: 3300, width: 2700 });
    expect(converted.stock[0]).toMatchObject({ length: 2750, width: 1830 });
    expect(converted.settings).toMatchObject({
      units: 'mm',
      bladeThickness: 4,
      edgeThickness: 1,
      stockMargin: 10,
    });
  });

  it('converts between metric and imperial units without losing physical size', () => {
    expect(convertMeasurement(25.4, 'mm', 'inch')).toBe(1);
    expect(convertMeasurement(1, 'inch', 'cm')).toBe(2.54);
  });

  it('omits unnecessary trailing zeroes in dimensions', () => {
    expect(formatMeasurement(245, 'cm')).toBe('245');
    expect(formatMeasurement(58, 'cm')).toBe('58');
    expect(formatMeasurement(58.4, 'cm')).toBe('58.4');
  });
});

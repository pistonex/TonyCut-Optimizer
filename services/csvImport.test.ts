import { describe, expect, it } from 'vitest';
import { parseCutItemsCSV } from './csvImport';

describe('parseCutItemsCSV', () => {
  it('uses the single available stock material when CSV has no material column', () => {
    const items = parseCutItemsCSV(
      'nombre,largo,ancho,cantidad\nPuerta,120,60,2',
      'Melamina Blanca',
    );

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      name: 'Puerta',
      length: 120,
      width: 60,
      quantity: 2,
      material: 'Melamina Blanca',
    });
  });

  it('uses an explicit material in the optional fifth CSV column', () => {
    const items = parseCutItemsCSV(
      'nombre,largo,ancho,cantidad,material\nEstante,58,30,4,Melamina Roble',
      'Melamina Blanca',
    );

    expect(items[0].material).toBe('Melamina Roble');
  });
});

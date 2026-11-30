import { describe, expect, it } from 'vitest';
import { formatearPesos } from './dinero.js';

describe('Formato de los montos', () => {
  it.each([
    [500, '$ 500'],
    [12500, '$ 12.500'],
    [1250000, '$ 1.250.000'],
  ])('CA-10: muestra %i como "%s", con espacio normal', (pesos, esperado) => {
    expect(formatearPesos(pesos)).toBe(esperado);
  });
});

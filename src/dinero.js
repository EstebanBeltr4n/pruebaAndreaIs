export const MONTO_MAXIMO = 10_000_000;

// 12500 o 12.500. El grupo inicial no puede empezar en cero: 0.500 no son quinientos pesos.
const ENTERO = /^-?(\d+|[1-9]\d{0,2}(\.\d{3})+)$/;
const CON_CENTAVOS = /^-?(\d+|[1-9]\d{0,2}(\.\d{3})+)?[.,]\d+$/;

const formato = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export function formatearPesos(pesos) {
  return formato.format(pesos).replace(/\s/g, ' ');
}

// Devuelve { monto } en pesos enteros, o { error } con el primer problema encontrado.
export function leerMonto(texto) {
  const escrito = texto.trim();
  if (escrito === '') return { error: 'montoVacio' };
  if (CON_CENTAVOS.test(escrito) && !ENTERO.test(escrito)) return { error: 'montoConCentavos' };
  if (!ENTERO.test(escrito)) return { error: 'montoNoEsNumero' };

  const monto = Number(escrito.replaceAll('.', ''));
  if (monto <= 0) return { error: 'montoNoPositivo' };
  if (monto > MONTO_MAXIMO) return { error: 'montoMayorAlMaximo' };
  return { monto };
}

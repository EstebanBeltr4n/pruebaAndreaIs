import { MONTO_MAXIMO, formatearPesos, leerMonto } from './dinero.js';

export const CATEGORIAS = ['Transporte', 'Comida', 'Materiales/fotocopias', 'Datos', 'Otros'];

const MENSAJES = {
  montoVacio: 'Escribe el monto del gasto.',
  montoNoEsNumero: 'Escribe el monto solo con números, por ejemplo 12500 o 12.500.',
  montoNoPositivo: 'El monto debe ser mayor que cero.',
  montoConCentavos: 'El monto no puede tener centavos.',
  montoMayorAlMaximo: `El monto máximo por gasto es ${formatearPesos(MONTO_MAXIMO)}.`,
  faltaFecha: 'Elige la fecha del gasto.',
  faltaCategoria: 'Elige la categoría del gasto.',
};

// Devuelve { gasto } si todo es válido, o { errores } con un mensaje por campo.
export function validarGasto({ monto: montoEscrito, fecha, categoria }) {
  const { monto, error } = leerMonto(montoEscrito);

  const errores = {};
  if (error) errores.monto = MENSAJES[error];
  if (!fecha) errores.fecha = MENSAJES.faltaFecha;
  if (!CATEGORIAS.includes(categoria)) errores.categoria = MENSAJES.faltaCategoria;

  if (Object.keys(errores).length > 0) return { errores };
  return { gasto: { monto, fecha, categoria } };
}

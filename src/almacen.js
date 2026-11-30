const CLAVE_GASTOS = 'control-gastos:gastos';

export function leerGastos() {
  return JSON.parse(localStorage.getItem(CLAVE_GASTOS) ?? '[]');
}

// Parte de lo guardado y no de lo que hay en pantalla, para no borrar
// un gasto registrado desde otra pestaña.
export function agregarGasto(gasto) {
  const gastos = [...leerGastos(), gasto];
  localStorage.setItem(CLAVE_GASTOS, JSON.stringify(gastos));
  return gastos;
}

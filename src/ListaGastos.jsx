import { formatearPesos } from './dinero.js';

// Reordena el texto AAAA-MM-DD. Con Date, en Colombia se mostraría el día anterior.
function formatearFecha(fecha) {
  return fecha.split('-').reverse().join('/');
}

export default function ListaGastos({ gastos }) {
  return (
    <ul aria-label="Gastos registrados">
      {gastos
        .map((gasto, indice) => (
          <li key={indice}>
            {formatearPesos(gasto.monto)} · {formatearFecha(gasto.fecha)} · {gasto.categoria}
          </li>
        ))
        .reverse()}
    </ul>
  );
}

import { useState } from 'react';
import { agregarGasto, leerGastos } from './almacen.js';
import FormularioGasto from './FormularioGasto.jsx';
import ListaGastos from './ListaGastos.jsx';

export default function App() {
  const [gastos, setGastos] = useState(leerGastos);

  return (
    <>
      <h1>Proyecto base</h1>
      <FormularioGasto onRegistrar={(gasto) => setGastos(agregarGasto(gasto))} />
      <ListaGastos gastos={gastos} />
    </>
  );
}

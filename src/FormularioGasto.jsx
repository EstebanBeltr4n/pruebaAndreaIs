import { useState } from 'react';
import { CATEGORIAS, validarGasto } from './gastos.js';

const VACIO = { monto: '', fecha: '', categoria: '' };

export default function FormularioGasto({ onRegistrar }) {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});

  function enviar(evento) {
    evento.preventDefault();
    const resultado = validarGasto(datos);
    if (resultado.errores) {
      setErrores(resultado.errores);
      return;
    }
    onRegistrar(resultado.gasto);
    setDatos(VACIO);
    setErrores({});
  }

  const propsDe = (campo) => ({
    id: campo,
    value: datos[campo],
    onChange: (evento) => setDatos({ ...datos, [campo]: evento.target.value }),
    'aria-invalid': campo in errores,
    'aria-describedby': campo in errores ? `error-${campo}` : undefined,
  });

  return (
    <form onSubmit={enviar} noValidate>
      <Campo id="monto" etiqueta="Monto" error={errores.monto}>
        <input type="text" inputMode="numeric" autoComplete="off" {...propsDe('monto')} />
      </Campo>
      <Campo id="fecha" etiqueta="Fecha" error={errores.fecha}>
        <input type="date" {...propsDe('fecha')} />
      </Campo>
      <Campo id="categoria" etiqueta="Categoría" error={errores.categoria}>
        <select {...propsDe('categoria')}>
          <option value="">Elige una categoría</option>
          {CATEGORIAS.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </Campo>
      <button type="submit">Registrar gasto</button>
    </form>
  );
}

function Campo({ id, etiqueta, error, children }) {
  return (
    <div>
      <label htmlFor={id}>{etiqueta}</label> {children}{' '}
      {error && (
        <span id={`error-${id}`} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

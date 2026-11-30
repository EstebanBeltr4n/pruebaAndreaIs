import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App.jsx';

const GASTO_VALIDO = { monto: '12500', fecha: '2026-11-30', categoria: 'Comida' };

const MENSAJES = {
  montoVacio: 'Escribe el monto del gasto.',
  montoNoEsNumero: 'Escribe el monto solo con números, por ejemplo 12500 o 12.500.',
  montoNoPositivo: 'El monto debe ser mayor que cero.',
  montoConCentavos: 'El monto no puede tener centavos.',
  montoMayorAlMaximo: 'El monto máximo por gasto es $ 10.000.000.',
  faltaFecha: 'Elige la fecha del gasto.',
  faltaCategoria: 'Elige la categoría del gasto.',
};

const campo = (etiqueta) => screen.getByLabelText(etiqueta);

function registrar(datos) {
  const { monto, fecha, categoria } = { ...GASTO_VALIDO, ...datos };
  fireEvent.change(campo('Monto'), { target: { value: monto } });
  fireEvent.change(campo('Fecha'), { target: { value: fecha } });
  fireEvent.change(campo('Categoría'), { target: { value: categoria } });
  fireEvent.click(screen.getByRole('button', { name: 'Registrar gasto' }));
}

function gastosEnLista() {
  const lista = screen.getByRole('list', { name: 'Gastos registrados' });
  return within(lista)
    .queryAllByRole('listitem')
    .map((gasto) => gasto.textContent);
}

// Devuelve el mensaje solo si está junto al campo: mismo contenedor y asociado a él.
function mensajeJuntoA(etiqueta) {
  const id = campo(etiqueta).getAttribute('aria-describedby');
  const mensaje = id && document.getElementById(id);
  if (!mensaje) return null;
  expect(mensaje.parentElement).toBe(campo(etiqueta).parentElement);
  return mensaje.textContent;
}

function datosGuardados() {
  return Object.values({ ...localStorage }).join('');
}

function volverACargar() {
  cleanup();
  render(<App />);
}

beforeEach(() => {
  localStorage.clear();
  render(<App />);
});

afterEach(cleanup);

describe('Registro de gastos', () => {
  it('CA-01: el gasto aparece en la lista con monto, fecha y categoría', () => {
    expect(gastosEnLista()).toEqual([]);

    registrar();

    const [gasto, ...otros] = gastosEnLista();
    expect(otros).toEqual([]);
    expect(gasto).toContain('$ 12.500');
    expect(gasto).toContain('30/11/2026');
    expect(gasto).toContain('Comida');
  });

  it('CA-01: muestra primero el último gasto registrado', () => {
    registrar({ monto: '2000', fecha: '2026-11-30' });
    registrar({ monto: '3000', fecha: '2026-11-01' });

    const gastos = gastosEnLista();
    expect(gastos).toHaveLength(2);
    expect(gastos[0]).toContain('$ 3.000');
    expect(gastos[1]).toContain('$ 2.000');
  });

  it('CA-01: limpia el formulario y los mensajes después de guardar', () => {
    registrar({ monto: '' });
    registrar();

    expect(campo('Monto').value).toBe('');
    expect(campo('Fecha').value).toBe('');
    expect(campo('Categoría').value).toBe('');
    expect(mensajeJuntoA('Monto')).toBeNull();
  });

  it.each([
    ['12500', '$ 12.500'],
    ['12.500', '$ 12.500'],
    [' 12500 ', '$ 12.500'],
    ['1.250.000', '$ 1.250.000'],
    ['1', '$ 1'],
    ['10000000', '$ 10.000.000'],
    ['10.000.000', '$ 10.000.000'],
  ])('CA-01: acepta el monto "%s" y lo muestra como "%s"', (monto, esperado) => {
    registrar({ monto });

    const gastos = gastosEnLista();
    expect(gastos).toHaveLength(1);
    expect(gastos[0]).toMatch(new RegExp(`${esperado.replace(/[.$]/g, '\\$&')}(?![\\d.])`));
  });

  it('CA-15: ofrece exactamente las cinco categorías', () => {
    const opciones = within(campo('Categoría'))
      .getAllByRole('option')
      .filter((opcion) => opcion.value !== '')
      .map((opcion) => opcion.textContent);

    expect(opciones).toEqual([
      'Transporte',
      'Comida',
      'Materiales/fotocopias',
      'Datos',
      'Otros',
    ]);
  });

  it.each(['Transporte', 'Comida', 'Materiales/fotocopias', 'Datos', 'Otros'])(
    'CA-15: se puede registrar un gasto en la categoría "%s"',
    (categoria) => {
      registrar({ categoria });

      expect(gastosEnLista()).toHaveLength(1);
      expect(gastosEnLista()[0]).toContain(categoria);
    },
  );
});

describe('Casos de error del registro', () => {
  function esperarMontoRechazado(monto, mensaje) {
    registrar({ monto });

    expect(mensajeJuntoA('Monto')).toBe(mensaje);
    expect(gastosEnLista()).toEqual([]);
    expect(datosGuardados()).not.toContain('Comida');
  }

  it.each([
    ['', MENSAJES.montoVacio],
    ['   ', MENSAJES.montoVacio],
    ['doce mil', MENSAJES.montoNoEsNumero],
    ['12a', MENSAJES.montoNoEsNumero],
    ['1e5', MENSAJES.montoNoEsNumero],
    ['12.50.0', MENSAJES.montoNoEsNumero],
    ['0', MENSAJES.montoNoPositivo],
    ['-1', MENSAJES.montoNoPositivo],
    ['-12.500', MENSAJES.montoNoPositivo],
  ])('CA-02: no guarda un gasto con monto "%s" y muestra "%s"', esperarMontoRechazado);

  it.each([
    ['12500,50', MENSAJES.montoConCentavos],
    ['12.500,50', MENSAJES.montoConCentavos],
    ['12.5', MENSAJES.montoConCentavos],
    ['0,5', MENSAJES.montoConCentavos],
    ['0.500', MENSAJES.montoConCentavos],
    ['12,500', MENSAJES.montoConCentavos],
    ['-12,5', MENSAJES.montoConCentavos],
    ['10000001', MENSAJES.montoMayorAlMaximo],
    ['10.000.001', MENSAJES.montoMayorAlMaximo],
    ['99999999999999999999', MENSAJES.montoMayorAlMaximo],
  ])('CA-17: no guarda un gasto con monto "%s" y muestra "%s"', esperarMontoRechazado);

  it.each([
    ['la fecha', { fecha: '' }, null, MENSAJES.faltaFecha, null],
    ['la categoría', { categoria: '' }, null, null, MENSAJES.faltaCategoria],
    [
      'la fecha y la categoría',
      { fecha: '', categoria: '' },
      null,
      MENSAJES.faltaFecha,
      MENSAJES.faltaCategoria,
    ],
  ])('CA-14: no guarda si falta %s e indica cuál falta', (_, datos, monto, fecha, categoria) => {
    registrar(datos);

    expect(mensajeJuntoA('Monto')).toBe(monto);
    expect(mensajeJuntoA('Fecha')).toBe(fecha);
    expect(mensajeJuntoA('Categoría')).toBe(categoria);
    expect(gastosEnLista()).toEqual([]);
    expect(datosGuardados()).not.toContain('12500');
  });

  it('CA-02: con varios errores muestra todos los mensajes a la vez', () => {
    registrar({ monto: '', fecha: '', categoria: '' });

    expect(mensajeJuntoA('Monto')).toBe(MENSAJES.montoVacio);
    expect(mensajeJuntoA('Fecha')).toBe(MENSAJES.faltaFecha);
    expect(mensajeJuntoA('Categoría')).toBe(MENSAJES.faltaCategoria);
  });

  it('CA-02: conserva lo escrito cuando no guarda', () => {
    registrar({ monto: 'doce mil' });

    expect(campo('Monto').value).toBe('doce mil');
    expect(campo('Fecha').value).toBe('2026-11-30');
    expect(campo('Categoría').value).toBe('Comida');
  });
});

describe('Datos guardados', () => {
  it('CA-13: los gastos siguen ahí al volver a cargar la aplicación', () => {
    registrar({ monto: '2000', categoria: 'Transporte' });
    registrar({ monto: '12.500' });
    const antes = gastosEnLista();

    volverACargar();

    expect(antes).toHaveLength(2);
    expect(gastosEnLista()).toEqual(antes);
  });

  it('CA-13: un gasto registrado después de volver a cargar no reemplaza los anteriores', () => {
    registrar({ monto: '2000' });
    volverACargar();
    registrar({ monto: '3000' });
    volverACargar();

    expect(gastosEnLista()).toHaveLength(2);
  });

  it('CA-13: un gasto guardado desde otra pestaña no se pierde', () => {
    registrar({ monto: '2000' });
    const conUnGasto = { ...localStorage };
    registrar({ monto: '3000' });
    // La otra pestaña dejó guardado solo el primer gasto.
    localStorage.clear();
    Object.entries(conUnGasto).forEach(([clave, valor]) =>
      localStorage.setItem(clave, valor.replace('2000', '7000')),
    );

    registrar({ monto: '4000' });

    expect(datosGuardados()).toContain('7000');
    expect(datosGuardados()).toContain('4000');
  });

  it('CA-13: guarda el monto como entero y la fecha como AAAA-MM-DD', () => {
    registrar({ monto: '12.500', fecha: '2026-11-30' });

    expect(datosGuardados()).toMatch(/:\s*12500\b(?!\.)/);
    expect(datosGuardados()).toContain('"2026-11-30"');
  });
});

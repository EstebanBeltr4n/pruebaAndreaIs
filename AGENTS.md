# Control de gastos

## Propósito
Aplicación web para que estudiantes de universidad pública en Colombia registren sus gastos y sepan cuánto les queda en el mes.

## Dónde está la información
- Contexto del producto: `docs/01-contexto.md`
- Qué construir: `SPEC.md`

## Stack
- Solo las dependencias que ya están en `package.json`.
- Los datos se guardan en `localStorage`. Sin backend ni servicios externos.

## Comandos
- Ejecutar: `npm run dev`
- Probar: `npm test`
- Compilar: `npm run build`

## Límites
- No agregar, quitar ni actualizar dependencias.
- No modificar sin aprobación: `SPEC.md`, `docs/`, `plantillas/`, `package.json`, `package-lock.json`, `vite.config.js`.
- No borrar archivos sin aprobación: el proyecto no usa Git.
- No borrar ni debilitar pruebas para que pasen. Una prueba solo cambia si contradice `SPEC.md` o un cambio aprobado, y se avisa.
- No construir nada que no esté en `SPEC.md`. Si falta un dato o hay una pregunta abierta, preguntar antes de escribir código.

## Reglas
- Guardar y calcular los montos como enteros en pesos: `12500`, no `12500.5` ni `"$ 12.500"`.
- Mostrar los montos con una sola función compartida que devuelva `$ 12.500` con espacio normal (`Intl` en `es-CO` usa U+00A0).
- Guardar las fechas como `AAAA-MM-DD` en hora local. No usar `toISOString()` ni `new Date('AAAA-MM-DD')`: en Colombia cambian el día.

## Definición de terminado
- `npm test` pasa completo, sin `skip`, `todo` ni `only`.
- `npm run build` termina sin errores.
- Cada criterio implementado tiene al menos una prueba con su código en el nombre: `CA-02: no guarda un gasto con monto cero`.
- Si el cambio guarda datos, una prueba comprueba que siguen ahí al volver a cargar la aplicación.
- El resumen final lista archivos cambiados, criterios `CA-xx` cubiertos y lo que no se pudo comprobar.

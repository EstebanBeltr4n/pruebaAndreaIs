# Control de gastos

## Objetivo
Una aplicación web para que estudiantes de universidad pública en Colombia (17 a 30 años, estratos 1 a 3, ingreso mínimo de alrededor de $ 2.000.000 COP o menos) registren sus gastos y decidan de antemano cuánto gastar, cuánto ahorrar y cuánto reservar para imprevistos. Busca que la persona sepa en qué se le va la plata y cuánto le queda para llegar a fin de mes.

## Alcance
- Registro de gastos: registrar cada ingreso con monto y fecha, y cada gasto con monto, fecha y categoría.
- Consulta: ver los gastos registrados, el dinero disponible y los totales por categoría y por periodo.
- Límites: definir un límite por categoría y un límite total del mes; ver cuánto se ha usado y cuánto queda.
- Ahorro: definir una meta, apartar dinero y ver el progreso.
- Colchón: reservar dinero para imprevistos, separado del ahorro, y usarlo con confirmación.

## Fuera de alcance
- Conectarse automáticamente a Nequi, Daviplata, Bancolombia u otro banco: el registro es manual.
- Procesar pagos o transferencias.
- Manejar varias personas o cuentas compartidas.
- Inversiones, créditos o contabilidad empresarial.
- Crear, renombrar o borrar categorías.

## Reglas de negocio
- RN-01: todo gasto tiene un monto mayor que cero, una fecha y una categoría.
- RN-02: la moneda es el peso colombiano (COP), sin centavos, con formato `$ 12.500`.
- RN-03: el dinero disponible es el ingreso del mes menos los gastos, el ahorro apartado y el colchón apartado.
- RN-04: el dinero apartado como ahorro o como colchón no cuenta como dinero disponible para gastar.
- RN-05: no se puede apartar más dinero del que está disponible.
- RN-06: el colchón solo se usa cuando la persona lo confirma; no se gasta como un gasto normal.
- RN-07: la persona puede definir un límite para cada categoría y un límite total del mes; ninguno es obligatorio.
- RN-08: superar un límite no borra ni bloquea el gasto: se registra y se avisa.
- RN-09: el ingreso del mes es la suma de los ingresos registrados con fecha de ese mes.
- RN-10: las categorías son transporte, comida, materiales/fotocopias, datos y otros.
- RN-11: el monto de un gasto es un número entero de pesos, de `$ 1` a `$ 10.000.000`; se puede escribir con o sin punto de miles.
- RN-12: cuando un dato del gasto no es válido, el mensaje aparece junto a su campo, se muestran a la vez todos los mensajes que correspondan y se conserva lo escrito. Los textos son:

| Caso | Mensaje |
|---|---|
| Monto vacío | Escribe el monto del gasto. |
| Monto que no es un número, como `doce mil` | Escribe el monto solo con números, por ejemplo 12500 o 12.500. |
| Monto cero o negativo | El monto debe ser mayor que cero. |
| Monto con centavos | El monto no puede tener centavos. |
| Monto mayor que el máximo | El monto máximo por gasto es $ 10.000.000. |
| Falta la fecha | Elige la fecha del gasto. |
| Falta la categoría | Elige la categoría del gasto. |

## Criterios de aceptación

### Registro de gastos
- CA-01: la persona puede registrar un gasto con monto, fecha y categoría, y el gasto aparece en la lista.
- CA-12: la persona puede registrar cada ingreso con monto y fecha; la aplicación muestra el ingreso del mes como la suma de los ingresos de ese mes y lo usa para calcular el dinero disponible.
- CA-15: al registrar un gasto, la persona elige una de las cinco categorías de RN-10; la aplicación no ofrece ninguna otra.

### Consulta
- CA-03: la aplicación muestra el total gastado en el mes y el total por cada categoría.
- CA-10: todos los montos se muestran en COP con el formato `$ 12.500`.
- CA-11: la aplicación calcula el dinero disponible como ingreso del mes menos gastos, ahorro apartado y colchón apartado.
- CA-13: al cerrar y volver a abrir la aplicación en el mismo navegador, siguen ahí el ingreso, los gastos, los límites, el ahorro y el colchón.

### Límites
- CA-04: la persona puede definir un límite por categoría y un límite total del mes, y la aplicación muestra para cada límite definido el gasto acumulado, el límite y lo que queda.
- CA-05: cuando el gasto acumulado de una categoría o el total del mes supera su límite, la aplicación muestra una advertencia visible, pero guarda el gasto.
- CA-16: si una categoría o el mes no tiene límite, la aplicación muestra su gasto acumulado y no muestra advertencia.

### Ahorro
- CA-06: la persona puede definir una meta de ahorro y apartar un monto; la aplicación muestra cuánto lleva ahorrado y cuánto falta para la meta.

### Colchón
- CA-07: la persona puede definir un colchón con un monto objetivo y apartar dinero para él.
- CA-08: al usar el colchón, la aplicación pide confirmación y descuenta el monto usado del colchón, no del ahorro.

### Casos de error y límites
- CA-02: si el monto está vacío, no es un número, es cero o es negativo, la aplicación no guarda el gasto y muestra el mensaje de RN-12 que corresponde. (Registro)
- CA-09: la aplicación impide apartar para ahorro o colchón más dinero del disponible. (Ahorro y colchón)
- CA-14: si falta la fecha o la categoría, la aplicación no guarda el gasto e indica cuál dato falta, con el mensaje de RN-12. (Registro)
- CA-17: si el monto tiene centavos o supera `$ 10.000.000`, la aplicación no guarda el gasto y muestra un mensaje que indica cuál de los dos es el problema, con el mensaje de RN-12. (Registro)

## Preguntas abiertas

### Registro de gastos
- PA-03: ¿Se puede editar o borrar un gasto o un ingreso ya registrado?
- PA-05: ¿En cuántos pasos o segundos se debe poder registrar un gasto?

### Consulta
- PA-06: ¿Qué periodos se pueden consultar (día, semana, mes)?
- PA-07: ¿Cómo se muestra el dinero disponible cuando los gastos lo dejan por debajo de cero?
- PA-08: ¿En qué ancho de pantalla de celular se debe poder usar la aplicación?
- PA-18: ¿El dinero disponible que sobra al terminar el mes pasa al mes siguiente?

### Límites
- PA-19: ¿Los límites se conservan de un mes al siguiente o se definen de nuevo cada mes?

### Ahorro y colchón
- PA-10: ¿La meta de ahorro y el objetivo del colchón son un monto fijo o un porcentaje del ingreso?
- PA-11: ¿El colchón se llena una vez o se va sumando mes a mes? ¿Qué pasa con el ahorro al cambiar de mes?
- PA-12: Al usar el colchón, ¿el monto queda registrado como gasto y cuenta para los límites, o vuelve al dinero disponible?
- PA-13: ¿Qué pasa al intentar usar más dinero del que hay en el colchón?
- PA-14: ¿Se puede retirar dinero apartado como ahorro?

### Generales
- PA-15: ¿El ingreso, los límites, la meta, el colchón y los montos apartados siguen la misma validación de CA-02?
- PA-16: "Advertencia visible" (CA-05) no se puede comprobar. ¿Qué debe decir y dónde debe aparecer?
- PA-17: ¿El producto incluye presupuesto? Si lo incluye, ¿en qué se diferencia de un límite?
- PA-20: ¿Qué debe hacer la aplicación si los datos guardados están dañados o el navegador no permite guardar?

# Contexto del proyecto

## Resumen para el agente
- Qué es: una aplicación web para registrar gastos personales y fijar límites, ahorro y un colchón para imprevistos.
- Para quién: estudiantes de universidad pública en Colombia, de 17 a 30 años, estratos 1 a 3, con ingreso mínimo.
- Problema que resuelve: no saber en qué se va la plata cuando el ingreso es mínimo y no alcanza para todo el mes.
- Qué no es: no es contabilidad empresarial, ni un banco, ni una app de inversiones.
- Moneda, idioma o región: español; peso colombiano (COP), sin centavos.

## Qué es
Una aplicación web sencilla para que una persona registre en qué gasta su dinero y pueda consultar esos gastos después. La idea es reemplazar las notas sueltas, la memoria o una hoja de cálculo por un lugar único y fácil de usar.

Además de registrar gastos, la aplicación ayuda a **poner límites** de gasto, **apartar una meta de ahorro** y **guardar un colchón** para imprevistos. Así el estudiante no solo ve en qué se le fue la plata, sino que decide de antemano cuánto puede gastar y cuánto quiere proteger.

El repositorio actual es un punto de partida: la página solo muestra un título y todavía no tiene funciones de gastos. Esas funciones se construirán durante la práctica.

## Alcance
- **Límites:** definir un tope de gasto (por categoría o para el mes) y ver cuánto se ha usado y cuánto queda.
- **Ahorro:** fijar una meta de ahorro y separar dinero para cumplirla.
- **Colchón extra:** reservar una cantidad para imprevistos, distinta del ahorro, y usarla solo cuando haga falta.

## El problema hoy
Un estudiante de universidad pública recibe un ingreso mínimo: alrededor de **$ 2.000.000 COP** (salario mínimo en Colombia) o menos, en montos pequeños y en fechas que no siempre son fijas. Ese dinero se va en gastos diarios que parecen no sumar (transporte, comida, fotocopias, datos del celular) y hoy se anota en la memoria, en notas del celular o no se anota.

El resultado es que a mitad de mes el estudiante ya no sabe en qué se le fue el dinero ni cuánto le queda para llegar al final. No tiene una vista clara del total ni de las categorías, y le cuesta ajustar el mes siguiente.

## Para quién es
Estudiantes de universidad pública en Colombia.

- **Edad:** 17 a 30 años.
- **Estrato:** 1 a 3, con esta distribución esperada: estrato 1 = 80 %, estrato 2 = 10 %, estrato 3 = 10 %.
- **Ingresos:** nivel mínimo; recibe alrededor de **$ 2.000.000 COP** (salario mínimo en Colombia) o menos, sin margen de ahorro. Puede venir de mesada, beca o apoyo estatal, o trabajo informal.
- **Herramienta:** manejan su plata desde el celular.
- **App bancaria:** Nequi como principal; también Daviplata y la app de Bancolombia. Como no exportan un historial fácil de leer, el registro debe ser manual y rápido.

## Datos de uso esperados
- Registra entre **3 y 5 gastos al día**, casi siempre en el momento (bus, almuerzo, fotocopias).
- Categorías más frecuentes: **transporte, comida, materiales/fotocopias, datos**.
- Consulta el total **una o dos veces por semana**, y con más ansiedad en la última semana del mes.
- Mayor uso en la noche y en los descansos entre clases.
- Montos típicos por gasto: **$ 2.000 a $ 15.000 COP**. Formato de moneda: `$ 12.500`.

## Ejemplo de uso
Ana estudia en una universidad pública y ese día recibió su mesada. Entra a la aplicación y registra sus gastos del día: el pasaje del bus, el almuerzo y unas fotocopias. Al final de la semana consulta el total y las categorías, y descubre que la mayor parte se le fue en comida y transporte. Con esa información ajusta lo que gastará la semana siguiente para llegar a fin de mes.

## Pregunta
- **Pregunta de investigación (equipo):** ¿En qué se le va el dinero a un estudiante de universidad pública entre que recibe el ingreso y el fin de mes, y qué tan fácil le resulta saberlo hoy?
- **Pregunta que el usuario quiere responder (producto):** ¿Cuánto me queda y en qué se me está yendo la plata este mes?

## Qué no es
- No es un sistema de contabilidad para empresas.
- No es un banco ni procesa pagos.
- No es una herramienta de inversiones.

## Términos
- **Gasto:** salida de dinero que la persona registra con un monto, una fecha y una categoría.
- **Categoría:** grupo al que pertenece un gasto (por ejemplo, transporte, comida, fotocopias, datos).
- **Registro:** una anotación individual de un gasto.
- **Límite:** tope de gasto definido por la persona para una categoría o para el mes.
- **Ahorro:** dinero apartado para cumplir una meta, que no se cuenta como disponible para gastar.
- **Colchón:** dinero reservado para imprevistos, separado del ahorro.
- **Presupuesto:** [pendiente: confirmar si el producto lo incluye].

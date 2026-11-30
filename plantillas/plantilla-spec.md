# Plantilla para crear SPEC.md — Control de gastos

## Instrucciones para el LLM

Ayúdame a crear o actualizar el archivo `SPEC.md` en la raíz del proyecto, siguiendo la estructura de esta plantilla.

1. Lee primero `docs/01-contexto.md` y, si existe, el `SPEC.md` actual. No me preguntes lo que ya está escrito ahí. No escribas código.
2. Usa como base lo que ya se sabe del proyecto (sección "Lo que ya se sabe"). Solo pregúntame lo que falta.
3. Pregúntame una cosa a la vez. Empieza por la sección "Lo que debo contarte".
4. No inventes datos ni decisiones. Lo que yo no haya decidido va en "Preguntas abiertas".
5. Describe comportamientos que se puedan observar en la pantalla, no la solución técnica (nada de bases de datos, librerías ni nombres de funciones).
6. Escribe cada regla de negocio con un identificador (RN-01, RN-02…) y cada criterio de aceptación con otro (CA-01, CA-02…), de modo que se pueda comprobar si se cumple o no.
7. Relaciona cada criterio con la parte del alcance que cubre: registro de gastos, consulta, límites, ahorro o colchón.
8. Si uso palabras ambiguas como "fácil", "rápido", "claro" o "bonito", avísame y propón una versión verificable (por ejemplo, un número de pasos o de segundos). No la des por aprobada hasta que yo la confirme.
9. Incluye los casos de error y los límites: montos vacíos, en cero, negativos, con centavos o muy grandes; apartar más de lo disponible; superar un límite.
10. Usa los términos tal como están definidos en `docs/01-contexto.md` (gasto, categoría, registro, límite, ahorro, colchón). Si un término está pendiente (como "presupuesto"), no lo uses hasta que yo lo defina.
11. Muéstrame el borrador y espera mi aprobación antes de guardar el archivo.

## Lo que ya se sabe (tomado de `docs/01-contexto.md`)

- **Para quién:** estudiantes de universidad pública en Colombia, de 17 a 30 años, estratos 1 a 3, con ingreso mínimo (alrededor de $ 2.000.000 COP o menos).
- **Problema:** a mitad de mes no saben en qué se les fue la plata ni cuánto les queda para llegar al final.
- **Pregunta del usuario:** ¿Cuánto me queda y en qué se me está yendo la plata este mes?
- **Alcance general:** registrar gastos, consultarlos, fijar límites, una meta de ahorro y un colchón para imprevistos.
- **Fuera de alcance:** contabilidad empresarial, banco o pagos, inversiones.
- **Uso:** desde el celular; registro manual (Nequi, Daviplata y Bancolombia no exportan un historial fácil de leer).
- **Frecuencia:** 3 a 5 gastos al día, casi siempre en el momento; consulta del total 1 o 2 veces por semana, más en la última semana del mes.
- **Categorías frecuentes:** transporte, comida, materiales/fotocopias, datos.
- **Montos típicos:** $ 2.000 a $ 15.000 COP por gasto.
- **Moneda e idioma:** español; peso colombiano (COP), sin centavos, con formato `$ 12.500`.

## Lo que debo contarte

Pregúntame solo lo que no esté resuelto arriba ni en el `SPEC.md` actual:

- ¿Cómo se registra el ingreso: una vez al mes o cada vez que entra dinero?
- ¿Las categorías son fijas o la persona puede crear las suyas?
- ¿Los límites son por categoría, para el mes o ambos? ¿Qué pasa cuando se superan?
- ¿La meta de ahorro y el colchón son un monto fijo o un porcentaje del ingreso?
- ¿El colchón se llena una vez o se va sumando mes a mes? ¿Cómo se confirma su uso?
- ¿Se puede editar o borrar un gasto ya registrado?
- ¿Qué periodos se pueden consultar (día, semana, mes)?
- ¿Qué significa "registrar rápido" para esta persona? (número de pasos o de segundos).
- ¿El producto incluye "presupuesto"? Si sí, ¿en qué se diferencia de "límite"?
- ¿Cómo debe comportarse la aplicación cuando todo sale bien y cuando algo falla?

## Estructura

```markdown
# Control de gastos

## Objetivo
[Para quién es y qué problema resuelve. Usar los datos de docs/01-contexto.md.]

## Alcance
- Registro de gastos: [qué puede hacer la persona.]
- Consulta: [qué totales y periodos puede ver.]
- Límites: [por categoría y/o por mes.]
- Ahorro: [meta y forma de apartar dinero.]
- Colchón: [reserva para imprevistos, separada del ahorro.]

## Fuera de alcance
- [Lo que no se debe construir.]

## Reglas de negocio
- RN-01: [Condición que siempre se cumple.]
- RN-02: [Formato y reglas de la moneda.]
- RN-03: [Cómo se calcula el dinero disponible.]

## Criterios de aceptación

### Registro de gastos
- CA-01: [Comportamiento observable.]

### Consulta
- CA-0X: [Comportamiento observable.]

### Límites
- CA-0X: [Comportamiento observable.]

### Ahorro
- CA-0X: [Comportamiento observable.]

### Colchón
- CA-0X: [Comportamiento observable.]

### Casos de error y límites
- CA-0X: [Qué pasa con un monto vacío, cero, negativo, con centavos o muy grande.]
- CA-0X: [Qué pasa al intentar apartar más dinero del disponible.]

## Preguntas abiertas
- [Lo que aún no está decidido.]
```

## Ejemplo de criterio bien escrito

- Mal: "Registrar un gasto debe ser rápido."
- Bien: "CA-01: desde la pantalla principal, la persona registra un gasto con monto, categoría y fecha en [N] pasos o menos, y el gasto aparece en la lista." *(El valor de N lo decide la persona; mientras no lo decida, va en Preguntas abiertas.)*

## Lista de revisión para la persona

- [ ] Leí la spec completa.
- [ ] El objetivo coincide con `docs/01-contexto.md`.
- [ ] Cada criterio se puede probar y da un resultado claro (se cumple o no se cumple).
- [ ] Cubre las cinco partes del alcance: registro, consulta, límites, ahorro y colchón.
- [ ] Todos los montos usan COP, sin centavos, con el formato `$ 12.500`.
- [ ] Está escrito lo que queda fuera de alcance.
- [ ] Los casos de error y los límites están cubiertos.
- [ ] Ningún término pendiente (como "presupuesto") se usa sin definir.
- [ ] Describe lo que debe ocurrir y no cómo programarlo.
